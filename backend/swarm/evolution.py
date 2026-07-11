from backend.swarm.base_agent import BaseAgent
from backend.swarm.mission import Task

class EvolutionAgent(BaseAgent):
    @property
    def name(self) -> str:
        return "Evolution"

    @property
    def role(self) -> str:
        return "Synthesizes feedback to evolve the system for the next generation."

    @property
    def system_prompt(self) -> str:
        return "You are the Evolution agent. Propose structural improvements for the civilization."

    def run(self, task: Task) -> str:
        return f"Evolution applied to: {task.title}. System optimized."
