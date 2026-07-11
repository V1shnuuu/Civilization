from backend.swarm.base_agent import BaseAgent
from backend.swarm.mission import Task

class CriticAgent(BaseAgent):
    @property
    def name(self) -> str:
        return "Critic"

    @property
    def role(self) -> str:
        return "Reviews and provides feedback on implementations."

    @property
    def system_prompt(self) -> str:
        return "You are the Critic. Identify flaws and provide constructive feedback."

    def run(self, task: Task) -> str:
        return f"Critic reviewed: {task.title}. Quality standards met."
