# CI/CD Pipeline Documentation

## Overview

The College Productivity Manager uses GitHub Actions and Vercel to automate testing and deployment. This helps make sure changes are tested before they are merged into the main branch and automatically deployed after merging.

## 1. GitHub Actions

The project uses a GitHub Actions workflow located at:

`.github/workflows/ci.yml`

The workflow runs automatically when:
- A pull request is opened or updated targeting the `main` branch.
- Changes are pushed directly to the `main` branch.

### Frontend Testing

The frontend job:
1. Checks out the repository.
2. Sets up Node.js 24.
3. Installs dependencies using `npm ci`.
4. Runs the Vitest test suite.
5. Builds the frontend using Vite.

### Backend Testing

The backend job:
1. Checks out the repository.
2. Sets up Node.js 24.
3. Installs dependencies using `npm ci`.
4. Runs the Jest test suite.

If a test or build fails, GitHub Actions reports a failed job so the problem can be fixed before merging.

## 2. Automated Deployment with Vercel

Vercel is connected to the project's GitHub repository and automatically deploys changes merged into the `main` branch.

The project uses two Vercel deployments:

- **Frontend:** Uses the `client` directory and builds the React application with Vite.
- **Backend:** Uses the `server` directory and hosts the Express API.

Both projects are configured to deploy from the main branch.

Successful deployments display a Ready status in the Vercel dashboard.

## 3. How CI/CD Improves Development

The CI/CD pipeline improves the development process in several ways:

- **Automated testing:** Tests run automatically instead of requiring developers to remember to run them manually.
- **Early error detection:** Problems can be identified before changes are merged into the main branch.
- **Consistent builds:** The frontend production build is checked automatically.
- **Faster deployment:** Vercel deploys changes without requiring a manual deployment process.
- **Improved reliability:** Automated checks help reduce the chance of introducing errors into the application.

## 4. Verification

The CI/CD pipeline was tested through a GitHub pull request.

The verification results included:

- Frontend tests passed.
- Backend tests passed.
- Frontend production build completed successfully.
- Frontend Vercel deployment displayed Ready.
- Backend Vercel deployment displayed Ready.

These results confirm that automated testing and deployment are functioning.