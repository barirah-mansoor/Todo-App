# Implementation Plan: 001-console

**Branch**: `001-console` | **Date**: 2024-12-31 | **Spec**: [spec.md](./spec.md)
**Input**: Feature specification from `/specs/001-console/spec.md`

**Note**: This template is filled in by the `/sp.plan` command. See `.specify/templates/commands/plan.md` for the execution workflow.

## Summary

Build a command-line todo application with in-memory storage using Python 3.13+. The application implements basic CRUD operations (Create, Read, Update, Delete) with task completion status tracking. All code must be generated via Claude Code following spec-driven development principles.

## Technical Context

**Language/Version**: Python 3.13+
**Primary Dependencies**: `uv` (package manager), standard library (no external dependencies for Phase I)
**Storage**: In-memory (list/dict data structures)
**Testing**: Not specified for Phase I
**Target Platform**: Linux via WSL 2 on Windows
**Project Type**: Single project (CLI application)
**Performance Goals**: Responsive CLI interface (<1s operation latency)
**Constraints**: PEP 8 compliant, 100 char line limit, in-memory only
**Scale/Scope**: Single user, max ~1000 tasks practical limit

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

| Principle | Status | Notes |
|-----------|--------|-------|
| Spec-Driven Development (NON-NEGOTIABLE) | ✅ PASS | All code generated via Claude Code from spec |
| Phase-Based Evolution (NON-NEGOTIABLE) | ✅ PASS | Phase I: Console App follows phase order |
| Monorepo Organization | ✅ PASS | Single project, no frontend/backend separation needed |
| Clean Code Standards | ✅ PASS | PEP 8, type hints, docstrings required |
| WSL 2 for Windows (NON-NEGOTIABLE) | ✅ PASS | All commands use wsl prefix |
| Security & Secrets Management | N/A | No secrets needed for Phase I (in-memory) |
| AI-First Development | N/A | AI features are Phase III+ |
| Cloud-Native Architecture | N/A | Cloud deployment is Phase IV+ |

**GATE STATUS**: ✅ PASSED - Proceed to Phase 1

## Project Structure

### Documentation (this feature)

```text
specs/001-console/
├── plan.md              # This file (/sp.plan command output)
├── spec.md              # Feature specification
├── data-model.md        # Phase 1 output (this file below)
└── quickstart.md        # Phase 1 output (this file below)
```

### Source Code (repository root)

```text
backend/                 # Backend directory for Phase I
├── src/
│   ├── models/
│   │   └── task.py      # Task data model
│   └── cli/
│       ├── menu.py          # CLI menu system
│       └── commands.py      # Command handlers (add, delete, update, list, complete)
├── tests/
│   └── test_todo.py       # Unit tests (optional)
├── pyproject.toml           # Python project config (uv)
├── README.md                # Setup instructions
└── CLAUDE.md               # Claude Code instructions
```

**Structure Decision**: Single backend directory with src/ structure. Models separate from CLI logic for clean separation of concerns.

## Complexity Tracking

> **Fill ONLY if Constitution Check has violations that must be justified**

No violations detected. No complexity tracking required.

## Phase 0: Research & Architecture Decisions

### Python CLI Best Practices

**Decision**: Use `argparse` for command-line argument parsing

**Rationale**:
- Built-in Python standard library
- Well-documented and stable
- No external dependencies required for Phase I
- Automatic help generation

**Alternatives Considered**:
- `click` - Popular third-party library, requires external dependency
- `typer` - Modern CLI builder, requires external dependency
- Custom parsing - More code, re-inventing wheel

### In-Memory Storage Approach

**Decision**: Use Python list for task storage

**Rationale**:
- Simple, built-in data structure
- O(1) access for ID-based lookups
- Easy to iterate for display operations
- No serialization complexity needed for Phase I

**Alternatives Considered**:
- Dict - Would need to maintain ID tracking separately
- dataclass - More complex structure for simple Phase I

### Menu System Design

**Decision**: Use numbered menu with keyboard input

**Rationale**:
- Clear, familiar CLI pattern
- Easy to implement without external libraries
- Predictable user interaction

**Alternatives Considered**:
- `prompt_toolkit` - Rich UI but external dependency
- Arrow key navigation - More complex for simple Phase I

## Phase 1: Design Documents

### Data Model

Created in `data-model.md`:

```python
@dataclass
class Task:
    id: int
    title: str
    description: str
    completed: bool
    created_at: str  # ISO 8601 timestamp

@dataclass
class TaskList:
    tasks: list[Task]
    next_id: int

    def add_task(self, title: str, description: str = "") -> Task
        """Add new task with auto-incremented ID"""

    def get_task(self, task_id: int) -> Optional[Task]
        """Get task by ID"""

    def update_task(self, task_id: int, title: str = None, description: str = None) -> bool
        """Update task by ID"""

    def delete_task(self, task_id: int) -> bool
        """Delete task by ID"""

    def toggle_complete(self, task_id: int) -> bool
        """Toggle task completion status"""

    def list_all(self) -> list[Task]
        """Return all tasks"""

    def filter_by_status(self, completed: bool = None) -> list[Task]:
        """Filter tasks by completion status"""
```

**Validation Rules**:
- Title: 1-200 characters, required
- Description: 0-1000 characters, optional
- ID: Auto-incremented positive integer starting at 1

### CLI Interface Design

Created in `contracts/`:

```text
Menu Options:
1. Add Task
2. View Tasks
3. Update Task
4. Delete Task
5. Mark Task Complete
6. Exit

Input Format:
- Menu selection: Single digit (1-6)
- Task ID: Single integer (existing task IDs only)
- Title: Text string (required for Add, optional for Update)
- Description: Text string (optional)

Error Messages:
- "Invalid menu selection. Please choose 1-6."
- "Task ID not found. Please try again."
- "Title is required (1-200 characters)."
- "No tasks found. Add a task to get started."
```

## Phase 2: Agent Context Update

**Status**: Skipped - No new agent context needed for Python CLI

Rationale:
- Phase I uses standard Python patterns
- No specialized AI agents required
- Constitution already defines Clean Code standards
- CLAUDE.md at repository root covers general guidance

## Constitution Check Re-evaluation

| Principle | Status | Notes |
|-----------|--------|-------|
| Spec-Driven Development (NON-NEGOTIABLE) | ✅ PASS | Plan generated from spec.md |
| Phase-Based Evolution (NON-NEGOTIABLE) | ✅ PASS | Phase I scope correct (no database, no web UI) |
| Monorepo Organization | ✅ PASS | Backend directory structure appropriate |
| Clean Code Standards | ✅ PASS | PEP 8, type hints, docstrings specified |
| WSL 2 for Windows (NON-NEGOTIABLE) | ✅ PASS | All commands will use wsl prefix |
| Security & Secrets Management | N/A | In-memory storage, no secrets needed |
| AI-First Development | N/A | AI features Phase III+ |
| Cloud-Native Architecture | N/A | Cloud deployment Phase IV+ |

**GATE STATUS**: ✅ PASSED - Ready for task generation
