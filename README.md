# Team Task Manager

A full-stack web application built with React, Node.js, Express, and MongoDB.

## Features
- **Authentication**: JWT-based login and signup.
- **Role-Based Access**: `ADMIN` and `MEMBER` roles.
- **Projects**: Admins can create projects and add members.
- **Tasks**: Admins can create and assign tasks. Members can view and update task status (TODO, IN_PROGRESS, DONE).
- **Dashboard**: Real-time overview of tasks.

## Deployment to Railway

This project is configured as a monorepo that builds the frontend and serves it from the backend. This makes deploying to Railway extremely easy.

1. **Push to GitHub**:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin <your-repo-url>
   git push -u origin main
   ```

2. **Deploy on Railway**:
   - Go to [Railway](https://railway.app/) and create a new project.
   - Choose **Deploy from GitHub repo** and select this repository.
   - Add a **MongoDB Add-on** to your Railway project by right-clicking the canvas -> Add Database -> MongoDB.
   - Add the following environment variables to your web service in Railway:
     - `MONGO_URI`: (Use the connection URL provided by the Railway MongoDB add-on)
     - `JWT_SECRET`: (Set a random secure string)
     - `PORT`: `5000` (Optional, Railway sets this automatically but it's good to define)
   - Railway will automatically detect the Node.js environment, run `npm install`, then `npm run build`, and finally `npm start`.

## Local Development

1. Open a terminal in the root folder.
2. Run `npm install` to install dependencies for both backend and frontend.
3. Add a `.env` file in the `backend` folder with your local `MONGO_URI`.
4. Run `npm run dev` to start both the Vite React server and the Express backend simultaneously.
