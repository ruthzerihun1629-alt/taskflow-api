
# TaskFlow API

A beginner-friendly API foundation built using raw Node.js HTTP.
This project is part of Week 01 of my backend development journey.

## Project Overview

TaskFlow is a simple Node.js server that demonstrates
how HTTP requests and responses work without using
Express or any external server framework.

## Technologies Used

- Node.js v20.20.2
- npm v10.8.2
- JavaScript (ES Modules)
- Node.js HTTP module
- Fetch API
- Postman
- Git and GitHub

## Project Structure

```text
taskflow-api/
├── src/
│   └── server.js
├── week1/
│   └── labs/
│       ├── fetch-todos.js
│       └── week1-network.md
├── .gitignore
├── package.json
├── package-lock.json
└── README.md
```

## Requirements

- Node.js 20 or later
- npm
- Postman (for API testing)

## Installation

Clone the repository:

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

Move into the project:

```bash
cd taskflow-api
```

Install dependencies and generate the lock file:

```bash
npm install
```

## Running the Server

Development mode:

```bash
npm run dev
```

Production-style start command:

```bash
npm start
```

The server runs at:

http://localhost:3000

## API Routes

| Method | Endpoint | Description | Status |
|---|---|---|---|
| GET | / | Welcome message | 200 |
| GET | /health | Server health check | 200 |
| GET | Any unsupported path | Not found message | 404 |

## Running the Fetch Lab

Run:

```bash
node week1/labs/fetch-todos.js
```

This script retrieves TODO data from JSONPlaceholder.

## Network Investigation

See:

`week1/labs/week1-network.md`

## Scope

This week focuses on understanding raw Node.js HTTP
server functionality.

Express, MongoDB, authentication, and CRUD operations
are intentionally excluded.

## Author

Ruth Zerihun
