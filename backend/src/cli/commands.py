import sys
from typing import NoReturn
from models.task import TaskList, validate_title, validate_description


def add_task_handler(task_list: TaskList) -> None:
    """Handle user input for adding a new task."""
    title = input("Enter title: ").strip()
    is_valid, msg = validate_title(title)
    if not is_valid:
        print(f"Error: {msg}")
        return

    description = input("Enter description (optional): ").strip()
    is_valid, msg = validate_description(description)
    if not is_valid:
        print(f"Error: {msg}")
        return

    task = task_list.add_task(title, description)
    print(f"✅ Task added successfully (ID: {task.id})")


def list_tasks_handler(task_list: TaskList) -> None:
    """Handle displaying all tasks."""
    tasks = task_list.list_all()
    if not tasks:
        print("No tasks found.")
        return

    print("\nTasks:")
    print("-" * 50)
    for task in tasks:
        status = "✓" if task.completed else "✗"
        print(f"[{status}] {task.id}: {task.title}")
        if task.description:
            print(f"    {task.description}")
    print("-" * 50)


def update_task_handler(task_list: TaskList) -> None:
    """Handle updating an existing task."""
    try:
        task_id = int(input("Enter task ID to update: ").strip())
    except ValueError:
        print("Error: Invalid ID format")
        return

    task = task_list.get_task(task_id)
    if not task:
        print(f"Error: Task {task_id} not found")
        return

    print(f"Updating task {task_id} (leave blank to keep current value)")
    new_title = input(f"New title [{task.title}]: ").strip()
    new_description = input(f"New description [{task.description}]: ").strip()

    title = new_title if new_title else task.title
    description = new_description if new_description else task.description

    is_valid, msg = validate_title(title)
    if not is_valid:
        print(f"Error: {msg}")
        return

    is_valid, msg = validate_description(description)
    if not is_valid:
        print(f"Error: {msg}")
        return

    task_list.update_task(task_id, title, description)
    print(f"✅ Task {task_id} updated successfully")


def delete_task_handler(task_list: TaskList) -> None:
    """Handle deleting a task."""
    try:
        task_id = int(input("Enter task ID to delete: ").strip())
    except ValueError:
        print("Error: Invalid ID format")
        return

    task = task_list.get_task(task_id)
    if not task:
        print(f"Error: Task {task_id} not found")
        return

    confirm = input(f"Are you sure you want to delete task {task_id}? (y/n): ").lower()
    if confirm == 'y':
        task_list.delete_task(task_id)
        print(f"✅ Task {task_id} deleted")
    else:
        print("Deletion cancelled")


def toggle_complete_handler(task_list: TaskList) -> None:
    """Handle toggling task completion."""
    try:
        task_id = int(input("Enter task ID to toggle: ").strip())
    except ValueError:
        print("Error: Invalid ID format")
        return

    if task_list.toggle_complete(task_id):
        task = task_list.get_task(task_id)
        status = "complete" if task.completed else "incomplete"
        print(f"✅ Task {task_id} marked as {status}")
    else:
        print(f"Error: Task {task_id} not found")


def exit_handler() -> NoReturn:
    """Handle application exit."""
    print("Exiting...")
    sys.exit(0)
