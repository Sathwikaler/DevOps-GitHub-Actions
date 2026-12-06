# DevOps Assignment 1 – Question 1
## GitHub Actions CI/CD Pipeline

This project demonstrates a GitHub Actions workflow that runs when code is pushed to `main` or a pull request targets `main`.

### Requirements
- Node.js (version 20 or compatible)
- Git
- A GitHub account

### Run locally in VS Code
Open this folder in VS Code, then open Terminal > New Terminal and run:

```bash
npm start
npm test
```

Expected test output: `TEST PASSED`

### Push to GitHub
Create an empty GitHub repository, then run these commands from this folder
(replace YOUR_USERNAME with your GitHub username):

```bash
git init
git add .
git commit -m "Initial DevOps project"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/DevOps-GitHub-Actions.git
git push -u origin main
```

Then open your GitHub repository and select the **Actions** tab to see the workflow.

### What the workflow does
1. Checks out the repository.
2. Sets up Node.js 20.
3. Installs dependencies.
4. Runs the application.
5. Executes the test.
6. Runs a deployment demonstration after tests pass on a push.

**Important:** The final deployment step is a demonstration only. It prints a message; it does not deploy to a real hosting provider. A real deployment requires a hosting target, deployment action/commands, and securely configured credentials.
