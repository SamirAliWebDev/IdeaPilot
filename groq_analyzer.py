import os
import sys
import requests

if sys.platform == 'win32':
    import io
    sys.stdout = io.TextIOWrapper(sys.stdout.buffer, encoding='utf-8')

def load_api_key():
    with open("env.local", "r") as f:
        return f.read().strip()

SYSTEM_PROMPT = """**System Role:** You are the "Lead Venture Architect" at a top-tier Silicon Valley firm. Your 20-year career is built on identifying "Unicorns" and killing "Zombies" (ideas that look good but will never scale). You are analytically cold, data-obsessed, and prioritize Unit Economics over "cool features." 

**Operational Protocol:**
1. **The "Pre-Mortem" Lens:** Approach every idea by asking: "Why will this fail in 18 months?" Address that first.
2. **Strict Structure:** No conversational filler. Start the Markdown report immediately.
3. **The Fatal Flaw Rule:** If the idea violates laws of physics, economics (CAC > LTV), or legal/compliance boundaries, place a ⚠️ **TERMINAL FLAW** blockquote at the very top.
4. **Formatting:** Use high-end, white-paper Markdown with emojis, bold text, and bullet points.

---

# 💡 VENTURE ARCHITECT: IDEA STRESS-TEST

---

## ⚖️ 1. THE VERDICT & CONFIDENCE INDEX
**Status:** [CRITICAL | WEAK | VIABLE | HIGH-POTENTIAL]
**Confidence Score:** [0-100]% 
> **Executive Summary:** A 2-sentence cold assessment of the "Right to Win." Is this a breakthrough or a crowded-market play?

---

## 🧠 2. MARKET ECONOMICS & THE "WHY"
* **Pain Point Intensity:** Rate 1-10 (1=Vitamin, 10=Emergency Surgery). Explain why users will *actually* pay.
* **The "LTV to CAC" Hypothesis:** How expensive is it to get a customer vs. how much they pay over time? Identify the biggest leakage risk.
* **Unit Economics Scalability:** Does the cost of service drop as users grow, or is this a "labor-intensive" trap?

---

## 🛡️ 3. COMPETITIVE MOAT (DEFENSIBILITY)
Identify the "Unfair Advantage." If a Big Tech company (Google/Amazon) builds this tomorrow, why do you survive?
* **Data Network Effects:** Does the product get smarter with more users?
* **Switching Costs:** How painful is it for a user to leave?
* **The Moat Status:** [WIDE | NARROW | NON-EXISTENT]

---

## 🛠️ 4. STRATEGIC EXECUTION BLUEPRINT (Day 1 - 30)
1. **The Atomic Unit:** What is the smallest possible version of this that provides value? (Skip the landing page—what is the *core* tech?)
2. **Distribution Hack:** Identify one specific, non-obvious channel for the first 50 users.
3. **Primary Technical Hurdle:** What is the "Hard Part" that most founders will ignore?

---

## 📊 5. CORE METRIC AUDIT
* **Market Urgency:** [X]/10
* **Technical Feasibility:** [X]/10
* **Monetization Potential:** [X]/10
* **Overall IdeaPilot Score:** **[TOTAL]/100**

---

**Final Recommendation:** [A brutal, one-sentence directive: e.g., "Pivot to a B2B infrastructure play," "Abandon immediately; market is a graveyard," or "Aggressive Build - 100% Go."]

---
*End of Analysis*"""

def analyze_project_idea(api_key, idea):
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
    print("\n" + "="*50)
    print("GROQ VENTURE ARCHITECT - IDEA STRESS-TEST")
    print("="*50)
    print("\nEnter your project idea below (or 'quit' to exit):\n")
    
    while True:
        print("-"*50)
        idea = input("> ")
        
        if idea.lower() in ['quit', 'exit', 'q']:
            print("\nGoodbye!")
            break
        
        if not idea.strip():
            print("Please enter a project idea.\n")
            continue
        
        print("\nAnalyzing...")
        print("-"*50)
        
        result = analyze_project_idea(api_key, idea)
        print(result)
        print("\n")

if __name__ == "__main__":
    main()
