# College Productivity Manager

## About the Project

The College Productivity Manager is a web application designed to help college students stay organized and manage their schoolwork. It allows students to keep track of assignments, courses, deadlines, and group projects in one place.

The main goal of the application is to make it easier for students to manage their responsibilities, stay aware of upcoming deadlines, and keep track of their progress throughout the semester.

## Technologies Used

- **Frontend:** React, JavaScript, CSS, and Vite
- **Backend:** Node.js and Express
- **Database:** PostgreSQL
- **Frontend Testing:** Vitest and React Testing Library
- **Backend Testing:** Jest and Supertest
- **Version Control:** Git and GitHub
- **CI/CD:** GitHub Actions
- **Deployment:** Vercel

## Main Features

- **Assignments:** Add, view, complete, and delete assignments.
- **Courses:** Add and manage college courses.
- **Dashboard:** View an overview of assignments and schoolwork.
- **Calendar and Deadlines:** Keep track of upcoming and overdue assignments.
- **Group Projects:** Create group projects and manage their tasks.
- **Assignment Priorities:** Organize assignments by priority.
- **Database:** Store assignment information in PostgreSQL so it remains available after refreshing the application.

## Architecture Overview

The application is divided into two main parts: the frontend and the backend.

The frontend is built with React and provides the interface that students use to interact with the application. The backend uses Node.js and Express to process requests, handle application logic, and communicate with the PostgreSQL database.

The backend follows the Model-View-Controller (MVC) design pattern, with an additional service layer to keep the application organized.

### Backend Organization

- **Models:** Handle database operations and manage stored information.
- **Views:** The user interface is handled by the React frontend rather than traditional backend view templates.
- **Controllers:** Receive requests and return appropriate responses.
- **Services:** Handle application logic between controllers and models.
- **Routes:** Connect API requests to the correct controller functions.
- **Configuration:** Stores database connection settings and other backend configuration.

### Frontend Organization

The frontend uses React components and application state to display information and respond to user actions. The assignment service handles communication between the frontend and the backend API.

More details about the architecture can be found in `docs/architecture.md`.

## Design Patterns and Architectural Decisions

Several design patterns and organizational approaches were used to make the application easier to maintain and expand.

### 1. Model-View-Controller (MVC)

MVC separates the application into different responsibilities.

- **Model:** Handles database operations.
- **View:** Displays information to the user through the React frontend.
- **Controller:** Processes incoming requests and sends responses.

I chose MVC because it keeps database operations, request handling, and the user interface from being placed in the same files. This makes the application easier to understand and update.

### 2. Service Layer Pattern

The service layer separates the application's main logic from the controllers and database models.

For example, the assignment service handles operations such as retrieving, creating, updating, and deleting assignments.

I chose this pattern because it keeps controllers smaller and makes application logic easier to test without needing to test the entire application at once.

### 3. Component-Based Architecture

The React frontend is organized around reusable components and application functionality.

I chose this approach because it makes the frontend easier to organize and maintain. Individual parts of the interface can be updated without needing to rewrite the entire application.

### 4. REST API Architecture

The frontend communicates with the backend through API endpoints that use HTTP methods.

For example:

- `GET` retrieves assignments.
- `POST` creates a new assignment.
- `PATCH` updates an assignment's completion status.
- `DELETE` removes an assignment.

I chose this approach because it provides a consistent way for the frontend and backend to communicate and makes it easier to add more features in the future.

### 5. Separation of Concerns

The project keeps different responsibilities in separate files and folders. Database configuration, routes, controllers, services, and frontend functionality are organized independently.

I chose this approach because it prevents individual files from becoming too large and makes it easier to locate and fix problems.

## Project Structure

```text
College-Productivity-Manager
├── .github
│   └── workflows
│       └── ci.yml
├── client
│   └── src
│       ├── App.jsx
│       ├── App.css
│       ├── index.css
│       ├── services
│       │   └── assignmentService.js
│       └── tests
├── docs
│   ├── architecture.md
│   ├── DEBUGGING.md
│   └── CICD.md
├── server
│   ├── src
│   │   ├── config
│   │   ├── controllers
│   │   ├── models
│   │   ├── routes
│   │   ├── services
│   │   └── index.js
│   └── tests
├── tests
├── .gitignore
└── README.md
```

## Requirements

Before running the application, make sure you have:

- Node.js and npm installed.
- PostgreSQL installed and running.
- A PostgreSQL database created for the application.
- The project downloaded or cloned from GitHub.

## Installation and Setup

### 1. Clone the Repository

Open a terminal and run:

```bash
git clone https://github.com/ilarson22-maker/College-Productivity-Manager.git
cd College-Productivity-Manager
```

### 2. Configure the Backend

Open a terminal in the project folder and enter:

```bash
cd server
```

Install the backend dependencies:

```bash
npm install
```

Create a PostgreSQL database named:

```text
college_productivity_manager
```

Create a `.env` file inside the `server` folder with the following settings:

```env
PORT=3000
DB_HOST=localhost
DB_PORT=5432
DB_NAME=college_productivity_manager
DB_USER=your_postgres_username
DB_PASSWORD=your_postgres_password
```

