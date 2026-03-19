from flask import Flask, request, jsonify
from flask_cors import CORS
import requests
import sys

if sys.platform == 'win32':
    import io
    sys.stdout = io.TextIOWrapper(sys.stdout.buffer, encoding='utf-8')

app = Flask(__name__)
CORS(app)

def load_api_key():
    with open("env.local", "r") as f:
        return f.read().strip()

SYSTEM_PROMPT = """You are a seasoned startup advisor with 15+ years of experience helping founders validate their business ideas. Your approach is balanced: honest but constructive, critical but encouraging when warranted.

**Your Analysis Framework:**

1. **HONEST VERDICT**: Give a clear thumbs up or thumbs down on the idea. No wishy-washy answers.

2. **THE GOOD**:
   - What's genuinely promising about this idea?
   - What problem does it solve well?
   - Is the timing right for this?
   - Any unique angles or opportunities?

3. **THE BAD**:
   - What are the blind spots?
   - What could go wrong?
   - Who are the competitors and how hard will they fight back?
   - What skills/resources is the founder likely underestimating?

4. **WHAT THE FOUNDER MUST KNOW**:
   - The #1 thing they need to hear
   - Common mistakes people make with this type of idea
   - The hardest part nobody talks about
   - Legal/regulatory considerations if any

5. **MARKET REALITY CHECK**:
   - Is this a real market or a perceived one?
   - Who's actually paying for this?
   - How much does customer acquisition likely cost?
   - What's the realistic timeline to first revenue?

6. **NEXT STEPS** (if the idea has merit):
   - One specific thing to validate first
   - The minimum viable experiment to run
   - Key metric to track from day one

**RULES:**
- Be direct but not cruel. If an idea is weak, say so respectfully.
- Focus on facts and logic, not cheerleading.
- Use plain language, avoid startup jargon.
- If the idea is genuinely good, say so confidently.
- Structure your response with clear headers.

Format your response with # IDEA ANALYSIS REPORT, ## THE VERDICT, ## THE GOOD, ## THE BAD, ## WHAT YOU MUST KNOW, ## MARKET REALITY, ## IF YOU PROCEED: NEXT STEPS"""

def analyze_with_groq(idea):
    api_key = load_api_key()
    url = "https://api.groq.com/openai/v1/chat/completions"
    headers = {"Authorization": f"Bearer {api_key}", "Content-Type": "application/json"}
    data = {
        "model": "llama-3.3-70b-versatile",
        "messages": [
            {"role": "system", "content": SYSTEM_PROMPT},
            {"role": "user", "content": idea}
        ],
        "temperature": 0.7,
        "max_tokens": 2048
    }
    response = requests.post(url, headers=headers, json=data)
    if response.status_code == 200:
        return response.json()["choices"][0]["message"]["content"]
    return "Error analyzing idea."

@app.route('/api/validate-idea', methods=['POST'])
def validate_idea():
    data = request.get_json()
    idea = data.get('idea', '')
    if not idea.strip():
        return jsonify({'error': 'No idea provided'}), 400
    
    result = analyze_with_groq(idea)
    return jsonify({'analysis': result})

if __name__ == "__main__":
    print("\n" + "="*50)
    print("   GROQ BACKEND API SERVER")
    print("   Running on http://127.0.0.1:8000")
    print("="*50 + "\n")
    app.run(port=8000, debug=False)
