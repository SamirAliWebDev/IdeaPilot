import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

const Hero: React.FC = () => {
  const navigate = useNavigate();
  return (
    <section id="hero" className="relative min-h-[70vh] sm:min-h-[80vh] lg:min-h-[90vh] px-4 sm:px-6 overflow-hidden flex items-center justify-center pt-16 sm:pt-20 lg:pt-24">
      {/* Background gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#222831] via-[#393e46] to-[#222831] opacity-95"></div>
      
      {/* Decorative circles with animation */}
      <motion.div 
        className="absolute top-1/4 left-1/4 w-24 h-24 sm:w-40 sm:h-40 lg:w-64 lg:h-64 bg-[#948979]/10 rounded-full blur-3xl"
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, delay: 0.2 }}
      ></motion.div>
      <motion.div 
        className="absolute bottom-1/4 right-1/4 w-32 h-32 sm:w-56 sm:h-56 lg:w-96 lg:h-96 bg-[#DFD0B8]/5 rounded-full blur-3xl"
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, delay: 0.4 }}
      ></motion.div>
      
      <div className="relative z-10 max-w-6xl mx-auto text-center px-4 sm:px-6 lg:px-8">
        {/* Section heading */}
        <motion.div 
          className="mb-6 sm:mb-8 lg:mb-10"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className="text-[#948979] text-xs sm:text-sm lg:text-base uppercase tracking-widest">Welcome to</span>
        </motion.div>
        
        <motion.h1 
          className="text-3xl sm:text-4xl md:text-5xl lg:text-7xl xl:text-8xl 2xl:text-9xl font-bold text-[#DFD0B8] mb-6 sm:mb-8 lg:mb-10 leading-none tracking-tight"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
        >
          Your Project Idea, <br className="hidden sm:block" /> Stress-Tested by AI
        </motion.h1>
        
        <motion.p 
          className="text-base sm:text-lg md:text-xl lg:text-2xl xl:text-3xl 2xl:text-4xl text-[#948979] max-w-4xl mx-auto leading-relaxed mb-8 sm:mb-10 lg:mb-14"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
          We provide brutally honest VC-level audits to validate your idea's potential.
          Get detailed feedback on market viability, execution strategy, and more.
        </motion.p>
        
        <motion.button 
          className="px-6 py-3 sm:px-8 sm:py-4 lg:px-12 lg:py-6 bg-[#DFD0B8] text-[#222831] font-semibold rounded-lg sm:rounded-xl text-base sm:text-lg lg:text-xl xl:text-2xl hover:bg-[#E8DCC8] transition-all duration-300 hover:shadow-xl hover:shadow-[#DFD0B8]/40 shadow-lg"
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ 
            duration: 0.5, 
            delay: 0.4,
            type: "spring",
            stiffness: 300,
            damping: 20
          }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => navigate('/login')}
        >
          Validate Your Idea
        </motion.button>
      </div>
      
      {/* Decorative element */}
      <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#948979]/50 to-transparent"></div>
    </section>
  );
};

export default Hero;
