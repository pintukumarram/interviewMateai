from flask_jwt_extended import jwt_required

from app.dashboard import dashboard_bp
from app.dashboard.controller import get_dashboard


@dashboard_bp.get("")
@jwt_required()
def dashboard():
    return get_dashboard()