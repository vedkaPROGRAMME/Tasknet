# TaskNest

A simple task management application built for the SRE Bootcamp. This project demonstrates a full-stack application that will evolve from localhost deployment through Kubernetes, GitOps, and observability.

## 🏗️ Architecture

```
User → Frontend (React/Nginx)
      → Backend (FastAPI)
      → Database (PostgreSQL)
```

## 🚀 Features

- **View Tasks**: Display all tasks with completion status
- **Create Tasks**: Add new tasks with title and description
- **Toggle Completion**: Mark tasks as complete/incomplete
- **Delete Tasks**: Remove tasks from the list
- **Persistent Storage**: PostgreSQL database for data persistence

## 📋 Prerequisites

- Docker and Docker Compose
- Git

## 🛠️ Tech Stack

### Backend
- **FastAPI**: Modern Python web framework
- **SQLAlchemy**: ORM for database operations
- **PostgreSQL**: Relational database
- **Pydantic**: Data validation

### Frontend
- **React**: UI library
- **Vite**: Build tool and dev server
- **Vanilla CSS**: Styling

### Deployment
- **Docker**: Containerization
- **Docker Compose**: Multi-container orchestration
- **Nginx**: Static file serving

## 🏃 Quick Start

### 1. Clone the repository

```bash
git clone <repository-url>
cd tasknest
```

### 2. Start with Docker Compose

```bash
cd deploy/docker-compose
docker-compose up -d
```

### 3. Access the application

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:8000
- **API Docs**: http://localhost:8000/docs

### 4. Stop the application

```bash
docker-compose down
```

To remove all data:
```bash
docker-compose down -v
```

## 🔧 Configuration

### Environment Variables

#### Backend (`backend/.env`)
```env
DATABASE_URL=postgresql://tasknest:tasknest@db:5432/tasknest
API_TITLE=TaskNest API
API_VERSION=1.0.0
CORS_ORIGINS=http://localhost:3000,http://localhost
```

#### Frontend (`frontend/.env`)
```env
VITE_API_URL=http://localhost:8000
```

## 📡 API Endpoints

### Health Check
```
GET /health
```

### Tasks
```
GET    /tasks          # List all tasks
POST   /tasks          # Create a new task
PATCH  /tasks/{id}     # Update a task
DELETE /tasks/{id}     # Delete a task
```

### Example: Create Task
```bash
curl -X POST http://localhost:8000/tasks \
  -H "Content-Type: application/json" \
  -d '{"title":"My First Task","description":"Task description"}'
```

## 🧪 Development

### Backend Development

```bash
cd backend

# Create virtual environment
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Run development server
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

### Frontend Development

```bash
cd frontend

# Install dependencies
npm install

# Run development server
npm run dev
```

## 📁 Project Structure

```
tasknest/
├── backend/                 # FastAPI backend
│   ├── app/
│   │   ├── __init__.py
│   │   ├── main.py         # FastAPI application
│   │   ├── models.py       # SQLAlchemy models
│   │   ├── schemas.py      # Pydantic schemas
│   │   ├── database.py     # Database configuration
│   │   └── config.py       # Settings management
│   ├── requirements.txt
│   ├── Dockerfile
│   └── .env.example
├── frontend/               # React frontend
│   ├── src/
│   │   ├── components/    # React components
│   │   ├── services/      # API service layer
│   │   ├── App.jsx        # Main app component
│   │   ├── main.jsx       # Entry point
│   │   └── index.css      # Styles
│   ├── public/
│   ├── package.json
│   ├── vite.config.js
│   ├── Dockerfile
│   ├── nginx.conf
│   └── .env.example
├── deploy/
│   ├── docker-compose/
│   │   └── docker-compose.yml
│   ├── k8s/               # Future: Kubernetes manifests
│   ├── helm/              # Future: Helm charts
│   └── argocd/            # Future: ArgoCD configs
└── .github/
    └── workflows/         # Future: CI/CD pipelines
```

## 🗺️ Roadmap

This project will evolve through multiple milestones:

- ✅ **Milestone 0**: Project Definition (Current)
  - Full-stack application with Docker Compose
  - Clear separation of concerns
  - Environment-based configuration

- 🔜 **Milestone 1**: Kubernetes Deployment
  - K8s manifests
  - Service discovery
  - ConfigMaps and Secrets

- 🔜 **Milestone 2**: Helm Charts
  - Templated deployments
  - Value-based configuration
  - Release management

- 🔜 **Milestone 3**: GitOps with ArgoCD
  - Automated deployments
  - Git as source of truth
  - Sync policies

- 🔜 **Milestone 4**: Observability
  - Logging (ELK/Loki)
  - Metrics (Prometheus)
  - Tracing (Jaeger)
  - Dashboards (Grafana)

## 🤝 Contributing

This is a learning project for the SRE Bootcamp. Feel free to fork and experiment!

## 📝 License

MIT License - feel free to use this project for learning purposes.

---

**SRE Bootcamp - Full Stack Edition** 🚀
