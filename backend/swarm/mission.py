from typing import List, Dict, Any, Optional
from dataclasses import dataclass, field
from datetime import datetime

@dataclass
class Task:
    title: str
    description: str
    assigned_agent: Optional[str] = None
    dependencies: List[str] = field(default_factory=list)
    status: str = "pending"
    output: Optional[str] = None

@dataclass
class Mission:
    goal: str
    tasks: List[Task] = field(default_factory=list)
    status: str = "initialized"
    created_at: str = field(default_factory=lambda: datetime.now().isoformat())
    completed_at: Optional[str] = None
    results: Dict[str, Any] = field(default_factory=dict)

class MissionManager:
    def __init__(self):
        self.current_mission: Optional[Mission] = None

    def receive_mission(self, goal: str) -> Mission:
        self.current_mission = Mission(goal=goal)
        self.publish_event({"type": "MissionStarted", "message": f"Mission received: {goal}"})
        return self.current_mission

    def break_mission_into_tasks(self):
        if not self.current_mission:
            return
        # Mocked tasks based on OpenSwarm architecture
        self.current_mission.tasks = [
            Task(title="Research", description="Analyze the environment", assigned_agent="Research"),
            Task(title="Design", description="Design the structures", assigned_agent="Architect", dependencies=["Research"]),
            Task(title="Build", description="Construct the structures", assigned_agent="Builder", dependencies=["Design"]),
        ]
        self.publish_event({"type": "TasksGenerated", "message": "Mission broken into tasks"})

    def assign_tasks(self):
        if not self.current_mission:
            return
        for task in self.current_mission.tasks:
            self.publish_event({"type": "TaskAssigned", "message": f"Assigned {task.title} to {task.assigned_agent}"})

    def track_completed_tasks(self, task_title: str):
        if not self.current_mission:
            return
        for task in self.current_mission.tasks:
            if task.title == task_title:
                task.status = "completed"
                self.publish_event({"type": "TaskCompleted", "message": f"Task {task.title} completed."})
        
        all_completed = all(t.status == "completed" for t in self.current_mission.tasks)
        if all_completed:
            self.current_mission.status = "completed"
            self.current_mission.completed_at = datetime.now().isoformat()
            self.publish_event({"type": "MissionCompleted", "message": "All tasks completed."})

    def publish_event(self, event: dict):
        # Mocking event publish. In a real integration, this would call event_service.
        print(f"[Event] {event['type']}: {event['message']}")
