from datetime import datetime

from app.extensions.database import db


class Interview(db.Model):
    __tablename__ = "interviews"

    id = db.Column(
        db.Integer,
        primary_key=True
    )

    user_id = db.Column(
        db.Integer,
        db.ForeignKey("users.id"),
        nullable=False
    )

    resume_id = db.Column(
        db.Integer,
        db.ForeignKey("resumes.id"),
        nullable=False
    )

    difficulty = db.Column(
        db.String(20),
        nullable=False
    )

    questions = db.Column(
        db.JSON,
        nullable=False
    )

    answers = db.Column(
        db.JSON,
        nullable=True
    )

    score = db.Column(
        db.Integer,
        default=0
    )

    feedback = db.Column(
        db.JSON,
        nullable=True
    )

    status = db.Column(
        db.String(20),
        default="pending"
    )

    created_at = db.Column(
        db.DateTime,
        default=datetime.utcnow
    )

    overall_score = db.Column(db.Integer)

    technical_score = db.Column(db.Integer)

    communication_score = db.Column(db.Integer)

    confidence_score = db.Column(db.Integer)

    overall_feedback = db.Column(db.Text)

    strengths = db.Column(db.JSON)

    weaknesses = db.Column(db.JSON)

    recommendations = db.Column(db.JSON)