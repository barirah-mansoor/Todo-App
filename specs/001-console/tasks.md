---

description: "Task list for Phase I: Console Todo Application"
---

# Tasks: 001-console

**Input**: Design documents from `plan.md`, `spec.md`, `data-model.md`
**Prerequisites**: plan.md (required), spec.md (required for user stories), data-model.md (required for entities)
**Tests**: None for Phase I - tests were not requested in feature specification

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Format: `[ID] [P?] [Story] Description with file path`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3)
- Include exact file paths in descriptions

## Path Conventions

- Single project: `backend/src/`, `tests/` at repository root

<!--
  ============================================================================
  All tasks below follow the task breakdown for Phase I Console Todo App
  Each phase should be independently testable and completable
  ============================================================================
-->

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialization and basic structure

- [X] T001 Create backend directory structure
- [X] T002 Initialize Python project with uv package manager
- [X] T003 [P] Create CLI module structure
- [X] T004 [P] Create models module structure
- [X] T005 Create pyproject.toml with Python 3.13+ requirement
- [X] T006 Create CLAUDE.md with stack-specific guidance
- [X] T007 Create README.md with setup instructions

**Checkpoint**: Foundation ready - user story implementation can now begin

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core infrastructure that MUST be complete before ANY user story can be implemented

⚠️ CRITICAL: No user story work can begin until this phase is complete

- [X] T008 Implement Task dataclass in backend/src/models/task.py
- [X] T009 Implement TaskList class in backend/src/models/task.py
- [X] T010 Implement validation functions in backend/src/models/task.py
- [X] T011 Create CLI menu system in backend/src/cli/menu.py
- [X] T012 Create CLI command handlers in backend/src/cli/commands.py
- [X] T013 Create main CLI entry point in backend/src/cli/main.py
- [X] T014 Create __init__.py files for all modules

**Checkpoint**: Foundation ready - user story implementation can now begin in parallel

---

## Phase 3: User Story 1 - Add Task (Priority: P1) 🎯 MVP

**Goal**: Users can add new todo items with title and optional description

**Independent Test**: Can be fully tested by running app, selecting "Add Task", entering a valid title and description, confirming, then viewing the task list to verify the new task appears.

### Implementation for User Story 1

- [X] T015 [P] [US1] Create Task dataclass in backend/src/models/task.py
- [X] T016 [P] [US1] Add add_task() method to TaskList class in backend/src/models/task.py
- [X] T017 [P] [US1] Create add task command handler in backend/src/cli/commands.py
- [X] T018 [US1] Wire add task command to CLI menu in backend/src/cli/menu.py

**Checkpoint**: At this point, User Story 1 (Add Task) should be fully functional and testable independently

---

## Phase 4: User Story 2 - View Task List (Priority: P1) 🎯 MVP

**Goal**: Users can see all their todo items with completion status indicators

**Independent Test**: Can be fully tested by adding 2-3 tasks, then selecting "View Tasks" to verify all tasks display correctly with ID, title, status, and timestamp.

### Implementation for User Story 2

- [X] T019 [P] [US2] Add list_all() method to TaskList class in backend/src/models/task.py
- [X] T020 [P] [US2] Create list tasks command handler in backend/src/cli/commands.py
- [X] T021 [US2] Create task display formatter in backend/src/cli/display.py
- [X] T022 [US2] Wire list tasks command to CLI menu in backend/src/cli/menu.py

**Checkpoint**: At this point, User Stories 1 AND 2 should both work independently

---

## Phase 5: User Story 3 - Update Task (Priority: P2)

**Goal**: Users can modify an existing task's title and/or description

**Independent Test**: Can be fully tested by creating a task, then updating it with new title/description, then viewing the list to verify changes are reflected correctly.

### Implementation for User Story 3

- [X] T023 [P] [US3] Add update_task() method to TaskList class in backend/src/models/task.py
- [X] T024 [P] [US3] Create update task command handler in backend/src/cli/commands.py
- [X] T025 [US3] Wire update task command to CLI menu in backend/src/cli/menu.py

**Checkpoint**: At this point, User Stories 1, 2, AND 3 should all work independently

---

## Phase 6: User Story 4 - Delete Task (Priority: P2)

**Goal**: Users can remove a task from their list

**Independent Test**: Can be fully tested by creating 2-3 tasks, then deleting one, then viewing the list to verify only the specified task is removed.

### Implementation for User Story 4

- [X] T026 [P] [US4] Add delete_task() method to TaskList class in backend/src/models/task.py
- [X] T027 [P] [US4] Create delete task command handler in backend/src/cli/commands.py
- [X] T028 [US4] Wire delete task command to CLI menu in backend/src/cli/menu.py

**Checkpoint**: At this point, User Stories 1, 2, 3, AND 4 should all work independently

---

## Phase 7: User Story 5 - Mark Task as Complete (Priority: P1) 🎯 MVP

**Goal**: Users can toggle task completion status between complete and incomplete

**Independent Test**: Can be fully tested by creating tasks, marking some as complete, viewing the list to verify status changes are reflected and can be toggled.

### Implementation for User Story 5

