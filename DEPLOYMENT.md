# Deployment Guide: Connecting Firebase to GitHub

This guide provides step-by-step instructions for connecting your Firebase project to a GitHub repository to set up continuous integration and deployment (CI/CD). When configured, every push to your main branch will automatically build and deploy your application to Firebase Hosting.

## 1. Prerequisites

*   A Firebase project has been created.
*   Your project code is pushed to a GitHub repository.
*   You have owner or editor permissions for the Firebase project and admin permissions for the GitHub repository.

---

## 2. Connect Firebase Hosting to GitHub

This process links your Firebase project to your GitHub repository and sets up the automatic deployment workflow.

1.  **Open Firebase Console**: Navigate to your project in the [Firebase Console](https://console.firebase.google.com/).

2.  **Go to Hosting**: In the left-hand menu under "Build", click on **Hosting**.

3.  **Get Started**: If you haven't used Hosting before, click "Get Started".

4.  **Connect to GitHub**: You will be prompted to connect to GitHub. Follow the on-screen instructions to authorize Firebase to access your GitHub account and repositories.

5.  **Select Repository**:
    *   Choose the GitHub repository that contains your project code.
    *   For the branch, select your main development branch (e.g., `main` or `master`).

6.  **Set Up Automatic Deploys**:
    *   Enable the option to "Deploy on every push". This configures a GitHub Action to run automatically.
    *   Firebase will automatically detect that you are using a Next.js application. It will set the build command and public directory for you. You should not need to change these settings.

7.  **Complete Setup**: Click "Finish". Firebase will now create a service account and add the necessary secrets to your GitHub repository to allow GitHub Actions to deploy on your behalf.

---

## 3. CI/CD with GitHub Actions

When you connected your repository, Firebase automatically created a workflow file in your GitHub repo at `.github/workflows/firebase-hosting-pull-request.yml` or a similar name. This file defines the CI/CD pipeline.

### Handling API Keys (Environment Variables)

Your AI features require a `GEMINI_API_KEY`. **Never commit this key directly to your code.** Here’s how to handle it securely:

1.  **Go to GitHub Repository Settings**:
    *   In your GitHub repo, click on "Settings".
    *   In the left sidebar, under "Security", click on **Secrets and variables** > **Actions**.

2.  **Add the API Key as a Secret**:
    *   Click the **New repository secret** button.
    *   For the **Name**, enter `GEMINI_API_KEY`.
    *   For the **Value**, paste your Gemini API key.
    *   Click **Add secret**.

3.  **Update the GitHub Action Workflow**:
    *   The automatically generated workflow file needs to be told to use this secret.
    *   Open the `.github/workflows/firebase-hosting-pull-request.yml` file in your VS Code editor.
    *   Locate the build and deploy step (it will look something like `- name: Build and Deploy`).
    *   Add an `env` block to pass the secret to your Next.js build process.

    ```yaml
    # Example snippet from the workflow file
    - name: Build and Deploy
      uses: FirebaseExtended/action-hosting-deploy@v0
      with:
        repoToken: '${{ secrets.GITHUB_TOKEN }}'
        firebaseServiceAccount: '${{ secrets.FIREBASE_SERVICE_ACCOUNT_YOUR_PROJECT_ID }}'
        channelId: live
        projectId: your-project-id
      env:
        GEMINI_API_KEY: ${{ secrets.GEMINI_API_KEY }} # <-- ADD THIS LINE
    ```

    Commit and push this change to your repository. Now, during the build process on GitHub Actions, the `GEMINI_API_KEY` will be available as an environment variable.

---

## 4. Verifying Deployments

1.  **Trigger a Deployment**: Push a commit to the `main` branch of your repository.

2.  **Check GitHub Actions**:
    *   In your GitHub repository, click on the "Actions" tab.
    *   You will see a new workflow run initiated by your push.
    *   Click on the workflow to view the logs in real-time. You can see the `npm install`, `npm run build`, and deployment steps.

3.  **Check Firebase Console**:
    *   After the workflow succeeds, go to the Firebase Hosting dashboard in your console.
    *   You will see the new deployment in the history. The commit hash and message will be displayed.
    *   Your site is now live on the default Firebase domain (e.g., `your-project-id.web.app`).

---

## 5. Troubleshooting Common Issues

*   **Error: "Repository not showing up"**
    *   **Cause**: The Firebase app might not have permission to access the repository.
    *   **Fix**: Go to your GitHub account settings > Applications > Firebase. Grant it access to the specific repository or all repositories. You may need to disconnect and reconnect from the Firebase console.

*   **Error: "GitHub Action fails on build step"**
    *   **Cause 1**: Missing dependencies. `npm install` might have failed.
    *   **Fix**: Check the logs in the GitHub Action run. Ensure all dependencies in `package.json` are correct.
    *   **Cause 2**: Missing `GEMINI_API_KEY`. The build might fail if the environment variable is not available.
    *   **Fix**: Ensure you have correctly added the `GEMINI_API_KEY` to your GitHub repository secrets and updated the workflow file to use it.

*   **Error: "Permission / Authentication errors during deployment"**
    *   **Cause**: The `FIREBASE_SERVICE_ACCOUNT` secret in GitHub is incorrect or has expired.
    *   **Fix**: In the Firebase console, go to Hosting settings and try re-authenticating with GitHub. This usually regenerates the necessary credentials.

*   **Error: "Hosting not updating after a successful deployment"**
    *   **Cause**: Caching. Your browser or a CDN might be serving an old version of the site.
    *   **Fix**: Perform a hard refresh (Ctrl+Shift+R or Cmd+Shift+R). Wait a few minutes for the CDN to update. Check the latest deployment in the Firebase Hosting dashboard to confirm the content was updated.
