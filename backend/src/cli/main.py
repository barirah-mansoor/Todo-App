import sys
import os

# Add the src directory to sys.path to allow absolute imports
sys.path.append(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

from cli.menu import run_menu
from models.task import TaskList


def main() -> None:
    """Entry point for the Console Todo application."""
    task_list = TaskList()
    try:
        run_menu(task_list)
    except KeyboardInterrupt:
        print("\nExiting...")
        exit(0)


if __name__ == "__main__":
    main()
