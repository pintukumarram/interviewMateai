from flask import request
from flask_jwt_extended import get_jwt_identity
from flask import request
from app.ai.interview_evaluator import evaluate_interview

from app.extensions.database import db

from app.resume.model import Resume
from app.interview.model import Interview

from app.ai.interview_generator import generate_interview_questions


def generate_interview_service():

    data = request.get_json()

    resume_id = data.get("resume_id")
    difficulty = data.get("difficulty")
    question_count = data.get("question_count")

    if not resume_id or not difficulty or not question_count:
        return {
            "success": False,
            "message": "Missing required fields."
        }, 400

    user_id = int(get_jwt_identity())

    resume = Resume.query.filter_by(
        id=resume_id,
        user_id=user_id,
    ).first()

    if not resume:
        return {
            "success": False,
            "message": "Resume not found."
        }, 404

    # Entire AI analysis object
    analysis = resume.analysis

    print("\n========== ANALYSIS ==========")
    print("TYPE:", type(analysis))
    print("VALUE:", analysis)
    print("==============================\n")

    questions = generate_interview_questions(
        analysis,
        difficulty,
        question_count,
    )

    interview = Interview(
        user_id=user_id,
        resume_id=resume.id,
        difficulty=difficulty,
        questions=questions,
        answers=[],
        feedback=[],
        score=0,
        status="pending",
    )

    db.session.add(interview)
    db.session.commit()

    return {
        "success": True,
        "message": "Interview generated successfully.",
        "interview_id": interview.id,
        "questions": questions,
    }, 201


def get_interview_service(interview_id):

    user_id = int(get_jwt_identity())

    interview = Interview.query.filter_by(
        id=interview_id,
        user_id=user_id,
    ).first()

    if not interview:
        return {
            "success": False,
            "message": "Interview not found."
        }, 404

    return {
        "success": True,
        "interview": {
            "id": interview.id,
            "resume_id": interview.resume_id,
            "difficulty": interview.difficulty,
            "status": interview.status,
            "questions": interview.questions,
            "answers": interview.answers,
            "feedback": interview.feedback,
            "score": interview.score,
            "created_at": interview.created_at.isoformat(),
        }
    }, 200

def submit_interview_service():

    data = request.get_json()

    interview_id = data.get("interview_id")
    answers = data.get("answers")

    user_id = int(get_jwt_identity())

    interview = Interview.query.filter_by(
        id=interview_id,
        user_id=user_id,
    ).first()

    if not interview:
        return {
            "success": False,
            "message": "Interview not found."
        }, 404

    # Save Answers
    interview.answers = answers

    # -------------------------
    # AI Evaluation
    # -------------------------

    evaluation = evaluate_interview(
        interview.questions,
        answers,
    )

    interview.overall_score = evaluation.get("overall_score", 0)

    interview.technical_score = evaluation.get(
        "technical_score",
        0,
    )

    interview.communication_score = evaluation.get(
        "communication_score",
        0,
    )

    interview.confidence_score = evaluation.get(
        "confidence_score",
        0,
    )

    interview.overall_feedback = evaluation.get(
        "overall_feedback",
        "",
    )

    interview.strengths = evaluation.get(
        "strengths",
        [],
    )

    interview.weaknesses = evaluation.get(
        "weaknesses",
        [],
    )

    interview.recommendations = evaluation.get(
        "recommendations",
        [],
    )

    interview.status = "completed"

    db.session.commit()

    return {
        "success": True,
        "message": "Interview submitted successfully.",
        "evaluation": evaluation,
    }, 200

def get_interview_result_service(interview_id):

    user_id = int(get_jwt_identity())

    interview = Interview.query.filter_by(
        id=interview_id,
        user_id=user_id,
    ).first()

    if not interview:

        return {
            "success": False,
            "message": "Interview not found."
        }, 404

    return {
        "success": True,
        "result": {
            "id": interview.id,
            "status": interview.status,

            "overall_score": interview.overall_score,

            "technical_score": interview.technical_score,

            "communication_score": interview.communication_score,

            "confidence_score": interview.confidence_score,

            "overall_feedback": interview.overall_feedback,

            "strengths": interview.strengths,

            "weaknesses": interview.weaknesses,

            "recommendations": interview.recommendations,

            "answers": interview.answers,

            "questions": interview.questions,

            "created_at": interview.created_at.isoformat(),
        }
    }, 200