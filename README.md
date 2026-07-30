# Flexspace

This repository contains both the Frontend (React Native/Expo) and the Backend (Node.js/TypeScript) for the Flexspace application.

## Prerequisites

Before you begin, ensure you have the following installed:
- [Node.js](https://nodejs.org/) (v18 or newer recommended)
- [npm](https://www.npmjs.com/) or [yarn](https://yarnpkg.com/) or [bun](https://bun.sh/)
- [Expo CLI](https://docs.expo.dev/get-started/installation/)

---

## Backend Setup & Execution

The backend is a bun.js API built with TypeScript, located in the `backend` directory.

1. **Navigate to the backend directory:**
   ```bash
   cd backend
   ```

2. **Install dependencies:**
   ```bash
   bun install
   ```
   *(Note: You can also use `yarn` or `bun`)*

3. **Environment Variables:**
   Create a `.env` file in the `backend` directory and configure your necessary environment variables (e.g., Database URL).

4. **Run the development server:**
   ```bash
   bun run dev
   ```
   The backend should now be running locally.

---

## Frontend Setup & Execution

The frontend is a React Native application built with Expo, located in the root directory of this repository.

1. **Navigate to the root directory:**
   ```bash
   cd . # Ensure you are in the root folder of the project
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```
   *(Since this project uses `bun`, you can also run `bun install`)*

3. **Environment Variables:**
   Create a `.env` file in the root directory if your Expo app requires specific environment variables (e.g., `EXPO_PUBLIC_API_URL`).

4. **Start the Expo server:**
   ```bash
   npx expo start
   ```
   or
   ```bash
   npm start
   ```
   This will start the Expo Metro bundler. From here, you can press `i` to open the app in an iOS simulator, `a` for an Android emulator, or scan the QR code using the Expo Go app on your physical device.

---

*Note: For Expo specific configurations, please refer to the exact versioned docs at [https://docs.expo.dev/versions/v54.0.0/](https://docs.expo.dev/versions/v54.0.0/).*
