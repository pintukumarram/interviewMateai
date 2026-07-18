import os

from flask import request
from flask_jwt_extended import get_jwt_identity
from werkzeug.utils import secure_filename

from app.ai.resume_analyzer import analyze_resume
from app.extensions.database import db
from app.resume.model import Resume
from app.utils.pdf_parser import extract_text_from_pdf

UPLOAD_FOLDER = "uploads"



def upload_resume_service():

    if "resume" not in request.files:
        return {
            "success": False,
            "message": "Resume file is required."
        }, 400

    file = request.files["resume"]

    if file.filename == "":
        return {
            "success": False,
            "message": "No file selected."
        }, 400

    if not file.filename.lower().endswith(".pdf"):
        return {
            "success": False,
            "message": "Only PDF files are allowed."
        }, 400

    # Create uploads folder
    os.makedirs(UPLOAD_FOLDER, exist_ok=True)

    # Safe filename
    filename = secure_filename(file.filename)

    # Save PDF
    filepath = os.path.join(UPLOAD_FOLDER, filename)
    file.save(filepath)

    # Extract text
    resume_text = extract_text_from_pdf(filepath)

    # AI Analysis
    analysis = analyze_resume(resume_text)

    # Logged-in user
    user_id = int(get_jwt_identity())

    # Save in Database
    resume = Resume(
        filename=filename,
        filepath=filepath,
        extracted_text=resume_text,
        analysis=analysis,
        user_id=user_id,
    )

    db.session.add(resume)
    db.session.commit()

    return {
        "success": True,
        "message": "Resume uploaded successfully.",
        "resume_id": resume.id,
        "analysis": analysis
    }, 201


def get_resume_list_service():

    user_id = int(get_jwt_identity())

    resumes = (
        Resume.query
        .filter_by(user_id=user_id)
        .order_by(Resume.uploaded_at.desc())
        .all()
    )

    data = []

    for resume in resumes:

        analysis = resume.analysis or {}

        data.append({
            "id": resume.id,
            "filename": resume.filename,
            "uploaded_at": resume.uploaded_at.isoformat(),
            "ats_score": analysis.get("ats_score"),
        })

    return {
        "success": True,
        "count": len(data),
        "resumes": data
    }, 200

def get_resume_by_id_service(resume_id):

    user_id = int(get_jwt_identity())

    resume = Resume.query.filter_by(
        id=resume_id,
        user_id=user_id
    ).first()

    if not resume:
        return {
            "success": False,
            "message": "Resume not found."
        }, 404

    return {
        "success": True,
        "resume": {
            "id": resume.id,
            "filename": resume.filename,
            "uploaded_at": resume.uploaded_at.isoformat(),
            "analysis": resume.analysis,
        }
    }, 200