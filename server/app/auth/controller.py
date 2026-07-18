from flask import request, jsonify

from app.auth.service import (
    register_user,
    login_user,
    get_current_user,
)


def register():
    """
    Handle Register Request
    """

    user_data = request.get_json()

    response, status_code = register_user(user_data)
    return jsonify(response), status_code

def login():
    """
    Handle Login Request
    """

    login_data = request.get_json()

    response, status_code = login_user(login_data)

    return jsonify(response), status_code

def me():

    response, status = get_current_user()

    return jsonify(response), status