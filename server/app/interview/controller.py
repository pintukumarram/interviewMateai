from flask import jsonify
from app.interview.service import submit_interview_service
from app.interview.service import get_interview_result_service

from app.interview.service import (
    generate_interview_service,
    get_interview_service,
)


def generate_interview():
    response, status = generate_interview_service()
    return jsonify(response), status


def get_interview(interview_id):
    response, status = get_interview_service(interview_id)
    return jsonify(response), status

def submit_interview():

    response, status = submit_interview_service()

    return response, status

def get_interview_result(interview_id):

    response, status = get_interview_result_service(
        interview_id
    )

    return response, status