# backend/services/eligibility_checker.py
from models.resume import Resume

def is_eligible(jd, resume: Resume) -> bool:
    if resume.percentage < 60:
        return False
    if resume.domain.lower() not in jd.eligibility.lower():
        return False
    return True

