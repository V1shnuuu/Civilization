from backend.swarm.state_manager import CivilizationStateManager
from backend.models.civilization import TimelineEvent
from datetime import datetime

async def create_event(message: str, event_type: str, manager: CivilizationStateManager):
    """Creates a new event and broadcasts it."""
    timestamp = datetime.now().strftime("%H:%M:%S")
    event = TimelineEvent(
        timestamp=timestamp,
        message=message,
        type=event_type
    )
    
    async with manager.lock:
        manager.events.append(event)
        
    await manager.broadcast()
