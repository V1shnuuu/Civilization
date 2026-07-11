import asyncio
from typing import Dict, List, Set
from backend.models.civilization import (
    CivilizationState, Organism, TimelineEvent, 
    CivilizationStats, Mission
)
from fastapi import WebSocket

class CivilizationStateManager:
    _instance = None
    
    def __new__(cls):
        if cls._instance is None:
            cls._instance = super(CivilizationStateManager, cls).__new__(cls)
            cls._instance._initialize()
        return cls._instance
        
    def _initialize(self):
        self.organisms: Dict[str, Organism] = {}
        self.events: List[TimelineEvent] = []
        self.stats: CivilizationStats = CivilizationStats()
        self.mission: Mission = Mission(goal="Uninitialized")
        self.connections: List[dict] = []
        
        self.active_websockets: Set[WebSocket] = set()
        self.lock = asyncio.Lock()
        
    def get_state(self) -> CivilizationState:
        return CivilizationState(
            organisms=list(self.organisms.values()),
            connections=self.connections,
            events=self.events[-50:],  # Keep last 50 events
            stats=self.stats,
            mission=self.mission
        )
        
    async def broadcast(self):
        """Broadcasts the current state to all connected WebSockets."""
        state = self.get_state()
        state_json = state.model_dump_json()
        
        to_remove = set()
        for ws in self.active_websockets:
            try:
                await ws.send_text(state_json)
            except Exception:
                to_remove.add(ws)
                
        for ws in to_remove:
            self.active_websockets.remove(ws)
            
    async def add_connection(self, ws: WebSocket):
        await ws.accept()
        self.active_websockets.add(ws)
        # Send initial state immediately
        await ws.send_text(self.get_state().model_dump_json())
        
    def remove_connection(self, ws: WebSocket):
        if ws in self.active_websockets:
            self.active_websockets.remove(ws)

def get_state_manager() -> CivilizationStateManager:
    return CivilizationStateManager()
