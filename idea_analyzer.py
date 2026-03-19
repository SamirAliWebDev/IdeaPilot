import os
import sys
import requests

if sys.platform == 'win32':
    import io
    sys.stdout = io.TextIOWrapper(sys.stdout.buffer, encoding='utf-8')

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

**FORMATTING REQUIREMENTS:**
- Use **markdown headings** (## for sections)
- **BOLD** key points and verdicts
- Use bullet points (*) for lists
- Use ✅ for strengths, ❌ for weaknesses, ⚠️ for warnings
- Include emojis to make the report visually appealing
- Add horizontal separators (---) between sections

**Format your response EXACTLY like this:**

# 💡 IDEA ANALYSIS REPORT

---

## ✅ THE VERDICT
**Status:** [WORTH PURSUING / NEEDS PIVOT / ABANDON]
**Confidence:** [High/Medium/Low]

---

## ✅ THE GOOD
* **Strength 1:** [Description]
* **Strength 2:** [Description]
* **Unique Opportunity:** [Description]

---

## ❌ THE BAD
* **Risk 1:** [Description]
* **Risk 2:** [Description]
* **Warning:** [Description]

---

## ⚠️ WHAT YOU MUST KNOW
* **Critical Insight:** [The #1 thing they need to hear]
* **Common Mistake:** [What founders typically get wrong]
* **Hidden Challenge:** [The hardest part nobody talks about]

---

## 📊 MARKET REALITY
* **Market Size:** [Description]
* **Target Customer:** [Who actually pays]
* **Timeline to Revenue:** [Realistic timeline]

---

## 🚀 IF YOU PROCEED: NEXT STEPS
1. **Step 1:** [Specific validation step]
2. **Step 2:** [MVP experiment]
3. **Step 3:** [Key metric to track]

---

*End of Analysis*"""

def analyze_idea(api_key, idea):
    url = "https://api.groq.com/openai/v1/chat/completions"
    
    headers = {
        "Authorization": f"Bearer {api_key}",
        "Content-Type": "application/json"
    }
    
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
    else:
        return f"Error: {response.status_code} - {response.text}"

def main():
    api_key = load_api_key()
    print("\n" + "="*55)
    print("       IDEA ANALYZER - Powered by Groq AI")
    print("="*55)
    print("\nShare your project idea below (or 'quit' to exit):\n")
    
    while True:
        print("-"*55)
        idea = input("> ")
        
        if idea.lower() in ['quit', 'exit', 'q']:
            print("\nGood luck with your ventures!\n")
            break
        
        if not idea.strip():
            print("Please share your project idea.\n")
            continue
        
        print("\nAnalyzing your idea...")
        print("-"*55)
        
        result = analyze_idea(api_key, idea)
        print(result)
        print("\n")

if __name__ == "__main__":
    main()
