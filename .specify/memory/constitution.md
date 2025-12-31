<!--
SYNC IMPACT REPORT
================
Version change: 0.0.0 → 1.0.0 (MAJOR - initial constitution)
Added Principles:
- I. Spec-Driven Development (NON-NEGOTIABLE)
- II. Phase-Based Evolution (NON-NEGOTIABLE)
- III. Monorepo Organization
- IV. Clean Code Standards
- V. WSL 2 for Windows (NON-NEGOTIABLE)
- VI. Security & Secrets Management
- VII. AI-First Development
- VIII. Cloud-Native Architecture
Removed Principles: (none)
Added Sections:
- Technology Stack by Phase
- Constraints
- Success Criteria
Templates requiring updates:
  ✅ plan-template.md - reviewed, no changes needed
  ✅ spec-template.md - reviewed, no changes needed
  ✅ tasks-template.md - reviewed, no changes needed
Follow-up TODOs: (none)
-->

# Hackathon II - Todo App Evolution Constitution

## Core Principles

### I. Spec-Driven Development (NON-NEGOTIABLE)

**All code MUST be generated through Claude Code from specifications. No manual coding allowed.**

The Spec-Kit lifecycle is mandatory for all features:
1. **Specify** (`spec.md`) - Define WHAT to build with user stories, acceptance criteria
2. **Plan** (`plan.md`) - Define HOW to build with architecture and components
3. **Tasks** (`tasks.md`) - Break into atomic, testable work units
4. **Implement** - Execute tasks via Claude Code, mapping every change back to Task IDs

No code may be written without a corresponding spec/plan/tasks entry. This prevents "vibe coding" and ensures all features map to explicit requirements. Every commit message must reference the Task ID being implemented.

**Rationale**: Spec-driven development ensures traceability, reproducibility, and alignment with requirements. The hackathon evaluates the process, prompts, and iterations—not just the final code.

### II. Phase-Based Evolution (NON-NEGOTIABLE)

**The project MUST evolve through exactly 5 phases in order. Each phase builds on the previous one.**

| Phase | Name | Technology | Scope |
|--------|--------|-------------|--------|
| I | Console App | Python 3.13+, in-memory storage | Basic CRUD: Add, Delete, Update, View, Mark Complete |
| II | Full-Stack Web | Next.js 16+, FastAPI, SQLModel, Neon DB | Multi-user with Better Auth authentication |
| III | AI Chatbot | OpenAI Agents SDK, MCP SDK | Natural language interface via MCP tools |
| IV | Local K8s | Minikube, Helm, kubectl-ai, Kagent | Containerized deployment |
| V | Cloud Deployment | Azure/GKE, Kafka, Dapr | Event-driven architecture with advanced features |

No phase may be skipped. Technology stack for each phase is fixed as specified above. Advanced features (recurring tasks, due dates, reminders, priorities, tags) are introduced in Phase V only.

**Rationale**: Phased evolution mirrors real-world software growth and ensures mastery of each technology layer before advancing.

### III. Monorepo Organization

**All phases exist in a single repository with clear separation between frontend and backend code.**

Repository structure:
```
hackathon-todo/
├── .specify/              # Spec-Kit configuration
├── specs/                 # Feature specifications (organized by phase)
├── history/               # Prompt History Records (PHRs)
├── frontend/              # Next.js app (Phase II+)
├── backend/               # FastAPI + MCP (Phase I+)
├── k8s/                  # Helm charts & manifests (Phase IV+)
├── CLAUDE.md              # Root Claude Code instructions
└── README.md              # Project documentation
```

Frontend and backend have separate `CLAUDE.md` files with stack-specific guidance. All cross-service communication happens through REST API (Phase II+) and eventually Dapr service invocation (Phase V).

**Rationale**: Single context enables Claude Code to make cross-cutting changes. Clear separation prevents frontend/backend code from becoming intertwined.

### IV. Clean Code Standards

**Code must follow clean code principles with consistent formatting and error handling.**

