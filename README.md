# Attendance System

A full-stack attendance management system with RESTful API, Dockerized services, and Postman collection for easy API testing.

## Features
- Employee, Shift, Attendance, and User management
- Secure authentication and role-based access
- RESTful API endpoints (see Postman collection)
- Dockerized client, server, and MongoDB database

## Setup Instructions

### 1. Clone the Repository
```bash
git clone git@github.com:Sajid590/attendance-system.git
cd attendance-system
```

### 2. Environment Configuration
- No manual environment setup required. All services are configured via Docker.
- Ensure Docker and Docker Compose are installed on your system.

### 3. Start the Project
```bash
docker-compose up --build
```
- This will build and start the client (frontend), server (backend), and MongoDB database.
- The client will be available at `http://localhost:5173` (default Vite port).
- The server API will be available at `http://localhost:4000`.

### 4. API Testing
- Use the included Postman collection: `Attendance System.postman_collection.json`
- Import the collection into Postman.
- Update environment variables (e.g., `baseURL`, `token`) as needed.
- Test all API endpoints directly from Postman.

### 5. Development
- Client code: `client/`
- Server code: `server/`
- MongoDB data: `data/mongo/`

### 6. Useful Commands
- Stop all services:
  ```bash
  docker-compose down
  ```
- Rebuild services:
  ```bash
  docker-compose up --build
  ```

### 7. Seed Default Users
- To create default admin and employee users, run the provided seed scripts:
  ```bash
  # Seed admin user
  node server/src/seeders/admin-seeder.js

  # Seed employee users
  node server/src/seeders/employee-seeder.js
  ```
- These scripts will create an admin user (`admin@example.com` / password: `password`) and two employee users (`employee@example.com`, `employee2@example.com` / password: `password`).
- Employee documents are also created and linked to their respective user accounts.

## Notes
- Default admin and employee credentials are set via the seeders (`admin-seeder.js`, `employee-seeder.js`).
- For production, update secrets and environment variables accordingly.

## API Documentation
- See the Postman collection for all available endpoints and example requests.

## License
MIT
