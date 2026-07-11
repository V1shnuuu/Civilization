from fastapi import APIRouter, Depends
from pydantic import BaseModel
from typing import Optional

from backend.swarm.state_manager import CivilizationStateManager, get_state_manager
from backend.services import organism_service
from backend.services import event_service
from backend.models.civilization import CivilizationState

router = APIRouter()

class StartMissionRequest(BaseModel):
    goal: str

class SpawnRequest(BaseModel):
    name: Optional[str] = None

class RemoveRequest(BaseModel):
    id: str

class PromoteRequest(BaseModel):
    id: str

class UpdateRequest(BaseModel):
    id: str
    updates: dict

class EventRequest(BaseModel):
    message: str
    type: str

@router.post("/mission/start")
async def start_mission(req: StartMissionRequest, manager: CivilizationStateManager = Depends(get_state_manager)):
    async with manager.lock:
        manager.mission.goal = req.goal
        manager.mission.status = 'evolving'
    await event_service.create_event(f"Mission started: {req.goal}", "general", manager)
    return {"status": "started"}

@router.get("/civilization", response_model=CivilizationState)
async def get_civilization(manager: CivilizationStateManager = Depends(get_state_manager)):
    return manager.get_state()

@router.post("/organism/spawn")
async def spawn_organism(req: SpawnRequest, manager: CivilizationStateManager = Depends(get_state_manager)):
    org = await organism_service.spawn_organism(manager, req.name)
    return org

@router.post("/organism/remove")
async def remove_organism(req: RemoveRequest, manager: CivilizationStateManager = Depends(get_state_manager)):
    await organism_service.remove_organism(req.id, manager)
    return {"status": "removed"}

@router.post("/organism/promote")
async def promote_organism(req: PromoteRequest, manager: CivilizationStateManager = Depends(get_state_manager)):
    await organism_service.promote_leader(req.id, manager)
    return {"status": "promoted"}

@router.post("/organism/update")
async def update_organism(req: UpdateRequest, manager: CivilizationStateManager = Depends(get_state_manager)):
    await organism_service.update_organism(req.id, req.updates, manager)
    return {"status": "updated"}

@router.post("/event")
async def create_event(req: EventRequest, manager: CivilizationStateManager = Depends(get_state_manager)):
    await event_service.create_event(req.message, req.type, manager)
    return {"status": "created"}
