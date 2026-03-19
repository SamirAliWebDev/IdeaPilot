import { motion } from 'framer-motion';
import type { FC } from 'react';

const Footer: FC = () => {
  return (
    <footer className="bg-[#222831] border-t border-[#948979]/20 py-8 sm:py-10 lg:py-12 text-center">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <motion.div 
          className="flex flex-col md:flex-row justify-between items-center gap-4 sm:gap-6"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          {/* Logo and tagline */}
          <motion.div 
            className="flex items-center gap-2 sm:gap-3"
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.2 }}
          >
            <div className="w-8 h-8 sm:w-10 sm:h-10 bg-[#393e46] rounded-full flex items-center justify-center">
              <span className="text-[#DFD0B8] text-base sm:text-lg">I</span>
            </div>
            <span className="text-lg sm:text-xl font-semibold text-[#DFD0B8]">IdeaPilot</span>
          </motion.div>
          
          {/* Navigation */}
          <nav className="flex flex-wrap justify-center gap-3 sm:gap-5 md:gap-6 lg:gap-8 text-[#948979] text-sm sm:text-base">
            {["About", "Features", "Pricing", "Contact"].map((item, index) => (
              <motion.a 
                key={index}
                href="#" 
                className="hover:text-[#DFD0B8] transition-colors"
                whileHover={{ scale: 1.1 }}
                transition={{ duration: 0.2 }}
              >
                {item}
              </motion.a>
            ))}
          </nav>
          
          {/* Copyright */}
          <motion.p 
            className="text-[#948979] text-xs sm:text-sm"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.2 }}
          >
            &copy; {new Date().getFullYear()} IdeaPilot. All rights reserved.
          </motion.p>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
