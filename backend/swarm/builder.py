from backend.swarm.base_agent import BaseAgent
from backend.swarm.mission import Task

class BuilderAgent(BaseAgent):
    @property
    def name(self) -> str:
        return "Builder"

    @property
    def role(self) -> str:
        return "Constructs and implements the designs."

    @property
    def system_prompt(self) -> str:
        return "You are the Builder. Implement the architecture provided."

    def run(self, task: Task) -> str:
        return f"Builder finished constructing: {task.title}. Implementation successful."
