# Campus Collab - Local Development Guide

This guide provides step-by-step instructions to set up and run the Campus Collab project locally on your machine using VS Code.

## 1. System & Tool Setup

Before you begin, ensure you have the following installed:

*   **Node.js**: `v20.x` or later. Genkit (our AI framework) requires a modern version of Node.js. You can check your version by running `node -v`.
*   **Firebase CLI**: This is required to run the Firebase Emulators. Install it globally by running:
    ```bash
    npm install -g firebase-tools
    ```

## 2. Project Setup

Follow these steps to get the project code and dependencies installed.

### Clone or Open the Project

1.  If you have the project as a ZIP file, unzip it.
2.  Open the project folder in Visual Studio Code.

### Install Dependencies

Open the integrated terminal in VS Code (`Ctrl+` or `` ` `` ``) and run the following command to install all the necessary packages from `package.json`:

```bash
npm install
```

This single command installs dependencies for the entire project, including the Next.js frontend and the Genkit AI flows. There is no separate `functions` folder to worry about.

### Configure Environment Variables (Crucial for AI Features)

The AI-powered features (Resume Roaster, Idea Analyzer) require an API key for the Gemini model.

1.  **Create a `.env.local` file** in the root of the project.
2.  **Get a Gemini API Key**:
    *   Go to [Google AI Studio](https://aistudio.google.com/app/apikey).
    *   Create a new API key.
3.  **Add the key to your `.env.local` file**:
    ```
    GEMINI_API_KEY="YOUR_API_KEY_HERE"
    ```
    Replace `"YOUR_API_KEY_HERE"` with the key you just generated. The `.gitignore` file is already configured to ignore this file, so your key will remain private.

## 3. Backend / Cloud Functions (Genkit)

Our backend AI logic is built with Genkit. These flows are served as API endpoints directly within our Next.js application, which simplifies local development.

### How to Run the AI Functions Locally

The AI flows are exposed through Next.js API routes located at `src/app/api/genkit/[slug]/route.ts`. When you run the frontend development server, these API routes become active automatically. **There is no separate backend server to start.**

However, Genkit provides a helpful development UI for testing and inspecting your AI flows. To use it:

1.  Open a **new terminal** in VS Code.
2.  Run the following command:
    ```bash
    npm run genkit:dev
    ```
3.  This will start the Genkit development UI, typically on `http://localhost:4000`. You can visit this URL in your browser to see all registered flows (`analyzeHackathonIdeaFlow`, `improveResumeWithAIFlow`) and test them directly with a JSON input.

**Note**: You do not need to run this for the application to work, but it is a very useful tool for debugging your AI prompts and logic.

## 4. Frontend (Next.js)

This is the main command you will use to run the application.

### Run the Frontend Locally

1.  Open a terminal in VS Code.
2.  Run the development server:
    ```bash
    npm run dev
    ```
3.  Your application will be running at `http://localhost:9002`.

### How Frontend Calls the Local Backend

The frontend components (`ResumeAnalyzerForm`, `IdeaAnalyzer`) are already configured to make API calls to relative paths like `/api/genkit/analyzeHackathonIdea`.

When you run `npm run dev`, Next.js automatically routes these requests to your local API files (`src/app/api/genkit/[slug]/route.ts`), which then execute the Genkit AI flows. **You do not need to change any URLs or IP addresses.**

## 5. Testing the Features Locally

With the frontend running (`npm run dev`), you can now test the core AI features.

1.  **Navigate to the AI Tools**:
    *   Go to `http://localhost:9002/ai-tools`.
2.  **Test the Resume Roaster**:
    *   Click on "AI Resume Roaster".
    *   Either paste resume text into the textarea or upload a `.pdf` or `.docx` file.
    *   Click "Roast My Resume". You should see a loading state, followed by the structured AI analysis.
3.  **Test the Hackathon Idea Analyzer**:
    *   Go back to the AI Tools page and select "AI Idea Analyzer".
    *   Enter an idea description or upload a `.pptx` file.
    *   Click "Analyze Idea". You should see the analysis results appear on the right side.

## 6. Troubleshooting Common Errors

*   **Error: `Analysis Failed` / No Response from AI**:
    *   **Cause**: Most likely, the `GEMINI_API_KEY` is missing or invalid.
    *   **Fix**: Double-check that you have a `.env.local` file with the correct API key. Ensure there are no extra spaces or characters. Restart your `npm run dev` server after creating/editing the file.

*   **Error: CORS issues**:
    *   **Cause**: This shouldn't happen in the current setup, as the frontend and API are served from the same origin (`localhost:9002`).
    *   **Fix**: If you encounter this, ensure you are not trying to call the Genkit UI (`localhost:4000`) directly from the frontend code. All calls should go through the Next.js API routes (`/api/genkit/...`).

*   **Error: `module not found` or Build Errors**:
    *   **Cause**: Dependencies might be missing or corrupted.
    *   **Fix**: Delete the `node_modules` folder and the `package-lock.json` file, then run `npm install` again.

By following this guide, you should have a fully functional local development environment for the Campus Collab platform.
