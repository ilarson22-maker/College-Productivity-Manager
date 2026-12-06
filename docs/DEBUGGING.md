# Debugging Guide

## College Productivity Manager

This guide explains how to troubleshoot common problems when running and testing the College Productivity Manager.

## 1. Starting the Application

The application has a frontend and a backend. Both must be running in separate terminals.

**Start the backend:**

1. Open a terminal in VS Code.
2. Run:

```powershell
cd server
npm.cmd run dev
```

3. The backend should run at `http://localhost:3000`.

**Start the frontend:**

1. Open a second terminal.
2. Run:

```powershell
cd client
npm.cmd run dev
```

3. Open the local address provided by Vite, usually `http://localhost:5173`.

## 2. Common Problems

### Frontend Does Not Load Assignments

**Possible causes:**
- The backend is not running.
- The backend is using a different port.
- The database connection failed.

**Solutions:**
- Make sure the backend is running in its own terminal.
- Confirm that the backend is available at `http://localhost:3000`.
- Check the server terminal for database connection errors.

### Database Connection Errors

**Possible causes:**
- PostgreSQL is not running.
- Database credentials are incorrect.
- The database does not exist.

**Solutions:**
- Make sure PostgreSQL is running.
- Check the database settings in the server `.env` file.
- Confirm that the database name, username, password, host, and port are correct.

### npm Commands Do Not Work

**Possible cause:**
The command is being run from the wrong folder.

**Solution:**
Run frontend commands inside the `client` folder and backend commands inside the `server` folder. The project does not have a root-level `package.json`.

Use `npm.cmd` in PowerShell if the regular `npm` command is blocked by execution policies.

### Tests Fail

**Possible causes:**
- Dependencies have not been installed.
- The test file contains an error.
- A function's expected result does not match its actual result.

**Solutions:**

For frontend tests:

```powershell
cd client
npm.cmd install
npm.cmd test
```

For backend tests:

```powershell
cd server
npm.cmd install
npm.cmd test
```

Read the error message in the terminal to identify which test failed.

### Frontend Shows an Error Message

**Possible causes:**
- The backend request failed.
- The assignment could not be created, updated, or deleted.
- The server returned an error.

**Solutions:**
- Check that the backend is running.
- Check the browser console and backend terminal for error messages.
- Confirm that required assignment information, including the title and due date, has been entered.

## 3. Running Tests

The project uses automated tests to check important application features.

**Frontend tests:**

```powershell
cd client
npm.cmd test
```

**Backend tests:**

```powershell
cd server
npm.cmd test
```

The tests cover assignment service operations, application interactions, API routes, and error handling.

## 4. Important Development Notes

- Keep the frontend and backend running in separate terminals during development.
- Do not share or commit the server `.env` file because it contains database credentials.
- Check terminal error messages before changing application code.
- Run the automated tests after making changes to verify that existing functionality still works.