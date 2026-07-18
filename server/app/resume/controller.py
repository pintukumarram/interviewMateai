from flask import jsonify
from app.resume.service import (
    upload_resume_service,
    get_resume_list_service,
    get_resume_by_id_service,
)

from app.resume.service import (
    upload_resume_service,
    get_resume_list_service,
)


def upload_resume():
    response, status = upload_resume_service()
    return jsonify(response), status


def get_resume_list():
    response, status = get_resume_list_service()
    return jsonify(response), status

def get_resume_by_id(resume_id):
    response, status = get_resume_by_id_service(resume_id)
    return jsonify(response), status