All code MUST:
- Use descriptive variable and function names (no single letters except loop counters)
- Keep functions under 50 lines; split if longer
- Include docstrings for all public functions and classes
- Handle errors explicitly with appropriate HTTP status codes
- Use type hints (Python) or TypeScript (frontend) throughout

**Standards**:
- **Python**: PEP 8 compliant, 100 char line limit, use `uv` for dependency management
- **TypeScript/Next.js**: ESLint + Prettier configured, Server Components by default
- **API**: RESTful design with OpenAPI/Swagger documentation (FastAPI auto-generates)

**Rationale**: Consistent code quality enables maintainability across phases and simplifies collaboration with AI agents.

### V. WSL 2 for Windows (NON-NEGOTIABLE)

**Windows users MUST use WSL 2 for all development. No PowerShell or CMD for project commands.**

All terminal commands MUST use `wsl` prefix:
```bash
wsl ls                    # Not: ls
wsl python main.py          # Not: python main.py
wsl docker build .          # Not: docker build .
```

WSL 2 must be the default version (version 2). This ensures Linux-native tooling works correctly for Python, Docker, and Kubernetes tools.

**Rationale**: The hackathon technology stack (Python, FastAPI, Minikube, kubectl) is Linux-native and works best in WSL 2 environment.

### VI. Security & Secrets Management

**All secrets MUST be stored in environment variables. Never commit secrets to repository.**

**Required Secrets**:
- `DATABASE_URL` - Neon PostgreSQL connection string
- `BETTER_AUTH_SECRET` - Shared secret for JWT signing
- `OPENAI_API_KEY` - For OpenAI Agents SDK (Phase III+)

**Secrets Access Pattern**:
- Local development: `.env` file (gitignored)
- Kubernetes: Kubernetes Secrets (Phase IV+)
- Cloud: Dapr Secrets component (Phase V) or cloud provider secrets

**Authentication Requirements** (Phase II+):
- All API endpoints require JWT token in `Authorization: Bearer <token>` header
- Better Auth manages frontend sessions and issues JWT tokens
- FastAPI middleware validates JWT and extracts user ID
- All data queries are filtered by authenticated user's ID

**Rationale**: Secret leaks are security vulnerabilities. Environment-based secrets work across all deployment targets (local, K8s, cloud).

### VII. AI-First Development

**All AI agent interactions follow the MCP (Model Context Protocol) specification.**

**MCP Server Requirements** (Phase III+):
- Expose task operations as tools with clear inputs/outputs
- All tools are stateless; state is stored in Neon DB
- Tools MUST be idempotent where possible
- Return structured JSON responses

**Agent Behavior** (Phase III+):
- Tool selection based on user intent (add, list, complete, delete, update)
- Confirm actions before execution when ambiguous
- Handle errors gracefully with user-friendly messages
- Maintain conversation context via database (not in-memory)

**AIOps Tools Usage** (Phase IV+):
- Use `kubectl-ai` for Kubernetes operations (debugging, scaling)
- Use `kagent` for cluster analysis and optimization
- Use Gordon (Docker AI) for container operations when available

**Rationale**: AI agents need standardized interfaces (MCP) to interact reliably with application code. Stateless design enables horizontal scaling.

### VIII. Cloud-Native Architecture

**Phase IV and V MUST use cloud-native patterns and tools.**

**Containerization**:
- Multi-stage Docker builds for smaller images
- Alpine or distroless base images
- Each service (frontend, backend) has its own Dockerfile

**Kubernetes Deployment**:
- Helm charts for templating and version management
- Resource limits and requests defined
- Probes (liveness, readiness) for health checks
- ConfigMaps for environment-specific configuration

**Dapr Integration** (Phase V):
- Pub/Sub building block for Kafka abstraction
- State management for conversation history
- Service invocation for frontend-to-backend calls
- Bindings (cron) for reminders
- Secrets component for credential management

**Kafka Event-Driven Architecture** (Phase V):
- All task operations publish to `task-events` topic
- Reminder system consumes from `reminders` topic
- Real-time sync via `task-updates` topic
- Dapr Pub/Sub provides vendor-agnostic messaging layer

