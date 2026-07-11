from backend.swarm.base_agent import BaseAgent
from backend.swarm.mission import Task

class ArchitectAgent(BaseAgent):
    @property
    def name(self) -> str:
        return "Architect"

    @property
    def role(self) -> str:
        return "Designs structures and plans based on research."

    @property
    def system_prompt(self) -> str:
        return "You are the Architect. Design robust and scalable solutions."

    def run(self, task: Task) -> str:
        return f"Architect completed design for: {task.title}. Blueprints ready."
