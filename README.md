# Project 4 — Frontend & Backend Integration

**Intern:** Taimoor Amin
**Batch:** 2026
**Organization:** DecodeLabs

## Overview
This is a complete full stack web application where a live HTML frontend communicates with an Express.js backend connected to MongoDB Atlas. This is the final integration milestone of the DecodeLabs Full Stack Industrial Training Program (Batch 2026).

## What I Built
A fully working web application where users can be added, viewed, and deleted through a clean browser interface — with all data permanently stored in a cloud database.

## Technologies Used
- **HTML5** — Frontend structure
- **CSS3** — Styling and responsive design
- **JavaScript (Fetch API)** — Async requests to backend
- **Node.js** — Server runtime
- **Express.js** — Backend API framework
- **MongoDB Atlas** — Cloud database
- **Mongoose** — Database schema and queries
- **dotenv** — Environment variable management

## Project Structure
```
project4/
├── server.js          # Backend API server
├── package.json       # Project dependencies
├── package-lock.json
├── .gitignore
├── .env               # Secret config (not on GitHub)
└── public/
    └── index.html     # Frontend UI
```

## Features
- **Add User** — Fill form and submit to create user in database
- **View All Users** — All users loaded dynamically from MongoDB
- **Delete User** — Remove any user with one click
- **Error Handling** — Shows success and error messages to user
- **Input Validation** — Both frontend and backend validation
- **Async Requests** — Page never freezes (uses async/await)

## How It Works
```
User fills form
      ↓
JavaScript sends POST request to /users
      ↓
Express server receives and validates data
      ↓
Mongoose saves to MongoDB Atlas
      ↓
Response sent back to frontend
      ↓
UI updates automatically
```

## Environment Variables
Create a `.env` file:
```
MONGO_URI=your_mongodb_connection_string_here
PORT=3000
```

## How to Run
```bash
# Step 1 - Install dependencies
npm install

# Step 2 - Add your MongoDB URI to .env file

# Step 3 - Start server
node server.js

# Step 4 - Open browser
http://localhost:3000
```

## Key Learnings
- How frontend and backend communicate over HTTP
- How to use JavaScript Fetch API for async requests
- How to handle API responses and errors on the frontend
- How to display dynamic data from a database on a webpage
- Complete full stack data flow:
  Browser → Express API → MongoDB → Back to Browser
