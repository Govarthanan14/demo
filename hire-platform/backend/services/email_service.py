# backend/services/email_service.py

import smtplib
from email.mime.multipart import MIMEMultipart
from email.mime.text import MIMEText
from typing import List
from services.gemini_service import generate_learning_path
import os

SENDER_EMAIL = os.getenv("SENDER_EMAIL")
SENDER_PASSWORD = os.getenv("SENDER_PASSWORD")


def send_email(to_email: str, subject: str, body: str) -> bool:
    try:
        msg = MIMEMultipart()
        msg['From'] = SENDER_EMAIL
        msg['To'] = to_email
        msg['Subject'] = subject

        msg.attach(MIMEText(body, 'plain'))

        server = smtplib.SMTP('smtp.gmail.com', 587)
        server.starttls()
        server.login(SENDER_EMAIL, SENDER_PASSWORD)
        server.send_message(msg)
        server.quit()
        print(f"Email sent to {to_email}")
        return True
    except Exception as e:
        print(f"Failed to send email to {to_email}: {e}")
        return False


def notify_selected_candidate(name: str, email: str, match_score: float, role: str) -> bool:
    subject = f"You're Selected for the Next Round! ({role})"
    body = f"""
Hi {name},

Congratulations! Based on our analysis, your profile closely matches the requirements for the {role} role.

Your similarity score: {match_score}%

Our team will contact you shortly with next steps.

Best of luck,
Recruitment Team
"""
    return send_email(email, subject, body)


def notify_nonselected_candidate(name: str, email: str, match_score: float, role: str, resume_text: str, jd_text: str) -> bool:
    subject = f"Feedback on Your Application - {role}"
    learning_path = generate_learning_path(jd_text, resume_text, match_score)

    body = f"""
Hi {name},

Thank you for applying to the {role} role.

Your similarity score: {match_score}%

While you were not selected for the next round, we’ve used AI to generate a learning path to help you improve:

{learning_path}

We encourage you to upskill and reapply in the future.

Best regards,
Hiring Platform
"""
    return send_email(email, subject, body)


def notify_requestor(requestor_email: str, candidates: List[dict], role: str):
    subject = f"Top Candidates for Job Role: {role}"
    body_lines = [
        f"Dear Requestor,\n\nHere are the top 3 candidates selected for the {role} role:\n"
    ]

    for i, c in enumerate(candidates, 1):
        body_lines.append(f"{i}. Name: {c['name']} | Email: {c['email']} | Score: {c['score']}%")

    body_lines.append("\nRegards,\nHiring Platform")
    body = '\n'.join(body_lines)
    return send_email(requestor_email, subject, body)
