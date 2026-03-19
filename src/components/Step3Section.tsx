import { motion } from 'framer-motion';
import type { FC } from 'react';

const Step3Section: FC = () => {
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
          <span className="text-[#948979] text-sm uppercase tracking-widest">Step 3</span>
          <h3 className="text-2xl md:text-3xl font-semibold text-[#DFD0B8] mt-2">Start Your Journey</h3>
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
              Ready to Validate Your Idea?
            </h2>
            <p className="text-xl md:text-2xl text-[#948979] leading-relaxed">
              Join thousands of entrepreneurs who have transformed their ideas with our AI-powered validation platform.
            </p>
            <div className="space-y-4">
              {[
                "Get instant, actionable feedback",
                "Validate market potential instantly",
                "Receive VC-level insights"
              ].map((item, index) => (
                <motion.div 
                  key={index}
                  className="flex items-center gap-4 text-[#948979]"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                >
                  <div className="w-8 h-8 bg-[#DFD0B8]/20 rounded-full flex items-center justify-center text-[#DFD0B8]">
                    ✓
                  </div>
                  <span className="text-lg">{item}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
          
          {/* Right column - card */}
          <motion.div 
            className="bg-[#393e46] rounded-2xl p-10 shadow-xl border border-[#948979]/20 text-center"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            whileHover={{ scale: 1.02 }}
          >
            <motion.h4 
              className="text-3xl font-bold text-[#DFD0B8] mb-6"
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.2 }}
            >
              Get Started Today
            </motion.h4>
            <p className="text-[#948979] text-lg mb-8">
              Take the first step towards validating your idea with our AI-powered platform.
            </p>
            <motion.button 
              className="px-10 py-5 bg-[#DFD0B8] text-[#222831] font-semibold rounded-lg hover:bg-[#E8DCC8] transition-all duration-300 hover:shadow-lg hover:shadow-[#DFD0B8]/40 text-xl btn-glow"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Create Free Account
            </motion.button>
            <motion.p 
              className="text-[#948979] text-sm mt-4"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.3 }}
            >
              No credit card required
            </motion.p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Step3Section;