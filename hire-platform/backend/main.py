# backend/main.py
from fastapi import FastAPI
from routes import auth, candidate, recruiter, requestor, eligibility, chat

app = FastAPI()

app.include_router(auth.router, prefix="/auth")
app.include_router(candidate.router, prefix="/candidate")
app.include_router(recruiter.router, prefix="/recruiter")
app.include_router(requestor.router, prefix="/requestor")
app.include_router(eligibility.router, prefix="/eligibility")
app.include_router(chat.router, prefix="/chat")

