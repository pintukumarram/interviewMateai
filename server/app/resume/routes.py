from flask_jwt_extended import jwt_required

from app.resume import resume_bp
from app.resume.controller import (
    upload_resume,
    get_resume_list,
    get_resume_by_id,
)


@resume_bp.post("/upload")
@jwt_required()
def upload():
    return upload_resume()


@resume_bp.get("/list")
@jwt_required()
def list_resumes():
    return get_resume_list()


@resume_bp.get("/<int:resume_id>")
@jwt_required()
def resume_details(resume_id):
    return get_resume_by_id(resume_id)