import json
import re

from app.ai.ollama_client import client

EVALUATION_PROMPT = """
You are a Senior Technical Interviewer.

Evaluate the interview professionally.

QUESTIONS

{questions}

ANSWERS

{answers}

Return ONLY valid JSON.

{{
    "overall_score": 85,
    "technical_score": 82,
    "communication_score": 90,
    "confidence_score": 80,
    "strengths": [
        "Strong Python fundamentals",
        "Good API knowledge"
    ],
    "weaknesses": [
        "Needs better optimization knowledge"
    ],
    "recommendations": [
        "Practice more system design",
        "Improve communication"
    ],
    "overall_feedback": "Overall the candidate performed well with good backend development knowledge."
}}
"""


def evaluate_interview(questions, answers):
    prompt = EVALUATION_PROMPT.format(
        questions=json.dumps(questions, indent=2),
        answers=json.dumps(answers, indent=2),
    )

    response = client.chat(
        model="llama3.2:3b",
        messages=[
            {
                "role": "user",
                "content": prompt,
            }
        ],
        options={
            "temperature": 0.2,
            "num_predict": 2048,
        },
    )

    content = response["message"]["content"]

    print("\n===== INTERVIEW EVALUATION =====")
    print(content)
    print("================================\n")

    content = content.replace("```json", "").replace("```", "").strip()

    match = re.search(r"\{.*\}", content, re.DOTALL)

    if not match:
        raise ValueError("No JSON returned.")

    return json.loads(match.group())