from backend.swarm.state_manager import CivilizationStateManager
from backend.models.civilization import TimelineEvent
from datetime import datetime

state_manager = CivilizationStateManager()

async def create_event(message: str, type: str):
    """Creates a new event and broadcasts it."""
    timestamp = datetime.now().strftime("%H:%M:%S")
    event = TimelineEvent(
        timestamp=timestamp,
        message=message,
        type=type
    )
    
    async with state_manager.lock:
        state_manager.events.append(event)
        
    await state_manager.broadcast()
