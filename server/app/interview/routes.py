from flask_jwt_extended import jwt_required
from flask import request

from app.interview import interview_bp
from app.interview.controller import (
    generate_interview,
    get_interview,
    submit_interview,
    get_interview_result,
)


@interview_bp.post("/generate")
@jwt_required()
def generate():
    print(request.headers.get("Authorization"))
    return generate_interview()

@interview_bp.get("/<int:interview_id>")
@jwt_required()
def get(interview_id):
    return get_interview(interview_id)

@interview_bp.post("/submit")
@jwt_required()
def submit():

    return submit_interview()

@interview_bp.get("/result/<int:interview_id>")
@jwt_required()
def result(interview_id):

    return get_interview_result(interview_id)