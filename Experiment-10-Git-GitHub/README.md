# Student REST API (Experiment 10: Version Control and GitHub Submission)

## Aim & Overview
A modular Node.js, Express.js, and MongoDB REST API structured for clean Git version control and GitHub submission, demonstrating separation of models and routes, proper `.gitignore` secret exclusion, and complete project documentation.

## Features
- Modular MVC-style project layout (`models/` and `routes/`)
- Full CRUD operations on student records persisted in MongoDB
- Schema validation and duplicate roll number checks via Mongoose
- Environment-based configuration using `dotenv` without exposing secrets

## Technology Stack
- **Runtime:** Node.js (LTS)
- **Framework:** Express.js
- **Database / ODM:** MongoDB & Mongoose
- **Configuration:** dotenv
- **Version Control:** Git & GitHub

## Prerequisites
- Node.js (LTS) and npm installed
- MongoDB running locally (or a MongoDB Atlas connection URI)
- Git configured with a GitHub account
- Postman (or any HTTP client) for testing endpoints

## Installation
1. Clone the repository and navigate to the project folder:
   ```bash
   cd Experiment-10-Git-GitHub