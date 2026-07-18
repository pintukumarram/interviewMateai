from flask import jsonify

from app.dashboard.service import get_dashboard_service


def get_dashboard():
    response, status = get_dashboard_service()
    return jsonify(response), status