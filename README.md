# Gicanda AI Voice Assistant

This is a web application for the Gicanda AI Voice Assistant, designed for the people of Rwanda.

## Running the Application Locally

To run this application on your local computer, you'll need to have [Node.js](https://nodejs.org/) (version 18 or higher) and npm installed.

### 1. Install Dependencies

First, open your terminal, navigate to the project's root directory, and install the necessary dependencies by running:

```bash
npm install
```

### 2. Set Up Your API Key

The application requires a Gemini API key to function.

1.  Create a new file named `.env.local` in the root of the project.
2.  Open the `.env.local` file and add the following line, replacing `"YOUR_API_KEY_HERE"` with your actual Gemini API key:

```
VITE_GEMINI_API_KEY="YOUR_API_KEY_HERE"
```

The `.env.local` file is ignored by version control, so your API key will remain private.

### 3. Start the Development Server

Once the dependencies are installed and your API key is configured, you can start the local development server:

```bash
npm run dev
```

This will start the application, and you can access it in your web browser, usually at `http://localhost:5173`. The terminal will display the exact address.

## Available Scripts

-   `npm run dev`: Starts the development server.
-   `npm run build`: Builds the application for production.
-   `npm run preview`: Serves the production build locally to preview it.
