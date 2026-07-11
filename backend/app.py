from fastapi import FastAPI, WebSocket, WebSocketDisconnect, Depends
from fastapi.middleware.cors import CORSMiddleware
import asyncio
import random

from backend.api.routes import router
from backend.swarm.state_manager import CivilizationStateManager, get_state_manager
from backend.services.organism_service import spawn_organism

app = FastAPI(title="Project Genesis API")

# Configure CORS for Next.js frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(router)

@app.on_event("startup")
async def startup_event():
    manager = get_state_manager()
    # Pre-populate with a few organisms if empty
    if not manager.organisms:
        for _ in range(25):
            await spawn_organism(manager)
            
    # Start the simulation loop
    asyncio.create_task(simulation_loop(manager))

async def simulation_loop(manager: CivilizationStateManager):
    """Background task to simulate the civilization evolving over time."""
    while True:
        await asyncio.sleep(3)
        
        async with manager.lock:
            # Randomly drift organisms
            for org in manager.organisms.values():
                if random.random() < 0.3:
                    org.x += random.uniform(-15, 15)
                    org.y += random.uniform(-15, 15)
                    
                    if random.random() < 0.1:
                        org.energy = max(5, min(100, org.energy + random.randint(-10, 10)))
        
        await manager.broadcast()

@app.websocket("/ws")
async def websocket_endpoint(websocket: WebSocket, manager: CivilizationStateManager = Depends(get_state_manager)):
    await manager.add_connection(websocket)
    try:
        while True:
            data = await websocket.receive_text()
            # We don't currently process incoming WS messages, just keep connection open
    except WebSocketDisconnect:
        manager.remove_connection(websocket)

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("backend.app:app", host="0.0.0.0", port=8000, reload=True)
