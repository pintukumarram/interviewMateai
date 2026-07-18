import bcrypt

from flask_jwt_extended import (
    create_access_token,
    get_jwt_identity,
)
from app.auth.model import User
from app.extensions.database import db


# -------------------------
# Register User
# -------------------------
def register_user(user_data):
    """
    Register a new user.
    """

    existing_user = User.query.filter_by(
        email=user_data["email"]
    ).first()

    if existing_user:
        return {
            "success": False,
            "message": "Email already exists."
        }, 409

    # Hash password
    hashed_password = bcrypt.hashpw(
        user_data["password"].encode("utf-8"),
        bcrypt.gensalt()
    ).decode("utf-8")

    # Create user object
    user = User(
        full_name=user_data["full_name"],
        email=user_data["email"],
        password=hashed_password
    )

    # Save to database
    db.session.add(user)
    db.session.commit()

    return {
        "success": True,
        "message": "User registered successfully.",
        "user": {
            "id": user.id,
            "full_name": user.full_name,
            "email": user.email
        }
    }, 201


# -------------------------
# Login User
# -------------------------
def login_user(login_data):
    """
    Login user by verifying email and password.
    """

    user = User.query.filter_by(
        email=login_data["email"]
    ).first()

    if not user:
        return {
            "success": False,
            "message": "Invalid email or password."
        }, 401

    password_matches = bcrypt.checkpw(
        login_data["password"].encode("utf-8"),
        user.password.encode("utf-8")
    )

    if not password_matches:
        return {
            "success": False,
            "message": "Invalid email or password."
        }, 401

# Generate JWT token
    access_token = create_access_token(
        identity=str(user.id),
        additional_claims={
            "email": user.email,
            "full_name": user.full_name
        }
    )

    return {
        "success": True,
        "message": "Login successful.",
        "access_token": access_token,
        "user": {
            "id": user.id,
            "full_name": user.full_name,
            "email": user.email
        }
    }, 200

# -------------------------
# Current User
# -------------------------
def get_current_user():

    user_id = get_jwt_identity()

    user = User.query.get(user_id)

    if not user:
        return {
            "success": False,
            "message": "User not found."
        }, 404

    return {
        "success": True,
        "user": {
            "id": user.id,
            "full_name": user.full_name,
            "email": user.email
        }
    }, 200