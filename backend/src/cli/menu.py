from cli.commands import (
    add_task_handler,
    list_tasks_handler,
    update_task_handler,
    delete_task_handler,
    toggle_complete_handler,
    exit_handler
)
from models.task import TaskList


def display_menu() -> None:
    """Display the main menu."""
    print("\n" + "=" * 50)
    print("        CONSOLE TODO APP v0.1.0")
    print("=" * 50)
    print("1. Add Task")
    print("2. View Tasks")
    print("3. Update Task")
    print("4. Delete Task")
    print("5. Mark Task Complete")
    print("6. Exit")
    print("-" * 50)


def run_menu(task_list: TaskList) -> None:
    """Main menu loop."""
    while True:
        display_menu()
        choice = input("Enter choice (1-6): ").strip()

        if choice == '1':
            add_task_handler(task_list)
        elif choice == '2':
            list_tasks_handler(task_list)
        elif choice == '3':
            update_task_handler(task_list)
        elif choice == '4':
            delete_task_handler(task_list)
        elif choice == '5':
            toggle_complete_handler(task_list)
        elif choice == '6':
            exit_handler()
        else:
            print("Invalid choice. Please enter a number between 1 and 6.")