**Rationale**: Cloud-native patterns ensure applications are scalable, observable, and portable across cloud providers.

## Technology Stack by Phase

| Phase | Technology | Version/Notes |
|--------|-------------|----------------|
| I | Python | 3.13+, uv package manager, in-memory storage |
| II | Frontend | Next.js 16+, App Router, TypeScript, Tailwind CSS |
| II | Backend | FastAPI, SQLModel ORM |
| II | Database | Neon Serverless PostgreSQL |
| II | Auth | Better Auth with JWT plugin |
| III | Frontend | OpenAI ChatKit |
| III | Backend | FastAPI + OpenAI Agents SDK |
| III | MCP | Official MCP SDK for Python |
| IV | Container Runtime | Docker, Docker Desktop |
| IV | Docker AI | Gordon (if available) |
| IV | Orchestration | Minikube |
| IV | Package Manager | Helm Charts |
| IV | AI DevOps | kubectl-ai, Kagent |
| V | Event Broker | Kafka (Redpanda Cloud or Strimzi) |
| V | Distributed Runtime | Dapr (Full: Pub/Sub, State, Bindings, Secrets, Service Invocation) |
| V | Cloud K8s | Azure AKS, Google GKE, or Oracle OKE |

## Constraints

### Development Constraints

- **No manual coding allowed** - All code must be generated via Claude Code from specs
- **All phases must be completed in order** - No skipping phases
- **Spec-driven workflow mandatory** - All code changes must map back to spec/plan/tasks
- **WSL 2 required for Windows** - No PowerShell or CMD for development

### Technology Constraints

- **Fixed stack per phase** - No unauthorized technology substitutions
- **Better Auth with JWT** - Required for Phase II+ authentication
- **Neon PostgreSQL** - Required database for Phase II+
- **OpenAI ChatKit** - Required frontend for Phase III+
- **Official MCP SDK** - Required for Phase III+ MCP server

### Submission Constraints

- **Demo video under 90 seconds** - Judges only watch first 90 seconds
- **Public GitHub repository** - All source code visible
- **Deployed application links** - For Phase II+, working deployment required
- **Specs/ folder** - All specification files must exist

## Success Criteria

### Phase Completion Criteria

Each phase must meet:
- [ ] Working application demonstrating all phase features
- [ ] Spec/plan/tasks files created and complete
- [ ] Code generated via Claude Code (no manual coding)
- [ ] Demo video under 90 seconds
- [ ] Deployed (if applicable for phase)
- [ ] All commits reference Task IDs

### Project Success Criteria

- [ ] All 5 phases completed
- [ ] Total 1,000 points earned (100 + 150 + 200 + 250 + 300)
- [ ] Bonus features implemented for extra points
- [ ] Complete monorepo with working applications
- [ ] Full traceability from features to tasks to code

## Governance

### Amendment Procedure

Constitution amendments require:
1. Document proposed change with rationale
2. Update semantic version (MAJOR/MINOR/PATCH)
3. Update all affected templates and documentation
4. Create PHR record documenting the change

### Versioning Policy

- **MAJOR** (X.0.0): Backward-incompatible changes, principle removal, redefinition of core requirements
- **MINOR** (0.X.0): New principle added, existing principle materially expanded
- **PATCH** (0.0.X): Clarifications, wording fixes, non-semantic changes

### Compliance Review

All development outputs must pass constitution checks:
1. Spec compliance → FAIL if code exists without spec
2. Technology violations → Must reference exception in ADR
3. Manual coding → Reject, require spec update
4. Phase order → FAIL if phases completed out of order
5. WSL 2 usage → FAIL if PowerShell/CMD used on Windows

### Hierarchy of Authority

Constitution > Spec > Plan > Tasks > Implementation

If conflicts arise between documents, constitution takes precedence. Any deviations from constitution principles must be documented in an ADR with justification.

**Version**: 1.0.0 | **Ratified**: 2024-12-31 | **Last Amended**: 2024-12-31
