# backend/routes/chat.py
from fastapi import APIRouter

router = APIRouter()

@router.post("/chat")
def chat_with_support(user_message: str):
    if "help" in user_message.lower() or "apply" in user_message.lower():
        return {"response": "You can upload your resume on the Candidate Dashboard. For more, email govarthanan1424@gmail.com"}
    if "reset password" in user_message.lower():
        return {"response": "Use the Forgot Password option in login screen."}
    return {"response": "Sorry, I can only help with this website-related questions."}

