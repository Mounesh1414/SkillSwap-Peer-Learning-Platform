# SkillSwap

A full-stack peer-to-peer skill exchange platform prototype with a React frontend and Express backend.

## Quick start

1. Install frontend dependencies:
   ```bash
   cd client
   npm install
   ```
2. Install backend dependencies:
   ```bash
   cd ../server
   npm install
   ```
3. Start the backend:
   ```bash
   npm run dev
   ```
4. In another terminal, start the frontend:
   ```bash
   cd ../client
   npm run dev -- --host 0.0.0.0
   ```

The frontend runs on http://localhost:5173 and the API runs on http://localhost:5000.

## Features included

- User registration and login
- Skill profiles and matching recommendations
- Request workflow for teaching and learning
- Session overview and scheduling
- Notifications and chat-like messages
- Responsive dashboard pages
- REST API with mock in-memory data

## Notes

This is a working prototype using in-memory data for quick local setup, so it does not require MongoDB.
