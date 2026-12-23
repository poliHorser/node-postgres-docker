\# Node.js + PostgreSQL Docker Project



\## Description



This project demonstrates how to run a Node.js application

together with a PostgreSQL database using Docker Compose.



\## Technologies



\- Node.js

\- Express.js

\- PostgreSQL 15

\- Docker

\- Docker Compose

\- pg



\## Project Structure



\- index.js - Node.js application

\- Dockerfile - Docker image configuration

\- docker-compose.yml - application and database services

\- package.json - project dependencies

\- .dockerignore - files excluded from Docker build



\## Requirements



\- Docker Desktop

\- Docker Compose



\## How to Run



Start the application:



docker compose up --build



\## Services



Application: http://localhost:3000



Database connection test: http://localhost:3000/db



PostgreSQL:

\- Host: db

\- Port: 5432

\- Database: mydb

\- User: postgres



\## Stop Containers



docker compose down



\## Logs



To view application and database logs:



docker compose logs

