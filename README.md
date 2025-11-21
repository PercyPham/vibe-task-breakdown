# Task Breakdown AI

A smart task management application that uses Google's Gemini AI to break down complex tasks into manageable, 15-minute actionable steps. Built with React, TypeScript, and a premium "Nebula" glassmorphism UI.

![Task Breakdown AI Screenshot](https://via.placeholder.com/800x450?text=Task+Breakdown+AI+Preview)

## Features

*   **AI-Powered Breakdown**: Automatically decomposes large tasks into smaller subtasks using Gemini 2.5 Flash.
*   **Context-Aware**: Tailors the breakdown based on your specific role and context (e.g., "Software Engineer", "Student").
*   **Local Privacy**: Your API key and tasks are stored locally in your browser using IndexedDB (Dexie.js).
*   **Premium UI**: Features a modern "Nebula" theme with glassmorphism effects, smooth animations, and a responsive grid layout.
*   **Progress Tracking**: Visual progress bars and status indicators for tasks and subtasks.

## Tech Stack

*   **Frontend**: React 19, TypeScript, Vite
*   **Styling**: Tailwind CSS v4, Lucide React (Icons)
*   **State/Data**: Dexie.js (IndexedDB wrapper), React Context API
*   **AI**: Google Generative AI SDK

## Getting Started

Follow these instructions to set up and run the project locally.

### Prerequisites

*   **Node.js**: Version 18 or higher.
*   **npm**: Usually comes with Node.js.
*   **Gemini API Key**: You'll need an API key from [Google AI Studio](https://aistudio.google.com/).

### Installation

1.  **Clone the repository** (or download the source code):
    ```bash
    git clone <repository-url>
    cd vibe-task-breakdown
    ```

2.  **Install dependencies**:
    ```bash
    npm install
    ```

### Running Locally

1.  **Start the development server**:
    ```bash
    npm run dev
    ```

2.  **Open your browser**:
    Navigate to `http://localhost:5173` (or the URL shown in your terminal).

3.  **Configure the App**:
    *   Enter your **Gemini API Key** when prompted.
    *   Set your **User Context** (e.g., "I am a Senior Frontend Developer").
    *   Start adding tasks!

### Building for Production

To create a production-ready build:

```bash
npm run build
```

The output will be in the `dist` directory.

## License

MIT
