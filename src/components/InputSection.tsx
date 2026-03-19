import { motion } from 'framer-motion';
import type { FC } from 'react';

const InputSection: FC = () => {
  return (
    <section className="min-h-[85vh] px-6 bg-[#222831] flex items-center justify-center pt-24">
      <div className="max-w-6xl mx-auto w-full">
        {/* Section heading */}
        <motion.div 
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <span className="text-[#948979] text-sm uppercase tracking-widest">Step 1</span>
          <h3 className="text-2xl md:text-3xl font-semibold text-[#DFD0B8] mt-2">Enter Your Idea</h3>
        </motion.div>
        
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left column - text */}
          <motion.div 
            className="space-y-8"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-[#DFD0B8] leading-tight">
              Ready to Stress-Test Your Idea?
            </h2>
            <p className="text-xl md:text-2xl text-[#948979] leading-relaxed">
              Paste your project idea below and receive a brutally honest VC-level audit. Our AI analyzes market viability, execution strategy, and competitive positioning.
            </p>
            <div className="flex items-center gap-3 text-[#948979]">
              <span className="w-12 h-px bg-[#948979]/50"></span>
              <span className="text-base">Get actionable insights in seconds</span>
            </div>
          </motion.div>
          
          {/* Right column - card */}
          <motion.div 
            className="bg-[#393e46] rounded-2xl p-10 shadow-xl border border-[#948979]/20"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            whileHover={{ scale: 1.02 }}
          >
            <div className="space-y-6">
              <textarea
                rows={8}
                className="w-full p-4 bg-[#222831] border border-[#948979]/30 rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-[#DFD0B8] text-[#DFD0B8] placeholder-[#948979]/70 text-lg"
                placeholder="Describe your project idea in detail..."
              />
              <button className="w-full px-8 py-5 bg-[#DFD0B8] text-[#222831] font-semibold rounded-lg hover:bg-[#E8DCC8] transition-colors text-xl">
                Validate My Idea
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default InputSection;