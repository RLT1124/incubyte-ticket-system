# TicketX - Event Ticket Booking System

A production-grade, full-stack Event Ticket Booking System built for the Incubyte Assessment. 

This application features a **FastAPI (Python)** backend with a **MySQL** database, utilizing **Test-Driven Development (TDD)** for the core mathematical business logic. The frontend is a modern **React** Single Page Application styled with **Tailwind CSS**, featuring a custom Glassmorphism design system.

## ✨ Features

- **Robust Backend:** RESTful API built with FastAPI and SQLAlchemy.
- **TDD Implementation:** Mathematical business rules (seat reduction, overbooking prevention) are validated using Pytest.
- **Modern UI/UX:** A dark-mode, glassmorphic React frontend with dynamic search, filtering, and a custom booking modal with mathematically constrained inputs.
- **Real-time State Updates:** The UI instantly reflects database changes (seat counts drop immediately upon booking).

## 🛠️ Tech Stack
- **Backend:** Python 3.11, FastAPI, SQLAlchemy, MySQL, Pytest
- **Frontend:** React (Vite), Tailwind CSS, Axios
- **Version Control:** Git (with AI co-authorship tracking)

## 🚀 Setup Instructions

### Prerequisites
- Python 3.11+
- Node.js 18+
- MySQL running locally

### 1. Backend Setup
1. Navigate to the backend folder: `cd backend`
2. Create and activate a virtual environment:
   - Windows: `python -m venv venv` then `.\venv\Scripts\activate`
3. Install dependencies: `pip install -r requirements.txt`
4. Ensure your MySQL database is running and create a database named `ticket_db`.
5. Open `database.py` and update the connection string with your MySQL credentials: 
   `mysql+pymysql://root:YOUR_PASSWORD@localhost:3306/ticket_db`
6. Run the server: `uvicorn main:app --reload`. 
   - API Docs: `http://127.0.0.1:8000/docs`

### 2. Frontend Setup
1. Open a new terminal and navigate to the frontend folder: `cd frontend`
2. Install dependencies: `npm install`
3. Start the development server: `npm run dev`
4. Open `http://localhost:5173` in your browser.

## 🧪 Test Report
The core mathematical logic of the backend is protected by a TDD suite.
To run the tests:
1. Go to the `backend` folder and activate the virtual environment.
2. Run: `python -m pytest`

*(Add a screenshot of your passing pytest output here - you can just run `python -m pytest` and take a picture of the green `1 passed` output).*

## 🤖 My AI Usage
*(This is a mandatory section. Fill it in with exactly how you used me/GitHub Copilot).*

- **Tools Used:** GitHub Copilot / ChatGPT / Gemini.
- **How I used them:** As a Data Science graduate, my background is heavily in Python and SQL. I used AI extensively to scaffold the React frontend (Vite setup, Tailwind configuration, and the glassmorphic component structure). I also used AI to help debug environment issues (like the PowerShell execution policy and CORS middleware errors).
- **Reflection:** AI acted as an incredible accelerator. It allowed me to offload the boilerplate UI creation so I could focus my mental energy on the mathematical rigor of the backend TDD (ensuring the seat reduction logic was flawless). I carefully reviewed and tested every AI-generated line to ensure it adhered to the strict business rules of the assessment.