import { motion } from 'framer-motion';
import { Lightbulb, Sparkles, Loader2, Save } from 'lucide-react';
import { useState } from 'react';
import ReactMarkdown from 'react-markdown';

const GROQ_API_KEY = import.meta.env.VITE_GROQ_API_KEY;

const SYSTEM_PROMPT = `You are a seasoned startup advisor with 15+ years of experience helping founders validate their business ideas. Your approach is balanced: honest but constructive, critical but encouraging when warranted.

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

*End of Analysis*`;

const ValidateIdeas: React.FC = () => {
  const [idea, setIdea] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [showChat, setShowChat] = useState(false);
  const [chatMessages, setChatMessages] = useState<{ role: 'user' | 'ai'; content: string }[]>([]);
  const [currentAIResponse, setCurrentAIResponse] = useState('');
  const [savedNotification, setSavedNotification] = useState(false);

  const saveReport = (ideaText: string, analysis: string): string => {
    const reportId = `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
    
    const report = {
      id: reportId,
      idea: ideaText,
      analysis: analysis,
      timestamp: new Date().toISOString()
    };
    
    const existingReports = JSON.parse(localStorage.getItem('savedReports') || '[]');
    const updatedReports = [report, ...existingReports];
    localStorage.setItem('savedReports', JSON.stringify(updatedReports));
    
    setSavedNotification(true);
    setTimeout(() => setSavedNotification(false), 2000);
    
    return reportId;
  };

  const handleSave = (ideaText: string, analysis: string) => {
    saveReport(ideaText, analysis);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!idea.trim()) return;

    setChatMessages(prev => [...prev, { role: 'user' as const, content: idea }]);
    setShowChat(true);
    setIsAnalyzing(true);

    try {
      // Call Groq API directly
      const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${GROQ_API_KEY}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          model: 'llama-3.3-70b-versatile',
          messages: [
            { role: 'system', content: SYSTEM_PROMPT },
            { role: 'user', content: idea }
          ],
          temperature: 0.7,
          max_tokens: 2048
        })
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(`Groq API error: ${response.status} - ${errorData.error || response.statusText}`);
      }

      const data = await response.json();
      const aiReport = data.choices[0].message.content;

      let currentIndex = 0;
      const typeInterval = setInterval(() => {
        if (currentIndex < aiReport.length) {
          setCurrentAIResponse(aiReport.slice(0, currentIndex + 1));
          currentIndex++;
        } else {
          clearInterval(typeInterval);
          setIsAnalyzing(false);
          setChatMessages(prev => [...prev, { role: 'ai' as const, content: aiReport }]);
          setCurrentAIResponse('');
        }
      }, 15);
    } catch (error: unknown) {
      console.error('Error calling Groq API:', error);
      setIsAnalyzing(false);
      const errorMessage = error instanceof Error ? error.message : 'Unknown error';
      setChatMessages([
        { role: 'user', content: idea },
        { role: 'ai', content: `Error: Could not connect to Groq API. Please check your API key and network connection.\n\nDetails: ${errorMessage}` }
      ]);
    }
  };

  const handleNewValidation = () => {
    setIdea('');
    setShowChat(false);
    setChatMessages([]);
    setCurrentAIResponse('');
  };

  return (
    <div className="h-screen overflow-y-auto bg-[#222831] flex flex-col items-center justify-center p-4 sm:p-8">
      {!showChat ? (
        // Initial View - Heading and Input Box
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="w-full max-w-5xl mx-auto"
        >
          {/* Big Centered Header Section */}
          <div className="text-center mb-10 sm:mb-16">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-[#DFD0B8] mb-6 sm:mb-8 leading-tight">
                Validate Your Business Idea
              </h1>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="flex items-center justify-center gap-4 mb-6 sm:mb-8"
            >
              <div className="h-0.5 sm:h-1 w-12 sm:w-20 bg-[#DFD0B8] rounded-full"></div>
              <Sparkles className="h-5 w-5 sm:h-6 sm:w-6 text-[#DFD0B8]" />
              <div className="h-0.5 sm:h-1 w-12 sm:w-20 bg-[#DFD0B8] rounded-full"></div>
            </motion.div>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="text-base sm:text-lg md:text-xl lg:text-2xl text-[#948979] max-w-2xl mx-auto px-4"
            >
              Get an AI-powered VC-level audit for your idea.
            </motion.p>
          </div>

          {/* Big Input Box */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="w-full"
          >
            <div className="w-full bg-[#393e46]/95 rounded-3xl p-6 sm:p-10 md:p-14 shadow-xl border border-[#948979]/20">
              <form onSubmit={handleSubmit} className="space-y-8">
                <div className="w-full">
                  <label className="flex items-center gap-3 text-[#DFD0B8] font-medium mb-4 sm:mb-6 text-lg sm:text-xl md:text-2xl">
                    <Lightbulb className="h-5 w-5 sm:h-6 sm:w-6 md:h-7 md:w-7 text-[#DFD0B8]" />
                    Describe Your Business Idea
                  </label>
                  <textarea
                    value={idea}
                    onChange={(e) => setIdea(e.target.value)}
                    placeholder="E.g., An AI-powered platform that helps remote teams collaborate more effectively..."
                    rows={10}
                    className="w-full h-64 sm:h-72 md:h-80 lg:h-96 px-6 py-6 sm:px-8 sm:py-8 bg-[#222831] border-2 border-[#948979]/30 rounded-2xl text-[#DFD0B8] placeholder-[#948979] text-base sm:text-lg md:text-xl focus:outline-none focus:border-[#DFD0B8] focus:ring-4 focus:ring-[#DFD0B8]/30 transition-all resize-none shadow-inner"
                  />
                </div>

                <div className="flex justify-center">
                  <motion.button
                    type="submit"
                    disabled={!idea.trim() || isAnalyzing}
                    className="flex items-center justify-center gap-3 px-12 py-5 sm:px-16 sm:py-6 bg-[#DFD0B8] text-[#222831] font-semibold rounded-2xl text-lg sm:text-xl md:text-2xl hover:bg-[#E8DCC8] transition-all duration-300 hover:shadow-xl hover:shadow-[#DFD0B8]/40 shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    {isAnalyzing ? (
                      <>
                        <Loader2 className="h-5 w-5 sm:h-6 sm:w-6 animate-spin" />
                        Analyzing...
                      </>
                    ) : (
                      <>
                        <Sparkles className="h-5 w-5 sm:h-6 sm:w-6" />
                        Validate My Idea
                      </>
                    )}
                  </motion.button>
                </div>
              </form>
            </div>
          </motion.div>
        </motion.div>
      ) : (
        // Chat Interface View
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="w-full max-w-5xl mx-auto h-full min-h-[70vh] flex flex-col"
        >
          {/* Chat Header */}
          <div className="flex items-center justify-between mb-6 pb-4 border-b border-[#948979]/30">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-[#DFD0B8]/20 rounded-full flex items-center justify-center">
                <Sparkles className="h-5 w-5 text-[#DFD0B8]" />
              </div>
              <div>
                <h2 className="text-[#DFD0B8] font-semibold">AI Auditor</h2>
                <p className="text-xs text-[#948979]">VC-Level Analysis</p>
              </div>
            </div>
            <button
              onClick={handleNewValidation}
              className="flex items-center gap-2 px-4 py-2 bg-[#393e46] text-[#DFD0B8] rounded-xl hover:bg-[#948979]/30 transition-colors text-sm"
            >
              <Lightbulb className="h-4 w-4" />
              New Validation
            </button>
          </div>

          {/* Chat Messages */}
          <div className="flex-1 overflow-y-auto space-y-6 pb-8">
            {chatMessages.map((message, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
                className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div className={`max-w-[80%] ${message.role === 'user' ? 'order-2' : ''}`}>
                  {message.role === 'user' ? (
                    <div className="bg-[#DFD0B8] text-[#222831] px-5 py-4 rounded-2xl rounded-br-sm shadow-md">
                      <p className="text-base">{message.content}</p>
                    </div>
                  ) : (
                    <div className="bg-[#393e46] text-[#DFD0B8] px-5 py-4 rounded-2xl rounded-bl-sm border border-[#948979]/20 shadow-md overflow-x-auto">
                      <div className="prose prose-invert prose-sm max-w-none">
                        <ReactMarkdown>
                          {message.content}
                        </ReactMarkdown>
                      </div>
                      <div className="mt-4 flex justify-end">
                        <button
                          onClick={() => handleSave(
                            chatMessages[0]?.content || '',
                            message.content
                          )}
                          className="flex items-center gap-2 px-4 py-2 bg-[#DFD0B8] text-[#222831] rounded-xl text-sm font-medium hover:bg-[#E8DCC8] transition-colors"
                        >
                          <Save className="h-4 w-4" />
                          Save Report
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </motion.div>
            ))}

            {/* AI Typing Indicator */}
            {isAnalyzing && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex justify-start"
              >
                <div className="bg-[#393e46] text-[#DFD0B8] px-5 py-4 rounded-2xl rounded-bl-sm border border-[#948979]/20 shadow-md">
                  <div className="flex gap-1">
                    <span className="w-2 h-2 bg-[#DFD0B8] rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></span>
                    <span className="w-2 h-2 bg-[#DFD0B8] rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></span>
                    <span className="w-2 h-2 bg-[#DFD0B8] rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></span>
                  </div>
                </div>
              </motion.div>
            )}

            {/* Current AI Response (Typing) */}
            {currentAIResponse && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex justify-start"
              >
                <div className="bg-[#393e46] text-[#DFD0B8] px-5 py-4 rounded-2xl rounded-bl-sm border border-[#948979]/20 shadow-md max-w-[80%]">
                  <div className="prose prose-invert prose-sm max-w-none">
                    <ReactMarkdown>
                      {currentAIResponse}
                    </ReactMarkdown>
                  </div>
                </div>
              </motion.div>
            )}
          </div>
        </motion.div>
      )}

      {/* Saved Notification Toast */}
      {savedNotification && (
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 50 }}
          className="fixed bottom-6 right-6 z-50"
        >
          <div className="flex items-center gap-3 px-5 py-3 bg-[#393e46] text-[#DFD0B8] rounded-2xl shadow-xl border border-[#948979]/20">
            <div className="w-8 h-8 bg-green-500/20 rounded-full flex items-center justify-center">
              <svg className="w-4 h-4 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <span>Report saved successfully!</span>
          </div>
        </motion.div>
      )}
    </div>
  );
};

export default ValidateIdeas;
