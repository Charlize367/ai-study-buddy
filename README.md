# AI Study Buddy

An AI-powered mobile study assistant designed to help students learn, review, and test their understanding through interactive AI conversations and automatically generated quizzes.

## Overview

AI Study Buddy is a mobile application that integrates Google's Gemini AI to provide students with an interactive learning experience. Students can ask questions, receive AI-generated explanations, and generate quizzes to assess their understanding of different topics.

The application uses a React Native mobile frontend and a Node.js backend to securely communicate with the Gemini API.

## Features

- **AI Chat Assistant** – Allows students to ask questions and receive AI-generated responses.
- **AI Quiz Generation** – Generates quizzes based on the student's provided topics or learning material.
- **Interactive Learning** – Provides a convenient mobile interface for studying and reviewing concepts.
- **Backend API Integration** – Connects the mobile application to a deployed backend that handles AI requests.

## Technologies Used

### Mobile Application
- React Native
- Expo
- Expo Router
- TypeScript

### Backend
- Node.js
- Express.js
- TypeScript
- Google Gemini API
- Axios

### Deployment and Tools
- Expo EAS Build
- Render
- GitHub

## Project Structure

```text
AI Study Buddy/
├── backend/
│   ├── src/
│   │   ├── controllers/
│   │   ├── routes/
│   │   ├── validation/
│   │   └── server.ts
│   ├── package.json
│   └── tsconfig.json
│
├── mobile/
│   ├── app/
│   ├── components/
│   ├── assets/
│   ├── app.json
│   └── package.json
│
└── README.md
```

## Installation and Setup

### Prerequisites

- Node.js and npm
- Expo CLI through `npx`
- A Google Gemini API key
- Expo Go for mobile development and testing

### 1. Clone the Repository

```bash
git clone https://github.com/Charlize367/ai-study-buddy.git
cd ai-study-buddy
```

### 2. Set Up the Backend

```bash
cd backend
npm install
```

Create a `.env` file inside the `backend` directory:

```env
GEMINI_API_KEY=YOUR_GEMINI_API_KEY
GEMINI_MODEL=gemini-3.8-flash
PORT=3000
```

Build and start the backend:

```bash
npm run build
npm start
```

For local development with automatic TypeScript execution:

```bash
npm run dev
```

### 3. Set Up the Mobile Application

Open another terminal:

```bash
cd mobile
npm install
```

Create a `.env` file inside the `mobile` directory:

```env
EXPO_PUBLIC_API_URL=http://YOUR_LOCAL_IP:3000/api/v1
```

Replace `YOUR_LOCAL_IP` with your computer's local network IP address when testing on a physical device.

Start the Expo development server:

```bash
npx expo start
```

## Deployment

The project uses the following deployment services:

- **Backend:** Hosted on Render.
- **Android Application:** Built using Expo Application Services (EAS Build).

The mobile application communicates with the deployed backend through its production API URL.

## Application Build

The Android application is distributed as an APK.

To create an Android APK using EAS Build:

```bash
cd mobile
npx eas-cli build -p android --profile preview
```

The generated APK can be downloaded from the Expo build dashboard.

## Project Links

- **GitHub Repository:** https://github.com/Charlize367/ai-study-buddy
- **Backend Deployment:** https://ai-study-buddy-qxb5.onrender.com
- **Android Build:** https://expo.dev/accounts/charlize367/projects/ai-study-buddy/builds/7219a1b3-24ff-495b-bb70-6c0e9eb171a1

## Security Notes

- API keys and environment variables must not be committed to the repository.
- The Gemini API key is stored in the backend environment configuration.
- The mobile application communicates with the backend rather than accessing the Gemini API key directly.

## Developer

Developed as an academic mobile application project.
