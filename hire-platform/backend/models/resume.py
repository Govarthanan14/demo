# backend/models/resume.py
from pydantic import BaseModel

class Resume(BaseModel):
    name: str
    email: str
    degree: str
    domain: str
    percentage: float
    text: str

