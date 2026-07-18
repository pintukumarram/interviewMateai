from flask_jwt_extended import get_jwt_identity

from app.resume.model import Resume


def get_dashboard_service():

    user_id = int(get_jwt_identity())

    resumes = (
        Resume.query
        .filter_by(user_id=user_id)
        .order_by(Resume.uploaded_at.desc())
        .all()
    )

    total_resumes = len(resumes)

    ats_scores = []

    latest_resume = None

    if resumes:

        latest = resumes[0]

        analysis = latest.analysis or {}

        latest_resume = {
            "id": latest.id,
            "filename": latest.filename,
            "uploaded_at": latest.uploaded_at.isoformat(),
            "ats_score": analysis.get("ats_score", 0),
        }

        for resume in resumes:

            analysis = resume.analysis or {}

            score = analysis.get("ats_score")

            if score is not None:
                ats_scores.append(score)

    highest_ats = max(ats_scores) if ats_scores else 0

    average_ats = (
        round(sum(ats_scores) / len(ats_scores))
        if ats_scores
        else 0
    )

    return {
        "success": True,
        "dashboard": {
            "total_resumes": total_resumes,
            "highest_ats": highest_ats,
            "average_ats": average_ats,
            "latest_resume": latest_resume,
        },
    }, 200