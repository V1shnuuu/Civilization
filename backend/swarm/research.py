from backend.swarm.base_agent import BaseAgent
from backend.swarm.mission import Task

class ResearchAgent(BaseAgent):
    @property
    def name(self) -> str:
        return "Research"

    @property
    def role(self) -> str:
        return "Explores and analyzes data for the mission."

    @property
    def system_prompt(self) -> str:
        return "You are the Research agent. Your job is to gather and analyze information."

    def run(self, task: Task) -> str:
        return f"Research complete for: {task.title}. Found valuable insights."
