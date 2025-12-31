# Quickstart Guide: Phase I Console Todo App

**Input**: Implementation plan from plan.md
**Created**: 2024-12-31
**Phase**: I - Console App

## Prerequisites

### System Requirements
- Python 3.13+ installed
- WSL 2 (Windows) or Unix-like shell (Linux/Mac)
- Text editor or IDE for code review

### Installation Steps

```bash
# 1. Navigate to project directory
cd /path/to/Todo App

# 2. Create backend directory structure
mkdir -p backend/src/models backend/src/cli backend/tests

# 3. Create pyproject.toml for uv package management
cat > backend/pyproject.toml << 'EOF'
[project]
name = "console-todo"
version = "0.1.0"
description = "Simple command-line todo application"
requires-python = ">=3.13"
dependencies = []

[project.scripts]
start = "python src/cli/main.py"

[build-system]
requires = ["hatchling"]
build-backend = "hatchling.build"
EOF

# 4. Initialize uv project (optional for faster dependency management)
# cd backend
# uv sync

# 5. Verify Python version
python --version  # Should be 3.13+
```

## Project Structure

```
backend/
├── src/
│   ├── cli/
│   │   ├── __init__.py
│   │   └── main.py
│   └── models/
│       ├── __init__.py
│       └── task.py
├── tests/
│   ├── __init__.py
│   └── test_todo.py
├── pyproject.toml
├── CLAUDE.md
└── README.md
```

## Running the Application

```bash
# Method 1: Using uv (recommended)
cd backend
uv run python src/cli/main.py

# Method 2: Using python directly
cd backend
python src/cli/main.py

# Method 3: Using project script
cd backend
python -m src.cli.main
```

## Expected Behavior

On first launch, you should see:
```
===================================
    Console Todo App v0.1.0
===================================

Main Menu:
1. Add Task
2. View Tasks
3. Update Task
4. Delete Task
5. Mark Complete
6. Exit

Enter choice (1-6):
```

## Feature Verification

After running the application, verify each feature:

| Feature | How to Test | Expected Result |
|---------|-------------|-----------------|
| Add Task | Choose option 1, enter title "Buy groceries", optional description "Weekly shopping", confirm | Task appears in task list with ID 1 |
| View Tasks | Choose option 2 after adding 2-3 tasks | All tasks displayed with status indicators (✗ incomplete, ✓ complete) |
| Update Task | Choose option 3, enter ID 1, enter new title "Buy weekly groceries", confirm | Task 1 title is updated |
| Delete Task | Choose option 4, enter ID 1, confirm | Task 1 is removed from list |
| Mark Complete | Choose option 2 to view tasks, choose option 5, enter ID 1, confirm | Task 1 status changes to complete (✓) |
| Exit | Choose option 6 | Application exits with exit code 0 |

## Troubleshooting

### Python version error
```bash
# Check Python version
python --version

# If < 3.13, install via pyenv or upgrade system Python
```

### Import errors
```bash
# Ensure running from backend directory
cd backend
python src/cli/main.py

# Or add src to PYTHONPATH
export PYTHONPATH="${PYTHONPATH}:$(pwd)/src"
python -m cli.main
```

### WSL path issues on Windows
```bash
# Use wsl prefix for all commands
wsl cd /mnt/c/Users/Admin/OneDrive/Desktop/Todo\ App/backend
wsl python src/cli/main.py
```

## Development Workflow (Claude Code)

1. **Read spec**: Review `spec.md` for user stories and requirements
2. **Read plan**: Review `plan.md` for architecture decisions
3. **Read data model**: Review `data-model.md` for entity definitions
4. **Generate code**: Use Claude Code to implement according to tasks
5. **Test manually**: Run application and verify each feature
6. **Iterate**: Fix issues until all success criteria met

## Next Steps

After Phase I completion:
1. Run `/sp.tasks` to generate implementation tasks
2. Run `/sp.implement` to execute tasks via Claude Code
3. Test all user stories independently
4. Create demo video (<90 seconds)
5. Commit and push to GitHub
6. Submit for Phase I evaluation

## Success Criteria Checklist

- [ ] Application starts without errors
- [ ] All 5 Basic Level features working (Add, Delete, Update, View, Mark Complete)
- [ ] All FR-001 to FR-010 functional requirements met
- [ ] All SC-001 to SC-007 success criteria met
- [ ] Code follows PEP 8 with type hints
- [ ] Docstrings on all public functions
- [ ] Demo video recorded (<90 seconds)
- [ ] GitHub repository updated
