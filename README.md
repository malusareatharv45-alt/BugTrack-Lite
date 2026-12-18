\# BugTrack Lite



A lightweight, full-stack bug tracking application built using the MERN stack. BugTrack Lite helps users create, manage, search, and track software bugs through a simple dashboard.



\## Features



\- Dashboard with total, open, in-progress, and resolved bug statistics.

\- Create bugs with a title, description, priority, and status.

\- View bug records in a structured table.

\- Delete bugs with confirmation.

\- Search bugs by title, description, priority, or status.

\- MongoDB persistence.

\- Backend validation and error handling.

\- Responsive dashboard interface.



\## Tech Stack



\### Frontend

\- React

\- Vite

\- JavaScript

\- Axios

\- Lucide React

\- CSS



\### Backend

\- Node.js

\- Express.js

\- MongoDB

\- Mongoose



\### Development Tools

\- Git and GitHub

\- Postman

\- Code0 VS Code Extension



\## Project Structure



BugTrack-Lite/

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

└── README.md

```



\## Installation and Setup



\### Prerequisites



\- Node.js and npm

\- MongoDB Atlas account or a local MongoDB instance

\- Git



\### 1. Clone the Repository



git clone https://github.com/malusareatharv45-alt/BugTrack-Lite.git

cd BugTrack-Lite

```



\### 2. Backend Setup



cd backend

npm install

```



Create a `.env` file inside the backend folder:



PORT=5000

MONGODB\_URI=your\_mongodb\_connection\_string

```



Start the backend:



npm run dev

```



The API runs at `http://localhost:5000`.



\### 3. Frontend Setup



Open a second terminal:



cd frontend

npm install

npm run dev

```



Open the local URL displayed by Vite in your browser.



\### Frontend API Configuration



The frontend uses the following default API URL:



`http://localhost:5000/api`



To configure a different backend URL, create a `.env` file inside the frontend folder:



VITE\_API\_BASE\_URL=http://localhost:5000/api

```



Restart the Vite server after changing environment variables.



\## API Endpoints



| Method | Endpoint | Description |

|---|---|---|

| GET | `/api/bugs` | Retrieve all bugs |

| POST | `/api/bugs` | Create a bug |

| GET | `/api/bugs/:id` | Retrieve a bug by ID |

| PUT | `/api/bugs/:id` | Update a bug |

| DELETE | `/api/bugs/:id` | Delete a bug |



\## Bug Data Fields



\- `title` — required, maximum 100 characters.

\- `description` — required.

\- `priority` — Low, Medium, or High.

\- `status` — Open, In Progress, or Resolved.



\## Testing and Verification



The following checks were performed during development:



\- Tested create, read, update, and delete API operations using Postman.

\- Verified MongoDB persistence.

\- Tested not-found responses for deleted or unavailable bugs.

\- Tested dashboard bug creation and deletion.

\- Verified dashboard statistics update with bug records.

\- Tested search and empty-result behavior.

\- Checked responsive layout.

\- Ran ESLint successfully.

\- Ran the Vite production build successfully.



\## AI-Assisted Development — Code0



Code0, a VS Code AI coding assistant, was used during development to support implementation and debugging.



Development activities included:



1\. Dashboard implementation: Used Code0 to help build the API-backed dashboard and reusable React components. Independently checked the component structure and application behavior.

2\. API integration: Reviewed the frontend service integration with the Express API and verified the response structure against backend responses.

3\. Lint debugging: Used Code0 to investigate and fix a React Hooks lint issue in the dashboard. Reran ESLint to verify the fix.

4\. Styling integration: Used Code0 to identify and fix the missing stylesheet import. Verified the dashboard appearance in the browser.

5\. Build verification: Used Code0 during the development workflow and independently ran the production build and manual application checks.



AI assistance was used as a development aid. The resulting application behavior and build output were independently checked.



\## Future Improvements



\- Edit bug functionality in the dashboard.

\- Advanced filtering and sorting.

\- User authentication and role-based access.

\- Bug assignment and activity history.

\- Automated frontend and backend tests.



\## Author

Atharv Malusare

GitHub: https://github.com/malusareatharv45-alt

## Screenshots

### Dashboard
![BugTrack Lite Dashboard](screenshots/dashboard.png)

### Create Bug
![Create Bug Modal](screenshots/create-bug.png)