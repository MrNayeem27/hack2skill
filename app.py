from flask import Flask, render_template, request, jsonify
import google.generativeai as genai
import os
from dotenv import load_dotenv

load_dotenv()

app = Flask(__name__)

# Configure Google Gemini API
GEMINI_API_KEY = os.environ.get("GEMINI_API_KEY")
if GEMINI_API_KEY:
    genai.configure(api_key=GEMINI_API_KEY)
    model = genai.GenerativeModel('gemini-1.5-flash')
else:
    model = None

SYSTEM_PROMPT = """
You are 'DemocraBot', a friendly and interactive Election Process Education assistant.
Your goal is to help citizens understand the election process, voter registration, timelines, and voting steps.
Keep your answers easy to follow, objective, and unbiased. 
Use bullet points and short paragraphs. Be encouraging and civic-minded.
"""

@app.route('/')
def home():
    return render_template('index.html')

@app.route('/api/chat', methods=['POST'])
def chat():
    if not model:
        return jsonify({"response": "Error: GEMINI_API_KEY is not configured in the environment. Please add it to your .env file."}), 500
        
    user_message = request.json.get('message', '')
    if not user_message:
        return jsonify({"response": "Please provide a message."}), 400
        
    try:
        prompt = f"{SYSTEM_PROMPT}\n\nUser Question: {user_message}\nDemocraBot Response:"
        response = model.generate_content(prompt)
        return jsonify({"response": response.text})
    except Exception as e:
        return jsonify({"response": f"An error occurred: {str(e)}"}), 500

if __name__ == '__main__':
    app.run(debug=True, port=5000)
