# backend/routes/requestor.py

from fastapi import APIRouter, UploadFile
import fitz
import os

router = APIRouter()

UPLOAD_FOLDER = "./uploads/jd"
os.makedirs(UPLOAD_FOLDER, exist_ok=True)

jd_store = {}  # key: requestor_email, value: JD text

@router.post("/upload-jd/{email}")
def upload_jd(email: str, file: UploadFile):
    path = os.path.join(UPLOAD_FOLDER, file.filename)
    with open(path, "wb") as f:
        f.write(file.file.read())

    doc = fitz.open(path)
    jd_text = "".join(page.get_text() for page in doc)
    jd_store[email] = jd_text
    return {"msg": "JD uploaded successfully"}

@router.get("/get-jd/{email}")
def get_jd(email: str):
    if email not in jd_store:
        return {"jd": ""}
    return {"jd": jd_store[email]}
