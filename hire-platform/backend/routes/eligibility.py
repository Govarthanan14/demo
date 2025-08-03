
# backend/routes/eligibility.py
from fastapi import APIRouter
from services.eligibility_checker import is_eligible
from models.resume import Resume

router = APIRouter()

@router.post("/check-eligibility")
def check_eligibility(jd_text: str, resume: Resume):
    eligible = is_eligible(jd_text, resume)
    return {"eligible": eligible}

