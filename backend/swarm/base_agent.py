from abc import ABC, abstractmethod
from typing import Optional
from backend.swarm.mission import Task

class BaseAgent(ABC):
    @property
    @abstractmethod
    def name(self) -> str:
        """The name of the agent."""
        pass

    @property
    @abstractmethod
    def role(self) -> str:
        """The role of the agent."""
        pass

    @property
    @abstractmethod
    def system_prompt(self) -> str:
        """The system prompt for the agent."""
        pass

    @abstractmethod
    def run(self, task: Task) -> str:
        """
        Execute the assigned task and return the output.
        """
        pass