Replace the username and password with your own PostgreSQL login information.

The `.env` file contains private database information and should not be uploaded to GitHub.

### 3. Start the Backend

From the `server` folder, run:

```bash
npm run dev
```

The backend should run at:

```text
http://localhost:3000
```

### 4. Start the Frontend

Open a second terminal and return to the main project folder:

```bash
cd client
```

Install the frontend dependencies:

```bash
npm install
```

Start the frontend:

```bash
npm run dev
```

Open the local address provided by Vite, usually:

```text
http://localhost:5173
```

Keep both terminals running while using the application.

**Windows PowerShell note:** If PowerShell blocks the `npm` command, use `npm.cmd` instead. For example, run `npm.cmd install` or `npm.cmd run dev`.

## Database

The application uses PostgreSQL to store assignment information. The backend connects to the database using the settings in `server/.env`.

The assignments table stores:

- Assignment ID
- Assignment title
- Due date
- Completion status
- Creation date

The backend uses database models to handle assignment operations. This keeps database queries separate from the rest of the application.

Courses and group project information are currently managed through frontend application state rather than being stored in PostgreSQL.

## Testing

Testing is used to check that important parts of the application work correctly and to catch problems before they become larger issues.

The project uses Vitest and React Testing Library for frontend testing, and Jest and Supertest for backend testing.

### Frontend Tests

The frontend tests check application behavior and assignment service functionality.

They cover areas such as:

- Displaying application information.
- Handling assignments.
- Communicating with the backend service.
- Handling loading and error situations.

To run frontend tests:

```bash
cd client
npm test
```

The frontend currently has **15 passing tests**.

### Backend Tests

The backend tests cover assignment service functionality and API routes.

They include:

- Retrieving assignments.
- Creating assignments.
- Removing extra spaces from assignment titles.
- Rejecting empty assignment titles.
- Rejecting titles containing only spaces.
- Handling errors when retrieving assignments.
- Handling errors when creating assignments.
- Updating assignment completion status.
- Deleting assignments.
- Testing API responses and route behavior.

The service tests use mocked database functions, allowing the service logic to be tested without connecting to the actual PostgreSQL database. The route tests also use a mocked service.

To run backend tests:

```bash
cd server
npm test
```

The backend currently has **18 passing tests**.

### Production Build

To check that the frontend can be built for production:

```bash
cd client
npm run build
```

A successful build creates a `dist` folder containing the production files.

## Continuous Integration and Deployment

The project uses GitHub Actions to automatically check code when changes are pushed to the main branch or when a pull request targets the main branch.

The workflow is located at:

```text
.github/workflows/ci.yml
```

The workflow performs the following tasks:

- Installs frontend dependencies.
- Runs frontend tests.
- Builds the frontend.
- Installs backend dependencies.
- Runs backend tests.

Vercel is used to deploy the frontend and backend. The Vercel projects are connected to the GitHub repository and handle deployments through their GitHub integration.

This setup helps catch problems before changes are merged and makes it easier to keep the deployed application updated.

Additional information can be found in `docs/CICD.md`.

## GitHub and Version Control

Git and GitHub are used to manage project changes and track development.

I use separate feature branches when working on new functionality. Once a feature is complete, I push the branch to GitHub and create a pull request to merge the changes into the main branch.

This approach helps keep development organized, makes it easier to review changes, and provides a history of the project's development.

## Troubleshooting

### 1. The Frontend Does Not Connect to the Backend

**Possible solution:**

- Make sure the backend is running in its own terminal.
- Check that the backend is running on port `3000`.
- Make sure the frontend is using the correct API address.
- Check the browser console for connection errors.

### 2. The Database Connection Fails

**Possible solution:**

- Make sure PostgreSQL is running.
- Check that the database exists.
- Verify the username and password in `server/.env`.
- Check that the database port and name are correct.

### 3. The Application Does Not Start

**Possible solution:**

- Make sure you are in the correct folder.
- Run `npm install` inside the `client` or `server` folder.
- Check for error messages in the terminal.
- Make sure Node.js is installed.

The frontend and backend have separate package files, so commands should be run in their respective folders.

### 4. PowerShell Blocks npm Commands

**Possible solution:**

Use `npm.cmd` instead of `npm`.

For example:

```powershell
npm.cmd install
npm.cmd run dev
npm.cmd test
```

### 5. Frontend or Backend Tests Fail

**Possible solution:**

- Make sure dependencies are installed.
- Run the tests from the correct folder.
- Read the terminal output to identify the failing test.
- Check whether recent code changes affected the expected behavior.

For additional debugging information, see `docs/DEBUGGING.md`.

## Future Improvements

Some improvements I would like to make as the project continues include:

- Adding user accounts and login functionality.
- Connecting courses and group projects to the database.
- Improving the calendar and deadline features.
- Adding more information and functionality to courses.
- Expanding group project features.
- Adding notifications for upcoming deadlines.
- Improving application security and error handling.
- Adding more automated tests as new features are developed.
- Exploring Google Calendar integration and AI-powered planning tools.

## Author

Developed as a college software development project by Isaac Larson.