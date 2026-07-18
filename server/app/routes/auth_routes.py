from flask import Blueprint

auth_bp = Blueprint(
    "auth",
    __name__,
    url_prefix="/api/auth",
)


@auth_bp.get("/")
def home():
    return {
        "message": "Authentication API Working"
    }