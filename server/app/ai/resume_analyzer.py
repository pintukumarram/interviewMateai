import json
from app.ai.ollama_client import client
from app.ai.prompts import RESUME_ANALYSIS_PROMPT
import ollama

def analyze_resume(resume_text):
    prompt = RESUME_ANALYSIS_PROMPT.format(resume=resume_text)

    response = client.chat(
    model="llama3.2:3b",
        messages=[
            {
                "role": "user",
                "content": prompt,
            }
        ],
        format="json",
        options={"temperature": 0.2, "num_predict": 2048},
    )

    content = response["message"]["content"]

    print("\n===== OLLAMA RESPONSE =====")
    print(content)
    print("===========================\n")

    try:
        return json.loads(content)
    except json.JSONDecodeError as e:
        print("\n===== INVALID JSON FROM OLLAMA =====")
        print(content)
        print("====================================")
        raise