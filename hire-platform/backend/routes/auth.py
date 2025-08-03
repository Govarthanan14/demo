# backend/routes/auth.py

from fastapi import APIRouter, HTTPException
from models.user import User, LoginRequest, RegisterRequest

router = APIRouter()

# In-memory user store (simulate DB)
users = []

@router.post("/register")
def register_user(user: RegisterRequest):
    if any(u.email == user.email for u in users):
        raise HTTPException(status_code=400, detail="User already exists")
    users.append(user)
    return {"msg": "Registered successfully"}

@router.post("/login")
def login_user(login: LoginRequest):
    for user in users:
        if user.email == login.email and user.password == login.password:
            return {"msg": "Login successful", "role": user.role, "email": user.email, "company_id": user.company_id}
    raise HTTPException(status_code=401, detail="Invalid credentials")