# System Design Lab – Progress

## Project
Photo-sharing application for learning system design.

## Environment
- OS: Ubuntu
- Node.js: v22.23.4
- npm: 10.9.9
- Database: MongoDB
- Backend: Node.js + Express
- Frontend: React + Vite
- Containerization: Docker (not installed yet)

## Application build progress

| Component | Status |
|---|---|
| GitHub repository | Complete |
| Project folder structure | Complete |
| Backend package setup | Complete |
| MongoDB connection | Complete |
| Express health endpoint | Complete |
| Frontend setup with Vite | Complete |
| User registration | Complete |
| User login | Complete |
| Password hashing with bcrypt | Complete |
| JWT token generation | Complete |
| JWT authentication middleware | Complete |
| Authentication API manual testing | Complete |
| Photo MongoDB model | Complete |
| Photo upload with Multer | Complete |
| Local disk image storage | Complete |
| Image type and size validation | Complete |
| Protected photo upload endpoint | Complete |
| Uploaded image serving | Complete |
| Photo upload manual testing | Complete |
| Photo feed | Complete |
| Newest-first photo ordering | Complete |
| Photo feed manual testing | Complete |
| Like MongoDB model | Complete |
| Like photo endpoint | Complete |
| Unlike photo endpoint | Complete |
| Like count endpoint | Complete |
| Duplicate like prevention | Complete |
| Likes API manual testing | Complete |
| Comments | Not started |
| Frontend authentication and photo UI | Not started |
| Automated API tests and seed data | Not started |
| Docker setup | Not started |
| README documentation | Not started |

## Learning progress

- Roadmap: 36 weeks
- Completed lessons: None
- Current week: Not started
- Next lesson: Week 1, Day 1 – Single server setup

## Notes
- Images are initially stored on the server's local disk.
- MongoDB stores image paths and photo metadata, not image files.
- Current upload formats: JPEG, PNG and WebP.
- Maximum image upload size: 5 MB.
- Image content validation beyond MIME type is still pending.
- Advanced scaling features will be introduced during later lessons.
- All development is done manually on Ubuntu.