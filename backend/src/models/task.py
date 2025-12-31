from dataclasses import dataclass
from datetime import datetime
from typing import List, Optional, Tuple


@dataclass
class Task:
    """Represents a single todo item."""
    id: int
    title: str
    description: str
    completed: bool
    created_at: str


class TaskList:
    """In-memory collection of Tasks."""

    def __init__(self):
        self.tasks: List[Task] = []
        self.next_id: int = 1

    def add_task(self, title: str, description: str = "") -> Task:
        """Add a new task with auto-incremented ID."""
        now = datetime.now().isoformat()
        task = Task(
            id=self.next_id,
            title=title,
            description=description,
            completed=False,
            created_at=now
        )
        self.tasks.append(task)
        self.next_id += 1
        return task

    def get_task(self, task_id: int) -> Optional[Task]:
        """Retrieve a task by its ID."""
        for task in self.tasks:
            if task.id == task_id:
                return task
        return None

    def update_task(self, task_id: int, title: Optional[str] = None,
                    description: Optional[str] = None) -> bool:
        """Update existing task title and/or description."""
        task = self.get_task(task_id)
        if not task:
            return False

        if title is not None:
            task.title = title
        if description is not None:
            task.description = description
        return True

    def delete_task(self, task_id: int) -> bool:
        """Remove a task from the list."""
        task = self.get_task(task_id)
        if not task:
            return False

        self.tasks.remove(task)
        return True

    def toggle_complete(self, task_id: int) -> bool:
        """Toggle completion status of a task."""
        task = self.get_task(task_id)
        if not task:
            return False

        task.completed = not task.completed
        return True

    def list_all(self) -> List[Task]:
        """Return all tasks in the list."""
        return self.tasks


def validate_title(title: str) -> Tuple[bool, str]:
    """Validate task title (1-200 characters)."""
    if not title or len(title.strip()) == 0:
        return False, "Title is required"
    if len(title) > 200:
        return False, f"Title exceeds 200 characters ({len(title)})"
    return True, ""


def validate_description(description: str) -> Tuple[bool, str]:
    """Validate task description (max 1000 characters)."""
    if len(description) > 1000:
        return False, f"Description exceeds 1000 characters ({len(description)})"
    return True, ""
