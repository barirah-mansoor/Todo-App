# Console Todo App Phase I

Build a command-line todo application with in-memory storage using Python 3.13+ and Spec-Driven Development.

## Prerequisites

- Python 3.13+
- `uv` package manager

## Installation

```bash
cd backend
uv install
```

## Running the Application

```bash
cd backend
uv run python src/cli/main.py
```

## Features

- Add tasks with title and optional description
- View task list with completion status
- Update existing task details
- Delete tasks from memory
- Mark tasks as complete or incomplete
- Graceful exit

## Implementation Details

This project uses Spec-Driven Development (SDD). All code changes are derived from specifications in the `specs/` directory and implemented via Claude Code using the `sp.implement` workflow.
