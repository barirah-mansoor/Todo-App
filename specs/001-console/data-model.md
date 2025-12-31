# Data Model: Console Todo Application

**Input**: Functional requirements from spec.md
**Created**: 2024-12-31
**Status**: Final

## Entities

### Task

**Purpose**: Represents a single todo item that can be tracked, modified, or completed.

**Attributes**:

| Attribute | Type | Validation | Notes |
|-----------|------|-------------|-------|
| id | int | > 0, unique | Auto-incremented starting at 1 |
| title | str | 1-200 chars, required | User-facing display text |
| description | str | 0-1000 chars, optional | Additional details about task |
| completed | bool | true/false | Completion status, default false |
| created_at | str | ISO 8601 (YYYY-MM-DDTHH:MM:SS) | Timestamp when task was created |

**State Transitions**:

| State | Transition | Trigger |
|-------|-------------|---------|
| New → Existing | task_id assigned | First available ID (next_id) |
| Existing → Updated | title/description changed | User calls update_task() |
| Existing → Deleted | delete_task() called | Task removed from memory |
| Existing → Completed | toggle_complete() called | completed flag toggled |
| Completed → Incomplete | toggle_complete() called | completed flag toggled back |

**Invariants**:
- Each id is unique within a single application session
- IDs are never reused (once deleted, that ID is gone)
- title is required (cannot be empty string)
- description can be empty string (optional field)

## Data Structures

### Implementation Choice: Python List of Dataclass

```python
from dataclasses import dataclass
from typing import List
from datetime import datetime

@dataclass
class Task:
    id: int
    title: str
    description: str
    completed: bool
    created_at: str

class TaskList:
    tasks: List[Task]
    next_id: int

    def __init__(self):
        self.tasks = []
        self.next_id = 1
```

**Rationale**:
- `dataclass` provides built-in `__repr__` for debugging
- List provides O(1) access for lookups by ID
- Simple, readable, requires no external dependencies
- Easy to serialize to JSON if needed in future phases

## Storage Pattern

**In-Memory Storage**: All tasks stored in `TaskList.tasks` list

**Persistence Note**: For Phase I, data is LOST on application exit. This is by design per spec - persistent storage comes in Phase II with Neon PostgreSQL database.

## Validation Functions

```python
def validate_title(title: str) -> tuple[bool, str]:
    """Validate task title against requirements"""
    if not title or len(title.strip()) == 0:
        return False, "Title is required"
    if len(title) > 200:
        return False, f"Title too long: {len(title)} characters (max 200)"
    return True, ""

def validate_description(description: str) -> tuple[bool, str]:
    """Validate task description against requirements"""
    if len(description) > 1000:
        return False, f"Description too long: {len(description)} characters (max 1000)"
    return True, ""
```

## Relationships

**No relationships** in Phase I. Tasks are independent items.

**Future Relationships** (Phase II+):
- User owns multiple Tasks
- Tasks have foreign key to User
- Task may have Tags (many-to-many)
- Task may have Subtasks (self-referencing)
