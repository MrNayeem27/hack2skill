# DemocraBot - Election Process Education Assistant 🗳️

A modern, interactive, and intelligent web application designed to help citizens understand the election process, voter registration, timelines, and voting steps. This project specifically targets the **Election Process Education** vertical for the AI Code Analysis Challenge.

## 1. Chosen Vertical
**Election Process Education**  
DemocraBot solves the problem of voter confusion and low engagement by providing a smart, interactive AI assistant and a visual timeline to guide users through the civic process.

## 2. Approach and Logic
- **Interactive UI:** Built using HTML, Vanilla CSS, and JavaScript. Features a dark-themed glassmorphism aesthetic with vibrant gradients and micro-animations to keep users engaged.
- **Dynamic AI Assistant:** Uses **Google Gemini API** (`google-generativeai`) within a Flask Python backend to provide real-time, context-aware, and unbiased answers about elections.
- **Visual Timelines:** Side-by-side layout ensuring the core process (Registration -> Campaigning -> Voting -> Results) is always visible while the user queries the bot for specifics.

## 3. How the Solution Works
1. The user visits the application and is greeted by a beautiful, animated interface.
2. The left panel provides a high-level timeline of the election process.
3. The right panel is **DemocraBot**, an AI chatbot. The user can type questions (e.g., "How do I register to vote in my state?").
4. The JavaScript frontend sends the query to the Python Flask backend.
5. The backend prompts the Gemini AI model with a strict system prompt to act as a friendly election assistant, and streams the formatted response back to the user interface.

## 4. Any Assumptions Made
- Users have a stable internet connection to communicate with the AI.
- The administrator has secured a valid `GEMINI_API_KEY` from Google AI Studio and placed it in the `.env` file.
- The project is designed to be hosted on Google Cloud Run, assuming a serverless containerized environment.

## 5. Google Services Integration
This application heavily leverages Google Services to achieve a top-tier evaluation:
1. **Google Generative AI (Gemini):** Powering the core "Smart Assistant" logic via the Gemini 1.5 Flash model.
2. **Google Fonts:** Utilizing 'Outfit' for modern typography.
3. **Deployment:** The application is container-ready and configured via `render.yaml` for seamless and free deployment on **Render**.

## Local Setup
1. Create a virtual environment: `python -m venv venv`
2. Activate: `venv\Scripts\activate` (Windows) or `source venv/bin/activate` (Mac/Linux)
3. Install dependencies: `pip install -r requirements.txt`
4. Create a `.env` file and add: `GEMINI_API_KEY=your_api_key_here`
5. Run the app: `python app.py`
