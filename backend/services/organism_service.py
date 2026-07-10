import random
from backend.swarm.state_manager import CivilizationStateManager
from backend.models.civilization import Organism, OrganismDNA
from backend.services.event_service import create_event

state_manager = CivilizationStateManager()

ROLES = ['Explorer', 'Builder', 'Healer', 'Strategist', 'Architect', 'Guardian', 'Navigator']
TASKS = ['Mapping territory', 'Gathering energy', 'Optimizing pathways', 'Defending colony', 'Analyzing data', 'Restoring nodes', 'Idle']

async def spawn_organism(name: str = None) -> Organism:
    """Spawns a new organism into the civilization."""
    async with state_manager.lock:
        gen = state_manager.mission.generation
        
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
        
        state_manager.organisms[org.id] = org
        state_manager.stats.population += 1
        state_manager.stats.births += 1
        
    await create_event(f"New organism spawned: {org.name}", "birth")
    return org

async def remove_organism(org_id: str):
    """Removes an organism from the civilization."""
    async with state_manager.lock:
        if org_id in state_manager.organisms:
            org = state_manager.organisms.pop(org_id)
            state_manager.stats.population -= 1
            state_manager.stats.deaths += 1
            
            await create_event(f"Organism disappeared: {org.name}", "death")
            await state_manager.broadcast()

async def promote_leader(org_id: str):
    """Promotes an organism to leader status."""
    async with state_manager.lock:
        if org_id in state_manager.organisms:
            org = state_manager.organisms[org_id]
            org.status = 'leader'
            org.reputation = min(100, org.reputation + 25)
            
            await create_event(f"{org.name} emerged as a leader", "leader")
            await state_manager.broadcast()

async def update_organism(org_id: str, updates: dict):
    """Updates arbitrary fields on an organism."""
    async with state_manager.lock:
        if org_id in state_manager.organisms:
            org = state_manager.organisms[org_id]
            for key, value in updates.items():
                if hasattr(org, key):
                    setattr(org, key, value)
                    
            await state_manager.broadcast()