- [X] T029 [P] [US5] Add toggle_complete() method to TaskList class in backend/src/models/task.py
- [X] T030 [P] [US5] Create mark complete command handler in backend/src/cli/commands.py
- [X] T031 [US5] Wire mark complete command to CLI menu in backend/src/cli/menu.py

**Checkpoint**: At this point, User Stories 1, 2, 3, 4, AND 5 should all work independently

---

## Phase 8: User Story 6 - Exit Application (Priority: P3)

**Goal**: Users can exit the application gracefully

**Independent Test**: Can be fully tested by running the application and selecting "Exit" from the main menu or typing "exit" or "quit" at any prompt to verify the program terminates cleanly.

### Implementation for User Story 6

- [X] T032 [P] [US6] Add exit handling to CLI menu in backend/src/cli/menu.py
- [X] T033 [P] [US6] Add exit command to command handlers in backend/src/cli/commands.py
- [X] T034 [P] [US6] Implement graceful shutdown in backend/src/cli/main.py

**Checkpoint**: All user stories should now be independently functional

---

## Phase 9: Polish & Cross-Cutting Concerns

**Purpose**: Final improvements that affect multiple user stories

- [X] T035 Code cleanup and PEP 8 compliance
- [X] T036 Add input validation error messages
- [X] T037 Add task formatting in list display
- [X] T038 Add empty task list message
- [X] T039 Add user confirmation prompts for destructive actions
- [X] T040 Verify all FR-001 to FR-010 requirements are met
- [X] T041 Run quickstart.md validation steps

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies - can start immediately
- **Foundational (Phase 2)**: Depends on Setup completion - BLOCKS all user stories
- **User Stories (Phase 3-8)**: All depend on Foundational phase completion
- **Polish (Phase 9)**: Depends on all user stories being complete

### User Story Dependencies

- **User Story 1 (P1)**: Can start after Foundational - No dependencies on other stories
- **User Story 2 (P1)**: Can start after Foundational - No dependencies on other stories
- **User Story 3 (P2)**: Can start after Foundational - May integrate with US1-5 but should be independently testable
- **User Story 4 (P2)**: Can start after Foundational - May integrate with US1-5 but should be independently testable
- **User Story 5 (P1)**: Can start after Foundational - May integrate with US1-5 but should be independently testable
- **User Story 6 (P3)**: Can start after Foundational - No dependencies on other stories

### Within Each User Story

- Tasks marked [P] can run in parallel (within the same user story)
- Task dependencies: Tasks T015 depends on T008; T016 depends on T008; etc.
- Story complete before moving to next priority

### Parallel Opportunities

- All Setup tasks marked [P] can run in parallel (T001-T007)
- Within each user story, parallel tasks marked [P] can run together
- Different user stories can be worked on in parallel by different team members

---

## Implementation Strategy

### MVP First (User Stories P1 Only)

1. Complete Phase 1: Setup
2. Complete Phase 2: Foundational (CRITICAL - blocks all stories)
3. Complete Phase 3: User Story 1 (Add Task)
4. Complete Phase 4: User Story 2 (View Tasks)
5. Complete Phase 7: User Story 5 (Mark Complete)
6. **STOP and VALIDATE**: Test P1 stories independently
7. Deploy/demo if ready

### Incremental Delivery

1. Complete Setup + Foundational → Foundation ready
2. Add Task → Test independently → MVP delivered
3. Add View Tasks → Test independently → Add to MVP
4. Add Mark Complete → Test independently → Add to MVP
5. Implement P2 and P3 stories to complete all features
6. Each story adds value without breaking previous stories

### Parallel Team Strategy

With multiple developers:
1. Team completes Setup + Foundational together
2. Once Foundational is done:
   - Developer A: User Stories 1 and 2
   - Developer B: User Stories 3 and 4
   - Developer C: User Story 5 and 6
3. Stories complete and integrate independently

---

## Task Summary

| Phase | Tasks | Priority | Purpose |
|--------|-------|----------|
| 1: Setup | T001-T007 | Project initialization |
| 2: Foundational | T008-T014 | Core data structures and CLI framework |
| 3: US1 (P1) | T015-T018 | Add task functionality |
| 4: US2 (P1) | T019-T022 | View tasks functionality |
| 5: US3 (P2) | T023-T025 | Update task functionality |
| 6: US4 (P2) | T026-T028 | Delete task functionality |
| 7: US5 (P1) | T029-T031 | Mark complete functionality |
| 8: US6 (P3) | T032-T034 | Exit application |
| 9: Polish | T035-T041 | Code quality and refinements |

**Total Tasks**: 41

---

## Notes

- [P] tasks = different files, no dependencies - can run in parallel
- Tasks within same user story follow sequential dependencies
- User Stories 1, 2, and 5 are Priority 1 (MVP)
- User Stories 3 and 4 are Priority 2
- User Story 6 is Priority 3
- All tasks reference TaskList and Task classes from data-model.md
- PEP 8 compliance: 100 char line limit, type hints, docstrings
- Commit after each task or logical group
- Stop at any checkpoint to validate story independently
