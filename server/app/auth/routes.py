from flask import Blueprint
from flask_jwt_extended import jwt_required

from app.auth.controller import (
    register,
    login,
    me,
)

auth_bp = Blueprint(
    "auth",
    __name__,
    url_prefix="/api/auth"
)


@auth_bp.post("/register")
def register_route():
    return register()

@auth_bp.post("/login")
def login_route():
    return login()

@auth_bp.get("/me")
@jwt_required()
def current_user():

    return me()