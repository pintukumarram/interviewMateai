from flask import Flask
from flask_cors import CORS
from app.auth.routes import auth_bp
from app.dashboard import routes
from app.interview import interview_bp
from app.interview import routes as interview_routes
from app.interview.model import Interview

from app.config.config import Config
from app.extensions.database import db, migrate
from app.extensions.jwt import jwt
from app.auth.model import User
from app.resume import resume_bp
from app.resume.model import Resume
from app.dashboard import dashboard_bp

def create_app():
    app = Flask(__name__)

    app.config.from_object(Config)

    CORS(app)

    db.init_app(app)

    migrate.init_app(app, db)

    jwt.init_app(app)

    app.register_blueprint(auth_bp)
    app.register_blueprint(resume_bp)
    app.register_blueprint(dashboard_bp)
    app.register_blueprint(interview_bp)

    return app