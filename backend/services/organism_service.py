import random
from backend.swarm.state_manager import CivilizationStateManager
from backend.models.civilization import Organism, OrganismDNA
from backend.services.event_service import create_event

ROLES = ['Explorer', 'Builder', 'Healer', 'Strategist', 'Architect', 'Guardian', 'Navigator']
TASKS = ['Mapping territory', 'Gathering energy', 'Optimizing pathways', 'Defending colony', 'Analyzing data', 'Restoring nodes', 'Idle']

async def spawn_organism(manager: CivilizationStateManager, name: str = None) -> Organism:
    """Spawns a new organism into the civilization."""
    async with manager.lock:
        gen = manager.mission.generation
        
        dna = OrganismDNA(
            curiosity=random.randint(10, 100),
            creativity=random.randint(10, 100),
            leadership=random.randint(10, 100),
            memory=random.randint(10, 100),
            logic=random.randint(10, 100)
        )
        
        org = Organism(
            name=name or f"Entity-{random.randint(100, 999)}",
            generation=gen,
            role=random.choice(ROLES),
            dna=dna,
            status='idle',
            currentTask=random.choice(TASKS),
            x=random.uniform(-400, 400),
            y=random.uniform(-400, 400)
        )
        
        manager.organisms[org.id] = org
        manager.stats.population += 1
        manager.stats.births += 1
        
    await create_event(f"New organism spawned: {org.name}", "birth", manager)
    return org

async def remove_organism(org_id: str, manager: CivilizationStateManager):
    """Removes an organism from the civilization."""
    async with manager.lock:
        if org_id in manager.organisms:
            org = manager.organisms.pop(org_id)
            manager.stats.population -= 1
            manager.stats.deaths += 1
            
            await create_event(f"Organism disappeared: {org.name}", "death", manager)
            await manager.broadcast()

async def promote_leader(org_id: str, manager: CivilizationStateManager):
    """Promotes an organism to leader status."""
    async with manager.lock:
        if org_id in manager.organisms:
            org = manager.organisms[org_id]
            org.status = 'leader'
            org.reputation = min(100, org.reputation + 25)
            
            await create_event(f"{org.name} emerged as a leader", "leader", manager)
            await manager.broadcast()

async def update_organism(org_id: str, updates: dict, manager: CivilizationStateManager):
    """Updates arbitrary fields on an organism."""
    async with manager.lock:
        if org_id in manager.organisms:
            org = manager.organisms[org_id]
            for key, value in updates.items():
                if hasattr(org, key):
                    setattr(org, key, value)
                    
            await manager.broadcast()

async def change_reputation(org_id: str, delta: int, manager: CivilizationStateManager):
    """Changes the reputation of an organism."""
    async with manager.lock:
        if org_id in manager.organisms:
            org = manager.organisms[org_id]
            org.reputation = max(0, min(100, org.reputation + delta))
            await manager.broadcast()

async def update_task(org_id: str, new_task: str, manager: CivilizationStateManager):
    """Updates the task of an organism."""
    async with manager.lock:
        if org_id in manager.organisms:
            org = manager.organisms[org_id]
            org.currentTask = new_task
            await manager.broadcast()
