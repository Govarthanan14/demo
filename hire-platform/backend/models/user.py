# backend/models/user.py

from pydantic import BaseModel, EmailStr
from typing import Literal

class User(BaseModel):
    name: str
    email: EmailStr
    password: str  # hashed in real case
    role: Literal['candidate', 'recruiter', 'requestor']
    company_id: str = None  # Only for recruiters

class LoginRequest(BaseModel):
    email: EmailStr
    password: str

class RegisterRequest(User):
    pass