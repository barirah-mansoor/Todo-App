# Claude Code Instructions: Console Todo Application

**Project**: 001-console - Phase I: In-Memory Python CLI Todo App
**Stack**: Python 3.13+, uv package manager, in-memory storage
**Constitution Principle**: Spec-Driven Development - all code generated via Claude Code from specs

## Project Context

This is a command-line todo application with basic CRUD operations. All code must be generated using Spec-Driven Development methodology.

## Technology Stack

- **Python**: 3.13+
- **Package Manager**: `uv`
- **Storage**: In-memory (Python list/dict)
- **CLI Framework**: `argparse` (built-in)
- **Code Quality**: PEP 8, 100 char line limit, type hints, docstrings

## Project Structure

```
backend/
├── pyproject.toml          # Python project configuration
├── CLAUDE.md               # This file
├── README.md                # Setup instructions
└── src/
    ├── cli/
    │   ├── __init__.py
    │   ├── main.py          # Entry point
    │   ├── menu.py          # Menu system
    │   └── commands.py      # Command handlers
    └── models/
        ├── __init__.py
        └── task.py          # Task data model
```

## Code Standards

### Python Standards

- **PEP 8**: Follow PEP 8 style guide
- **Line Length**: Maximum 100 characters per line
- **Type Hints**: Use Python 3.9+ type annotations
- **Docstrings**: All public functions and classes must have docstrings
- **Variable Names**: Descriptive, snake_case, no single letters except loop counters
- **Function Names**: Descriptive, snake_case, verb-noun pattern preferred

### Clean Code Principles

- Functions should be under 50 lines
- Use built-in libraries when possible (argparse, dataclasses, datetime)
- Avoid premature optimization
- Clear error messages with actionable feedback
- Input validation before processing

## Data Model

The task data model is defined in `src/models/task.py`:

```python
from dataclasses import dataclass
from typing import List, Optional
from datetime import datetime

@dataclass
class Task:
    id: int
    title: str
    description: str
    completed: bool
    created_at: str  # ISO 8601 timestamp

class TaskList:
    tasks: List[Task]
    next_id: int

    def __init__(self):
        self.tasks = []
        self.next_id = 1
```

## CLI Commands

All CLI commands are in `src/cli/commands.py`:

- `add_task(task_list, title, description)` - Create new task
- `list_tasks(task_list)` - Display all tasks
- `update_task(task_list, task_id, title, description)` - Update existing task
- `delete_task(task_list, task_id)` - Delete task
- `toggle_complete(task_list, task_id)` - Mark task complete/incomplete

## Menu System

Menu is in `src/cli/menu.py` with options:
1. Add Task
2. View Tasks
3. Update Task
4. Delete Task
5. Mark Task Complete
6. Exit

## Validation Rules

- Title: 1-200 characters, required
- Description: 0-1000 characters, optional
- Task ID: Must exist for update/delete/toggle operations
- All input must be validated before processing

## No Manual Coding

**DO NOT** manually write code. All code must be generated via `/sp.implement` command following the task breakdown in `specs/001-console/tasks.md`.
