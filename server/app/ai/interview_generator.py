import json
import re

from app.ai.ollama_client import client


INTERVIEW_PROMPT = """
You are a Senior Technical Interviewer at Google, Microsoft, Amazon, Meta and Atlassian.

Your job is to conduct a REAL technical interview based ONLY on the candidate's resume.

==========================================================
CANDIDATE PROFILE
==========================================================

Professional Summary:
{summary}

Technical Skills:
{skills}

Projects:
{projects}

Recommended Roles:
{roles}

Interview Difficulty:
{difficulty}

Number of Questions:
{count}

==========================================================
STRICT INSTRUCTIONS
==========================================================

1. Generate EXACTLY {count} interview questions.

2. Questions MUST be based ONLY on the information available in the candidate profile.

3. NEVER introduce any technology, language, framework, database, cloud service, tool or concept that is NOT mentioned in the resume.

4. DO NOT ask questions about Java unless Java exists in the resume.

5. DO NOT ask questions about Node.js unless Node.js exists in the resume.

6. DO NOT ask questions about MongoDB unless MongoDB exists in the resume.

7. DO NOT ask questions about AWS unless AWS exists in the resume.

8. DO NOT ask generic DSA or aptitude questions unless they are directly relevant to the resume.

9. Prefer project-based interview questions whenever possible.

10. If the candidate has projects, ask questions like:
- Why did you choose this technology?
- Explain the architecture.
- How did you solve a challenge?
- How would you improve it?
- Explain the API flow.
- Explain database design.
- Explain authentication.
- Explain deployment.

11. Cover different interview styles:
- Conceptual
- Practical
- Scenario-based
- Debugging
- Best Practices

12. Difficulty Guidelines

Easy:
- Definitions
- Basic concepts

Medium:
- Project implementation
- API Design
- Authentication
- Debugging

Hard:
- Scalability
- Performance
- Security
- System Design
- Production Deployment

13. Every question should belong to one resume skill or one resume project.

14. Return ONLY valid JSON.

15. Do NOT return markdown.

16. Do NOT return explanations.

17. Do NOT include any extra text.

Return exactly:

[
    {{
        "id": 1,
        "question": "Explain Flask request lifecycle.",
        "category": "Flask",
        "difficulty": "{difficulty}"
    }}
]
"""


def generate_interview_questions(
    analysis,
    difficulty,
    count,
):
    # -------------------------
    # Candidate Summary
    # -------------------------
    summary = analysis.get("summary", "")

    # -------------------------
    # Skills
    # -------------------------
    skills_data = analysis.get("skills", [])

    if isinstance(skills_data, list):
        skills = ", ".join(skills_data)
    else:
        skills = str(skills_data)

    # -------------------------
    # Projects
    # -------------------------
    projects_data = analysis.get("projects", [])

    project_names = []

    for project in projects_data:

        if isinstance(project, dict):

            project_names.append(
                project.get("name")
                or project.get("title")
                or ""
            )

        elif isinstance(project, str):

            project_names.append(project)

    projects = ", ".join(project_names)

    # -------------------------
    # Recommended Roles
    # -------------------------
    roles_data = analysis.get("recommended_roles", [])

    if not roles_data:
        roles_data = [
            "Software Engineer",
            "Backend Developer",
            "Python Developer",
        ]

    roles = ", ".join(roles_data)

    # -------------------------
    # Build Prompt
    # -------------------------
    prompt = INTERVIEW_PROMPT.format(
        summary=summary,
        skills=skills,
        projects=projects,
        roles=roles,
        difficulty=difficulty,
        count=count,
    )

    # -------------------------
    # Call Ollama
    # -------------------------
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

    print("\n===== INTERVIEW QUESTIONS =====")
    print(content)
    print("===============================\n")

    # -------------------------
    # Remove Markdown
    # -------------------------
    content = (
        content.replace("```json", "")
        .replace("```", "")
        .strip()
    )

    # -------------------------
    # Extract JSON Array
    # -------------------------
    match = re.search(
        r"\[.*\]",
        content,
        re.DOTALL,
    )

    if not match:
        raise ValueError("No JSON array returned by Ollama.")

    json_text = match.group()

    # -------------------------
    # Parse JSON
    # -------------------------
    try:
        return json.loads(json_text)

    except json.JSONDecodeError as e:

        print("\n===== INVALID JSON FROM OLLAMA =====")
        print(json_text)
        print("====================================")

        raise e