# backend/routes/candidate.py
from fastapi import APIRouter, UploadFile, Form
from services.eligibility_checker import is_eligible
from services.similarity import get_similarity_score
from services.gemini_service import extract_text_from_pdf
from models.resume import Resume
from database import db

router = APIRouter()

@router.post("/apply")
async def apply_candidate(
    file: UploadFile,
    degree: str = Form(...),
    domain: str = Form(...),
    percentage: float = Form(...),
):
    text = await extract_text_from_pdf(file)
    email_match = re.search(r"[\w\.-]+@[\w\.-]+", text)
    email = email_match.group() if email_match else "not_found@email.com"
    name = text.strip().split("\n")[0]

    resume_data = Resume(
        name=name,
        email=email,
        degree=degree,
        domain=domain,
        percentage=percentage,
        text=text
    )

    jd = db["job"]  # Assume latest JD
    if not is_eligible(jd, resume_data):
        return {"status": "ineligible", "message": "Not eligible. Learning path provided.", "learning": "Use Gemini API to improve skills."}

    score = get_similarity_score(jd.description, resume_data.text)
    db["resumes"].append(resume_data.dict())
    return {"status": "applied", "score": score, "name": name}

