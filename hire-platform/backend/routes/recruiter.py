# backend/routes/recruiter.py

from fastapi import APIRouter, UploadFile
from sentence_transformers import SentenceTransformer, util
import fitz, os, re
import pandas as pd
from services.email_service import notify_selected_candidate, notify_nonselected_candidate, notify_requestor
from routes.requestor import jd_store

router = APIRouter()
model = SentenceTransformer("all-MiniLM-L6-v2")

UPLOAD_FOLDER = "./uploads/resumes"
os.makedirs(UPLOAD_FOLDER, exist_ok=True)

# Helper
visible_keywords = ["python", "java", "sql", "flask", "spring", "react", "api"]

def extract_text(file_path):
    with fitz.open(file_path) as doc:
        return "".join(page.get_text() for page in doc)

def extract_email(text):
    match = re.search(r"[\w.-]+@[\w.-]+\.[a-zA-Z]{2,}", text)
    return match.group() if match else ""

def extract_name(text):
    lines = text.splitlines()
    for line in lines:
        if len(line.strip().split()) <= 4:
            return line.strip()
    return "Unknown"

def count_keywords(text):
    text = text.lower()
    return {k: len(re.findall(rf"\\b{k}\\b", text)) for k in visible_keywords}


@router.post("/upload-resumes/{requestor_email}")
def upload_resumes(requestor_email: str, files: list[UploadFile]):
    jd_text = jd_store.get(requestor_email)
    if not jd_text:
        return {"error": "No JD found. Ask requestor to upload JD first."}
    jd_embedding = model.encode(jd_text)

    ranking = []
    for file in files:
        file_path = os.path.join(UPLOAD_FOLDER, file.filename)
        with open(file_path, "wb") as f:
            f.write(file.file.read())
        resume_text = extract_text(file_path)
        score = round(util.cos_sim(jd_embedding, model.encode(resume_text)).item() * 100, 2)
        email = extract_email(resume_text)
        name = extract_name(resume_text)
        ranking.append({"name": name, "email": email, "score": score, "text": resume_text})

    ranking = sorted(ranking, key=lambda x: x["score"], reverse=True)
    top3 = ranking[:3]

    # Send emails
    for i, cand in enumerate(ranking):
        if i < 3:
            notify_selected_candidate(cand['name'], cand['email'], cand['score'], "Job Role")
        else:
            notify_nonselected_candidate(cand['name'], cand['email'], cand['score'], "Job Role", cand['text'], jd_text)

    # Send to requestor
    notify_requestor(requestor_email, top3, "Job Role")

    return {"ranking": [{"name": c["name"], "email": c["email"], "score": c["score"]} for c in ranking]}
