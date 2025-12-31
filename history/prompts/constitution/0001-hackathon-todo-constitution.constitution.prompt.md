---
id: 0001
title: Hackathon todo constitution
stage: constitution
date: 2024-12-31
surface: agent
model: claude-opus-4.5
feature: none
branch: master
user: Admin
command: /sp.constitution
labels: ["constitution","hackathon-todo","spec-driven-development"]
links:
  spec: null
  ticket: null
  adr: null
  pr: null
files:
 - .specify/memory/constitution.md
 - constitution-setup.md
tests:

---

## Prompt

"Project: Hackathon II - Todo App Evolution

Core principles:
- Spec-Driven Development (NON-NEGOTIABLE) - All code must be generated via Claude Code from specs, no manual coding
- Phase-Based Evolution (NON-NEGOTIABLE) - 5 phases in order: Console → Web → Chatbot → Local K8s → Cloud
- Monorepo Organization - Single repository with frontend/backend separation
- Clean Code Standards - Descriptive names, docstrings, proper structure
- WSL 2 for Windows (NON-NEGOTIABLE) - Use WSL 2 for all development commands
- Security & Secrets Management - Environment variables, no hardcoded credentials
- AI-First Development - OpenAI Agents SDK, MCP tools for conversational interface
- Cloud-Native Architecture - Docker, Kubernetes, event-driven with Kafka and Dapr

Key standards:
- All code changes must map back to spec/plan/tasks
- Use Claude Code Subagents for reusable intelligence
- Technology stack fixed per phase
- Better Auth with JWT for frontend/backend communication
- Neon PostgreSQL for database (Phase II+)
- OpenAI ChatKit for chatbot UI (Phase III+)

Technology Stack by Phase:
Phase I: Python 3.13+, uv, Claude Code, Spec-Kit Plus, in-memory storage
Phase II: Next.js 16+, FastAPI, SQLModel, Neon PostgreSQL, Better Auth with JWT
Phase III: OpenAI ChatKit, OpenAI Agents SDK, Official MCP SDK, stateless chat endpoint
Phase IV: Docker, Minikube, Helm charts, kubectl-ai, Kagent, Gordon (Docker AI)
Phase V: Kafka (Redpanda/Strimzi), Dapr, DigitalOcean DOKS/Azure AKS/Google GKE, event-driven architecture

Constraints:
- No manual coding allowed - must use spec-driven workflow
- All phases must be completed in order
- WSL 2 required for Windows users
- Demo video under 90 seconds for each phase submission

Success criteria:
- All phases completed with working applications
- Specs/plan/tasks traceable for every feature
- Deployed applications at each phase
- Demo videos demonstrating features"

## Response snapshot

Constitution v1.0.0 created for Hackathon II Todo App with:
- 8 core principles (Spec-Driven, Phase-Based, Monorepo, Clean Code, WSL 2, Security, AI-First, Cloud-Native)
- Technology stack by phase documented
- Constraints defined (no manual coding, WSL 2, phase order)
- Success criteria for each phase and project
- Governance section with amendment procedure and versioning policy
- Complete compliance checklist for constitution enforcement

## Outcome

- ✅ Impact: Project constitution establishes spec-driven workflow, phase evolution, monorepo structure, and cloud-native architecture principles for Hackathon II Todo App
- 🧪 Tests: N/A (governance document)
- 📁 Files: .specify/memory/constitution.md created with 8 principles, technology stack table, constraints, success criteria, and governance
- 🔁 Next prompts: /sp.specify for Phase I (Console App)
- 🧠 Reflection: Constitution aligns perfectly with hackathon requirements from spec file. All principles are declarative and testable.

## Evaluation notes (flywheel)

- Failure modes observed: None
- Graders run and results (PASS/FAIL): N/A
- Prompt variant (if applicable): v1
- Next experiment (smallest change to try): Proceed to Phase I spec creation (/sp.specify)
