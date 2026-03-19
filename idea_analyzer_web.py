from flask import Flask, render_template_string, request
import requests
import sys

if sys.platform == 'win32':
    import io
    sys.stdout = io.TextIOWrapper(sys.stdout.buffer, encoding='utf-8')

app = Flask(__name__)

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

HTML_TEMPLATE = """
<!DOCTYPE html>
<html>
<head>
    <title>Idea Analyzer - Groq AI</title>
    <style>
        body { font-family: Arial, sans-serif; max-width: 900px; margin: 0 auto; padding: 20px; background: #f5f5f5; }
        h1 { color: #333; }
        textarea { width: 100%; height: 100px; font-size: 16px; padding: 10px; }
        button { background: #007bff; color: white; border: none; padding: 10px 20px; font-size: 16px; cursor: pointer; }
        button:hover { background: #0056b3; }
        .result { background: white; padding: 20px; margin-top: 20px; border-radius: 8px; white-space: pre-wrap; }
    </style>
</head>
<body>
    <h1>🚀 Idea Analyzer - Powered by Groq AI</h1>
    <form method="POST">
        <textarea name="idea" placeholder="Enter your project idea here..." required></textarea><br><br>
        <button type="submit">Analyze Idea</button>
    </form>
    {% if result %}
    <div class="result">{{ result }}</div>
    {% endif %}
</body>
</html>
"""

@app.route("/", methods=["GET", "POST"])
def index():
    result = ""
    if request.method == "POST":
        idea = request.form.get("idea", "")
        if idea.strip():
            result = analyze_with_groq(idea)
    return render_template_string(HTML_TEMPLATE, result=result)

if __name__ == "__main__":
    print("\n" + "="*50)
    print("   IDEA ANALYZER WEB APP")
    print("="*50)
    print("Open your browser at: http://127.0.0.1:5000")
    print("Press Ctrl+C to stop")
    print("="*50 + "\n")
    app.run(debug=False, port=5000)
