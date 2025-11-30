# SQLStudio: Interactive SQL Learning Platform

SQLStudio is a modern, interactive web application designed to help students master SQL through practical assignments, a secure query execution environment, and intelligent, AI-powered hints.

![Home Page](assets/home.png)
![Ques Page](assets/ques.png)
![output Page](assets/output.png)
![hint Page](assets/hint.png)




This README provides setup and running instructions for both the frontend (React) and backend (Node/Express).

---

##  Tech Stack

| Layer        | Technology          | Purpose                                      |
|------------- |------------------- |---------------------------------------------|
| Frontend     | React.js, SCSS, Monaco Editor | UI, styling, professional SQL editing |
| Backend      | Node.js / Express.js | API server, query security, and LLM integration |
| Sandbox DB   | PostgreSQL          | Secure environment for running student queries |
| System DB    | MongoDB (Optional)  | User data, attempt history                  |
| AI Hinting   | OpenAI / Gemini     | Provides structured hints without revealing solutions |

---

##  Prerequisites

Before running the project, ensure the following are installed:

- Node.js (LTS version recommended)
- npm or Yarn
- PostgreSQL server running locally (or accessible via network)
- MongoDB server running locally (or accessible via network)

---

##  Setup and Installation

### 1. Environment Variables

Create a `.env` file inside the `backend/` directory using the provided `.env.example` as a template.

```env
PORT=5000

# PostgreSQL Sandbox Database Configuration
PG_HOST=localhost
PG_PORT=5432
PG_USER=postgres
PG_PASSWORD=YOUR_POSTGRES_PASSWORD
PG_DATABASE=sql_assignments

# MongoDB System Database Configuration
MONGO_URI=mongodb://127.0.0.1:27017/sql_studio

# LLM API Key for Hint Generation
OPENAI_API_KEY=YOUR_LLM_API_KEY

2. Database Setup
a. PostgreSQL (Assignment Sandbox)

Ensure your PostgreSQL server is running.

Create the database specified in PG_DATABASE (e.g., sql_assignments).

Execute the seed script to create tables and populate initial assignments:

psql -U postgres -d sql_assignments -f seed.sql


b. MongoDB (User System)

Ensure your MongoDB server is running.

The application will connect to the sql_studio database using the MONGO_URI.
No manual seeding is required for initial setup.

🚀 Running the Project
1. Backend
cd backend
npm install
npm start


The backend API will be available at http://localhost:5000
.

2. Frontend
cd frontend
# Create frontend/.env if needed with:
# REACT_APP_BACKEND_URL=http://localhost:5000
npm install
npm start


The frontend application will open in your browser at http://localhost:3000
.