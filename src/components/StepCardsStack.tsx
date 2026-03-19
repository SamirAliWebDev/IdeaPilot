import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import type { FC } from 'react';

const StepCardsStack: FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"]
  });
  
  // Step 2 card animation
  const secondCardY = useTransform(scrollYProgress, [0, 0.25, 0.5, 0.75], [300, 100, 0, -50]);
  const secondCardOpacity = useTransform(scrollYProgress, [0, 0.15, 0.3], [0, 0, 1]);
  
  // Step 3 card animation
  const thirdCardY = useTransform(scrollYProgress, [0.3, 0.5, 0.75, 1], [300, 100, 0, -50]);
  const thirdCardOpacity = useTransform(scrollYProgress, [0.3, 0.45, 0.6], [0, 0, 1]);
  
  // Step 1 fades out as you scroll
  const firstCardOpacity = useTransform(scrollYProgress, [0, 0.5, 1], [1, 1, 0.2]);

  return (
    <section id="steps" className="min-h-[180vh] sm:min-h-[200vh] lg:min-h-[250vh] relative bg-[#222831]" ref={containerRef}>
      {/* Step 1 Card - Sticks in viewport when reached */}
      <div className="sticky top-16 sm:top-20 lg:top-24 h-[calc(100vh-4rem)] sm:h-[calc(100vh-5rem)] lg:h-[calc(100vh-8rem)] flex items-center justify-center px-4 sm:px-6">
        <motion.div 
          className="w-full max-w-5xl"
          style={{ opacity: firstCardOpacity }}
        >
          <motion.div 
            className="bg-[#393e46] rounded-2xl sm:rounded-3xl p-5 sm:p-8 md:p-12 lg:p-16 shadow-2xl border-2 border-[#948979]/30"
            initial={{ opacity: 0, scale: 0.9, y: 30 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ 
              duration: 0.6,
              type: "spring",
              stiffness: 200,
              damping: 25
            }}
          >
            <div className="text-center mb-6 sm:mb-8 lg:mb-10">
              <span className="text-[#948979] text-xs sm:text-sm lg:text-base uppercase tracking-widest">Step 1</span>
              <h3 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-semibold text-[#DFD0B8] mt-2">Enter Your Idea</h3>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 lg:gap-12 items-center">
              <div className="space-y-4 sm:space-y-6 lg:space-y-8 text-center md:text-left">
                <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl 2xl:text-7xl font-bold text-[#DFD0B8] leading-tight">
                  Ready to Stress-Test Your Idea?
                </h2>
                <p className="text-base sm:text-lg md:text-xl lg:text-2xl xl:text-3xl text-[#948979] leading-relaxed">
                  Paste your project idea below and receive a brutally honest VC-level audit.
                </p>
              </div>
              
              <div className="bg-[#222831] rounded-xl sm:rounded-2xl p-5 sm:p-6 lg:p-10 border-2 border-[#948979]/30">
                <textarea
                  rows={5}
                  className="w-full p-3 sm:p-4 lg:p-5 bg-[#393e46] border border-[#948979]/30 rounded-lg sm:rounded-xl resize-none focus:outline-none focus:ring-2 focus:ring-[#DFD0B8] text-[#DFD0B8] placeholder-[#948979]/70 text-base sm:text-lg lg:text-xl"
                  placeholder="Describe your project idea..."
                />
                <motion.button 
                  className="mt-4 sm:mt-6 w-full px-4 sm:px-6 lg:px-8 py-3 sm:py-4 lg:py-5 bg-[#DFD0B8] text-[#222831] font-semibold rounded-lg sm:rounded-xl hover:bg-[#E8DCC8] transition-colors text-base sm:text-lg lg:text-xl"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Validate My Idea
                </motion.button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
      
      {/* Step 2 Card - Slides up from below as user scrolls */}
      <motion.div 
        className="sticky top-16 sm:top-20 lg:top-24 h-[calc(100vh-4rem)] sm:h-[calc(100vh-5rem)] lg:h-[calc(100vh-8rem)] flex items-center justify-center px-4 sm:px-6 pointer-events-none"
        style={{ 
          y: secondCardY,
          opacity: secondCardOpacity
        }}
      >
        <motion.div 
          className="w-full max-w-5xl pointer-events-auto"
          initial={{ opacity: 0, scale: 0.9, y: 30 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ 
            duration: 0.6,
            type: "spring",
            stiffness: 200,
            damping: 25
          }}
        >
          <div className="bg-[#393e46] rounded-2xl sm:rounded-3xl p-5 sm:p-8 md:p-12 lg:p-16 shadow-3xl border-2 border-[#DFD0B8]/40">
            <div className="text-center mb-6 sm:mb-8 lg:mb-10">
              <span className="text-[#948979] text-xs sm:text-sm lg:text-base uppercase tracking-widest">Step 2</span>
              <h3 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-semibold text-[#DFD0B8] mt-2">Explore Features</h3>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 lg:gap-12 items-center">
              <div className="space-y-4 sm:space-y-6 lg:space-y-8 order-2 md:order-1 text-center md:text-left">
                <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl 2xl:text-7xl font-bold text-[#DFD0B8] leading-tight">
                  Powerful Analysis Features
                </h2>
                <div className="space-y-4 sm:space-y-5 lg:space-y-6">
                  {[
                    "VC-Level Reasoning & Market Viability",
                    "Execution Blueprints & Instant Feedback",
                    "Secure & Private Analysis"
                  ].map((feature, idx) => (
                    <div key={idx} className="flex items-center gap-3 sm:gap-4 text-[#948979]">
                      <div className="w-6 h-6 sm:w-7 sm:h-7 lg:w-8 lg:h-8 bg-[#DFD0B8]/20 rounded-full flex items-center justify-center text-[#DFD0B8] text-xs sm:text-sm flex-shrink-0">
                        &#10003;
                      </div>
                      <span className="text-sm sm:text-base lg:text-xl">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
              
              <div className="order-1 md:order-2">
                <div className="bg-[#222831] rounded-xl sm:rounded-2xl p-5 sm:p-6 lg:p-8 border-2 border-[#948979]/30">
                  <div className="flex items-center gap-3 sm:gap-4 lg:gap-5 mb-4 sm:mb-5 lg:mb-6">
                    <div className="w-12 h-12 sm:w-14 sm:h-14 lg:w-16 lg:h-16 bg-[#DFD0B8]/20 rounded-full flex items-center justify-center text-2xl sm:text-3xl flex-shrink-0">
                      &#128202;
                    </div>
                    <div>
                      <h4 className="text-[#DFD0B8] font-semibold text-base sm:text-lg lg:text-xl">AI-Powered Analysis</h4>
                      <p className="text-[#948979] text-sm sm:text-base">Get insights in seconds</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 sm:gap-4 lg:gap-5">
                    <div className="w-12 h-12 sm:w-14 sm:h-14 lg:w-16 lg:h-16 bg-[#DFD0B8]/20 rounded-full flex items-center justify-center text-2xl sm:text-3xl flex-shrink-0">
                      &#128640;
                    </div>
                    <div>
                      <h4 className="text-[#DFD0B8] font-semibold text-base sm:text-lg lg:text-xl">Instant Validation</h4>
                      <p className="text-[#948979] text-sm sm:text-base">No waiting for consultants</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
      
      {/* Step 3 Card - Slides up from below after Step 2 */}
      <motion.div 
        className="sticky top-16 sm:top-20 lg:top-24 h-[calc(100vh-4rem)] sm:h-[calc(100vh-5rem)] lg:h-[calc(100vh-8rem)] flex items-center justify-center px-4 sm:px-6 pointer-events-none"
        style={{ 
          y: thirdCardY,
          opacity: thirdCardOpacity
        }}
      >
        <motion.div 
          className="w-full max-w-5xl pointer-events-auto"
          initial={{ opacity: 0, scale: 0.9, y: 30 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ 
            duration: 0.6,
            type: "spring",
            stiffness: 200,
            damping: 25
          }}
        >
          <div className="bg-[#393e46] rounded-2xl sm:rounded-3xl p-5 sm:p-8 md:p-12 lg:p-16 shadow-4xl border-2 border-[#DFD0B8]/50">
            <div className="text-center mb-6 sm:mb-8 lg:mb-10">
              <span className="text-[#948979] text-xs sm:text-sm lg:text-base uppercase tracking-widest">Step 3</span>
              <h3 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-semibold text-[#DFD0B8] mt-2">Start Your Journey</h3>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 lg:gap-12 items-center">
              <div className="space-y-4 sm:space-y-6 lg:space-y-8 text-center md:text-left">
                <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl 2xl:text-7xl font-bold text-[#DFD0B8] leading-tight">
                  Ready to Validate Your Idea?
                </h2>
                <div className="space-y-4 sm:space-y-5 lg:space-y-6">
                  {[
                    "Get instant, actionable feedback",
                    "Validate market potential instantly",
                    "Receive VC-level insights"
                  ].map((item, idx) => (
                    <div key={idx} className="flex items-center gap-3 sm:gap-4 text-[#948979]">
                      <div className="w-6 h-6 sm:w-7 sm:h-7 lg:w-8 lg:h-8 bg-[#DFD0B8]/20 rounded-full flex items-center justify-center text-[#DFD0B8] text-xs sm:text-sm flex-shrink-0">
                        &#10003;
                      </div>
                      <span className="text-sm sm:text-base lg:text-xl">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
              
              <div className="text-center">
                <h4 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#DFD0B8] mb-4 sm:mb-5 lg:mb-6">Get Started Today</h4>
                <p className="text-[#948979] text-base sm:text-lg lg:text-xl mb-6 sm:mb-7 lg:mb-8">
                  Take the first step towards validating your idea with our AI-powered platform.
                </p>
                <motion.button 
                  className="px-6 sm:px-8 lg:px-14 py-3 sm:py-4 lg:py-6 bg-[#DFD0B8] text-[#222831] font-semibold rounded-lg sm:rounded-xl hover:bg-[#E8DCC8] transition-all duration-300 hover:shadow-xl hover:shadow-[#DFD0B8]/40 text-base sm:text-lg lg:text-2xl"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Create Free Account
                </motion.button>
                <p className="text-[#948979] text-sm sm:text-base lg:text-lg mt-3 sm:mt-4">No credit card required</p>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default StepCardsStack;
