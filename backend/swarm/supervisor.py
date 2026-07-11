from backend.swarm.base_agent import BaseAgent
from backend.swarm.mission import Task

class SupervisorAgent(BaseAgent):
    @property
    def name(self) -> str:
        return "Supervisor"

    @property
    def role(self) -> str:
        return "Coordinates the swarm and manages the overall mission."

    @property
    def system_prompt(self) -> str:
        return "You are the Supervisor. Your job is to break down the mission into tasks and assign them."

    def run(self, task: Task) -> str:
        # Mocked output
        return f"Supervisor processed task: {task.title}. Orchestration plan finalized."
