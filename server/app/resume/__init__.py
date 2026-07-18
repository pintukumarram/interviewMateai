from flask import Blueprint

resume_bp = Blueprint(
    "resume",
    __name__,
    url_prefix="/api/resume"
)

from app.resume import routes