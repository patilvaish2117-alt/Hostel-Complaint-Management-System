# Hostel Complaint Management System

A web-based application that allows hostel students to submit, manage, and track complaints online. Administrators can view complaints and update their status, making hostel complaint management easier and more organized.

Website link: hostel-complaint-management-system-dun.vercel.app

## Features

- Student registration and login
- Secure authentication using JWT
- Submit hostel complaints
- View personal complaints
- Edit and delete complaints
- Track complaint status:
  - Pending
  - In Progress
  - Resolved
- Admin and student roles
- MongoDB database integration
- REST API backend

## Tech Stack

**Frontend**
- React.js
- Vite
- CSS
- Axios

**Backend**
- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Token (JWT)
- Bcrypt.js

## Project Structure

```text
Hostel-Complaint-Management-System/
│
├── backend/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── server.js
│   └── package.json
│
├── frontend/
│   ├── src/
│   ├── public/
│   ├── index.html
│   └── package.json
│
├── .gitignore
└── README.md
```

## Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/patilvaish2117-alt/Hostel-Complaint-Management-System.git
cd Hostel-Complaint-Management-System
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
NODE_ENV=development
```

Start the backend:

```bash
npm start
```

### 3. Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the local URL displayed in the terminal.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register a student |
| POST | `/api/auth/login` | Login |
| POST | `/api/complaints` | Submit a complaint |
| GET | `/api/complaints` | Get complaints |
| PUT | `/api/complaints/:id` | Update a complaint |
| DELETE | `/api/complaints/:id` | Delete a complaint |

Complaint routes require JWT authentication.

## Deployment

The application is deployed using Vercel.

- **Frontend:** Add your deployed frontend URL here.
- **Backend:** Add your deployed backend URL here.

The backend requires a valid MongoDB connection string and JWT secret configured as environment variables.

## Security

- Passwords are hashed using bcrypt.
- JWT is used for authentication.
- Environment variables are used for sensitive configuration.
- `.env` files are excluded from Git.

## Author

**Vaishnavi Patil**

