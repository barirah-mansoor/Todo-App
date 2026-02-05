# FlowTask
> *Task flows easier.*

FlowTask is a high-fidelity, intelligent task management ecosystem designed for absolute fluidity. By merging a premium cinematic interface with deep-layer AI integration, FlowTask transforms your workflow into an immersive experience.

## 🌌 The Philosophy
Most todo apps feel like chores. **FlowTask** feels like a mission control center. We believe that when your tools look beautiful and respond intelligently, your productivity reaches a state of flow.

## 🚀 Key Features
- **Cinematic Workspace**: A deep-indigo environment built with advanced glassmorphism and motion design.
- **Quantum Assistant**: A persistent AI side-pane that understands natural language commands to manage your task layer.
- **Fluid Intelligence**: Real-time sync between your manual inputs and AI-generated task protocols.
- **Micro-SaaS Ready**: Built on a modern tech stack (FastAPI + Next.js) with production-grade Docker and Kubernetes support.

## �️ Tech Stack
- **Frontend**: Next.js 15, Tailwind CSS, TypeScript.
- **Backend**: FastAPI, SQLAlchemy, PostgreSQL.
- **AI Engine**: Groq-powered Task Transformation Agent.
- **Infrastructure**: Docker, Minikube (K8s), Helm.

## � Deployment Guide

### Local Development
```bash
# Frontend
cd frontend
npm install
npm run dev

# Backend
cd backend
python -m venv venv
.\venv\Scripts\activate
pip install -r requirements.txt
python main.py
```

### Kubernetes (Minikube)
If you are using the integrated environment provided in this workspace:
1. Ensure Docker is running.
2. Initialize the cluster: `.\minikube start`
3. Deploy the stack: `.\helm install flowtask ./charts`
4. Access the frontend: `.\minikube service todo-chatbot-frontend --url`

## 🛡️ Developer Notes
- **Environment**: Ensure `.env` is configured in both `backend` and `frontend` directories.
- **Prefixes**: Always use `.\` before `minikube` or `helm` if you are using the binaries provided in the root folder.

---

*FlowTask // Version 1.0.0*