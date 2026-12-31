# System Design Lab — Progress

## Learning Goal

Build system design knowledge from zero to a strong senior-engineer level through a 36-week roadmap, using a small photo-sharing application for practical exercises.

## Study Schedule

- **Daily:** Monday–Friday, 1 hour per day
- **Recall:** 5 minutes
- **Theory:** 15 minutes
- **Video:** 15 minutes
- **Hands-on:** 20 minutes
- **Wrap-up:** 5 minutes
- **Weekends:** Rest
- **Every Friday:** Design exercise
- **Every 6 weeks:** Mock design review

## Application Status

**Status: Application setup complete.**

The photo-sharing application has been built and its main functionality has been tested.

### Technology Stack

- Frontend: React 19 + Vite
- Backend: Node.js 22 + Express 5
- Database: MongoDB 8
- Containerisation: Docker
- Process management inside the container: Supervisor

### Application Features Tested

- User signup and login
- Photo upload with caption
- Photo feed, newest first
- Likes
- Comments

### Docker Setup

The application currently runs in **one Docker container**, as an intentional learning choice.

The container runs three separate processes:

1. MongoDB
2. Node.js / Express backend
3. React / Vite frontend

Ports:

| Service | Container port | Host port |
|---|---:|---:|
| Frontend | 5173 | 5173 |
| Backend | 5000 | 5000 |
| MongoDB | 27017 | 27018 |

Additional setup:

- Supervisor starts and manages the three processes.
- Backend uses Node.js watch mode for development reloads.
- Vite runs in development mode.
- Source folders are bind-mounted for code changes.
- MongoDB data is persisted in `docker/mongodb-data/`.
- Uploaded photos are persisted in `backend/uploads/`.
- Environment variables are loaded from `backend/.env`.
- The `.env` file and persistent data directories are excluded from Git/Docker build context as appropriate.
- The container runs in attached mode so service logs are visible in the terminal.
- `Ctrl+C` stops the attached container.

Useful Makefile commands:

- `make build` — build the Docker image.
- `make run` — run the container in attached mode.
- `make stop` — stop the container.
- `make logs` — view container logs.

### Architecture Decision and Learning Note

**Decision:** Keep the frontend, backend and database in one container for now.

**Why:** The immediate goal is to learn system design by starting with a working, simple system and improving it step by step.

**Trade-offs to investigate during the roadmap:**

- All three processes share the same container resources.
- A container-level failure can affect all three processes.
- The services cannot be scaled or deployed independently.
- The setup couples their lifecycle and deployment.

Do not change this architecture prematurely. Use it as the starting point for future lessons about scaling, reliability, deployment and service boundaries.

## Git Status

- Docker setup commit: `1f560be Add single-container Docker setup`
- Updated Day 1 learning progress: Pushed to GitHub, as confirmed by the user.

## Roadmap Progress

| Phase | Status |
|---|---|
| Build and test the photo-sharing application | Complete |
| Configure the single-container Docker environment | Complete |
| Week 1 — First architecture | In progress |
| Weeks 2–36 | Not started |

### Week 1 Lessons

| Day | Topic | Status |
|---|---|---|
| Day 1 | Single Server Setup / Client–Server Architecture | Complete |
| Day 2 | Databases | Not started |
| Day 3 | Vertical and Horizontal Scaling | Not started |
| Day 4 | Load Balancing | Not started |
| Day 5 | Health Checks and Single Point of Failure | Not started |

### Day 1 — Learning Notes

- Understood the client-server request-response cycle.
- Traced `GET /api/photos` from Express application to photo router, controller and MongoDB.
- Understood how `Photo.find()` retrieves photo records.
- Learned the difference between routes, controllers and middleware.
- Added request logging middleware in `backend/src/app.js`.
- Verified request logging using `curl` and Docker logs.
- Understood why the backend sits between the frontend and database.
- Learned the limitations of running all services in one container.
- Understood Single Point of Failure (SPOF).
- Understood that MongoDB retrieves database records while Node.js processes the result and sends the HTTP response.
- Practised explaining client-server architecture using a notes application as a new example.

## Current Learning Position

**Next lesson:** Week 1, Day 2 — Databases.

Day 1 completed: Single Server Setup / Client–Server Architecture.

The next lesson will introduce:

- Why applications need databases.
- How databases store and retrieve information.
- How Node.js communicates with MongoDB.
- The role of databases in an application.
- Practical database concepts using the photo-sharing application.

Continue with two recall questions from Day 1 and follow the one-hour daily learning structure.

## Learning Rules

- Teach the concept first, independent of any programming language or framework.
- Use simple English and define each new term the first time it appears.
- Explain the problem, how it works, trade-offs, production failures, detection/fixes and real-world use.
- Include a diagram for each main concept.
- Give one practical task at a time, with clear verification steps.
- Wait for my result or explanation before moving to the next step.
- Do not overwhelm me or introduce advanced optimisations before the roadmap reaches them.
- Use the photo-sharing application where relevant; otherwise use a small lab or paper-design exercise.
- For videos, search first and provide the exact link, total duration and published chapter timestamps. Never guess timestamps.
- On Mondays, check official documentation for relevant tool updates, version changes and deprecations.
- At the end of each lesson, provide a commit message and the exact progress update to add here.
- Check this file before each lesson and continue from the next unfinished day.