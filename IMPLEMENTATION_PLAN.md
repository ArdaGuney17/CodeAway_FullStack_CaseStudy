# Codeway Fullstack Case Study Implementation Plan

This document outlines a structured, 5-day roadmap to build the configuration management panel and REST API. The focus is on a clean, enterprise-grade modular architecture that emphasizes the "Separation of Concerns" and DRY principles, ensuring performance, maintainability, and scalability.

---

## 🛠 Technology Stack & Architecture

### Frontend (Panel)
*   **Framework:** Vue 3 (Composition API) + Vite.
*   **State Management:** Pinia.
*   **Styling:** TailwindCSS.
*   **Auth:** Firebase Authentication SDK.

### Backend (REST API)
*   **Runtime:** Node.js + Express.js.
*   **Database:** Firebase Firestore (Admin SDK).
*   **Architecture:** Layered Architecture (Controller-Service-Repository).
*   **AI Integration:** OpenAI API.

---

## 📅 5-Day Roadmap

### Day 1: Project Initialization & Infrastructure [COMPLETED]
*   Initialize Vue 3 + Vite in `frontend/`.
*   Initialize Node + Express in `backend/`.
*   Setup Firebase Project (Firestore + Auth).
*   Scaffold modular backend directory structure.

### Day 2: Authentication & Core UI Base [COMPLETED]
*   **Frontend:** Build the Sign-In page matching the screenshot.
*   **Frontend:** Integrate Firebase Auth (Email/Password).
*   **Backend:** Create an Auth Middleware that validates Firebase ID Tokens.
*   **Frontend:** Setup the main Dashboard UI layout (Sidebar, Header).

### Day 3: Configuration Management & Concurrency [COMPLETED]
*   **Database Schema:** Design Firestore documents to hold base configurations and country-specific overrides.
*   **Backend:** Create REST endpoints to GET and UPDATE base parameters. Implement the **Concurrency Control** logic.
*   **Frontend:** Build the dynamic input list. Add logic to handle different parameter formats (String, Number, JSON).
*   **Frontend:** Connect the UI to the backend, sending the Firebase ID token in the `Authorization` header.

### Day 4: Country Audiences & AI-Assisted Flow [COMPLETED]
*   **Backend:** Integrate the OpenAI API to generate suggested values for different country audiences.
*   **Frontend:** Build UI to view and edit country-specific overrides.
*   **Frontend:** Add "AI Suggestion" button for reviewing and applying suggestions.
*   **Backend (Serving API):** Public endpoint that serves configuration based on the `country` parameter.

### Day 5: Refactoring, Documentation & Deployment
*   **Refactor:** Ensure DRY principles, strict error handling, and secure endpoints.
*   **Testing:** End-to-end testing of the concurrency logic, AI flow, and serving API.
*   **Documentation:** Write comprehensive `README.md` with deployment instructions.
*   **Deployment:** Deploy Frontend (Vercel) and Backend (Render).

---

## 📂 Backend Architecture (Modular Component Factory)
```text
backend/
├── src/
│   ├── api/
│   │   ├── controllers/    # Handles requests/responses
│   │   ├── middlewares/    # Auth, Validation, Errors
│   │   └── routes/         # Express endpoint definitions
│   ├── config/             # Firebase & DB Initialization
│   ├── services/           # Business Logic (ConfigService, AiService)
│   └── utils/              # Shared helper functions
```
