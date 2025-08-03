# backend/config.py
import os
from dotenv import load_dotenv

load_dotenv()

SMTP_EMAIL = os.getenv("SENDER_EMAIL")
SMTP_PASS = os.getenv("SENDER_PASSWORD")
GEMINI_KEY = os.getenv("GEMINI_API_KEY")
DB_URL = os.getenv("DATABASE_URL")

