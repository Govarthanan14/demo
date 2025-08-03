# backend/services/gemini_service.py

import google.generativeai as genai
import os

# Load Gemini API key from environment or config
GEMINI_API_KEY = os.getenv("GEMINI_API_KEY", "your_gemini_api_key_here")

if GEMINI_API_KEY:
    genai.configure(api_key=GEMINI_API_KEY)
    model = genai.GenerativeModel("gemini-1.5-flash")
else:
    model = None


def generate_learning_path(jd_text: str, resume_text: str, score: float) -> str:
    if not model:
        return "[Gemini AI key not configured. Cannot generate learning path.]"

    prompt = f"""
You are a career coach. A candidate applied for a job with the following JD:
{jd_text}

Their resume:
{resume_text[:1500]}

Similarity score: {score}%

Please give 2-3 specific learning paths, course or skill recommendations to improve their fit for this JD in a friendly and motivating tone.
"""
    try:
        response = model.generate_content(prompt)
        return response.text.strip() if hasattr(response, 'text') else "[No response from Gemini.]"
    except Exception as e:
        return f"[Error generating feedback: {e}]"