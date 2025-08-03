# backend/models/jd.py
from pydantic import BaseModel

class JobDescription(BaseModel):
    title: str
    description: str
    eligibility: str
    created_by: str  # requestor email or ID

