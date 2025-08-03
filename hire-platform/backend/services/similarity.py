# backend/services/similarity.py
from sentence_transformers import SentenceTransformer, util

model = SentenceTransformer("all-MiniLM-L6-v2")

def get_similarity_score(jd_text: str, resume_text: str) -> float:
    jd_emb = model.encode(jd_text)
    resume_emb = model.encode(resume_text)
    sim = util.cos_sim(jd_emb, resume_emb).item()
    return round(sim * 100, 2)

