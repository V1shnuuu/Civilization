from pydantic import BaseModel, Field
from typing import List, Literal, Optional
import uuid

class OrganismDNA(BaseModel):
    curiosity: int = Field(default=50)
    creativity: int = Field(default=50)
    leadership: int = Field(default=50)
    memory: int = Field(default=50)
    logic: int = Field(default=50)

class Organism(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    generation: int
    role: str
    dna: OrganismDNA
    energy: int = 50
    reputation: int = 50
    status: Literal['idle', 'working', 'leader', 'sleeping', 'learning'] = 'idle'
    parents: List[str] = Field(default_factory=list)
    children: List[str] = Field(default_factory=list)
    currentTask: str = "Idle"
    x: float = 0.0
    y: float = 0.0

class TimelineEvent(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    timestamp: str
    message: str
    type: Literal['birth', 'death', 'mutation', 'leader', 'colony', 'research', 'evolution', 'split', 'general']

class CivilizationStats(BaseModel):
    population: int = 0
    births: int = 0
    deaths: int = 0
    activeColonies: int = 0
    evolutionScore: int = 0
    avgReputation: int = 0
    successRate: int = 0

class Mission(BaseModel):
    goal: str
    status: Literal['initializing', 'evolving', 'thriving', 'transcending'] = 'initializing'
    generation: int = 1
    population: int = 0
    evolutionScore: int = 0

class CivilizationState(BaseModel):
    organisms: List[Organism]
    connections: List[dict] = Field(default_factory=list) # {id, source, target}
    events: List[TimelineEvent]
    stats: CivilizationStats
    mission: Mission
