
# BugTrack Lite

A lightweight, full-stack bug tracking application built using the MERN stack. BugTrack Lite helps users create, manage, search, and track software bugs through a simple and responsive dashboard.

## Features

- Dashboard with total, open, in-progress, and resolved bug statistics.
- Create bugs with a title, description, priority, and status.
- View bug records in a structured table.
- Delete bugs with confirmation.
- Search bugs by title, description, priority, or status.
- MongoDB persistence.
- Backend validation and error handling.
- Responsive dashboard interface.

## Tech Stack

### Frontend
- React
- Vite
- JavaScript
- Axios
- Lucide React
- CSS

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose

### Development Tools
- Git and GitHub
- Postman
- Code0 VS Code Extension

## Project Architecture

BugTrack Lite follows a frontend-backend architecture.

- Frontend: React components manage the dashboard and user interactions.
- API Layer: Axios handles communication between the frontend and backend.
- Backend: Express routes and controllers process API requests and application logic.
- Database: MongoDB stores bug records using Mongoose models.

## Project Structure

```text
BugTrack-Lite/
│
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   └── bugController.js
│   ├── middleware/
│   ├── models/
│   │   └── Bug.js
│   ├── routes/
│   │   └── bugRoutes.js
│   ├── .env.example
│   ├── .gitignore
│   ├── package.json
│   └── server.js
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── index.css
│   └── package.json
│
├── screenshots/
│   ├── dashboard.png
│   └── create-bug.png
│
└── README.md
```

## Installation and Setup

### Prerequisites

- Node.js and npm
- MongoDB Atlas account or a local MongoDB instance
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/malusareatharv45-alt/BugTrack-Lite.git
cd BugTrack-Lite
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder using `.env.example` as a reference.

Configure the following environment variables:

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
```

Start the backend:

```bash
npm run dev
```

The API runs at:

`http://localhost:5000`

### 3. Frontend Setup

Open a second terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the local URL displayed by Vite in your browser.

### Frontend API Configuration

The frontend uses the following default API URL:

`http://localhost:5000/api`

To configure a different backend URL, create a `.env` file inside the frontend folder:

```env
VITE_API_BASE_URL=http://localhost:5000/api
```

Restart the Vite server after changing environment variables.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/bugs` | Retrieve all bugs |
| POST | `/api/bugs` | Create a bug |
| GET | `/api/bugs/:id` | Retrieve a bug by ID |
| PUT | `/api/bugs/:id` | Update a bug |
| DELETE | `/api/bugs/:id` | Delete a bug |

## Bug Data Fields

| Field | Description |
|---|---|
| title | Required, maximum 100 characters |
| description | Required |
| priority | Low, Medium, or High |
| status | Open, In Progress, or Resolved |

## Testing and Verification

The following checks were performed during development:

- Tested create, read, update, and delete API operations using Postman.
- Verified MongoDB persistence.
- Tested not-found responses for deleted or unavailable bugs.
- Tested dashboard bug creation and deletion.
- Verified dashboard statistics update with bug records.
- Tested search and empty-result behavior.
- Checked responsive layout.
- Ran ESLint successfully.
- Ran the Vite production build successfully.

## AI-Assisted Development — Code0

The Code0 VS Code Extension was used as an AI development assistant during the development of BugTrack Lite. It supported implementation, debugging, code improvements, and the development workflow.

### Development Activities

**1. Dashboard Implementation**

- Code0 helped implement the API-backed dashboard and reusable React components.
- Independent verification: Reviewed the component structure and tested the dashboard in the browser.
- Outcome: A functional dashboard displaying bug records and statistics.

**2. Frontend API Integration**

- Code0 assisted with the frontend service layer used to communicate with the Express backend.
- Independent verification: Checked API response structures and tested bug creation and retrieval.
- Outcome: Successful communication between the React frontend and backend APIs.

**3. React Hooks Lint Debugging**

- Code0 helped investigate and fix a React Hooks ESLint issue involving state updates inside `useEffect`.
- Independent verification: Reran `npm run lint` and checked that ESLint completed without errors.
- Outcome: The lint issue was resolved successfully.

**4. Stylesheet Integration**

- Code0 identified and fixed a missing `App.css` import in `App.jsx`.
- Independent verification: Reloaded the application in the browser and checked the dashboard styling.
- Outcome: The dashboard displayed its intended styling correctly.

**5. Development Workflow and Verification**

- Used the Code0 task workflow to organize the dashboard implementation and track the development task.
- Independent verification: Ran `npm run lint` and `npm run build`, and manually tested dashboard creation, search, deletion, and responsive layout.
- Outcome: Linting and production build passed, and the main dashboard workflows were verified.

Code0 was used as a development assistant rather than a replacement for understanding the implementation. Its suggestions and changes were checked through code review, application testing, and build verification.

## Screenshots

### Dashboard

![BugTrack Lite Dashboard](screenshots/dashboard.png)

### Create Bug

![Create Bug Modal](screenshots/create-bug.png)

## Future Improvements

- Edit bug functionality in the dashboard.
- Advanced filtering and sorting.
- User authentication and role-based access.
- Bug assignment and activity history.
- Automated frontend and backend tests.

## Author

Atharv Malusare

GitHub: https://github.com/malusareatharv45-alt
