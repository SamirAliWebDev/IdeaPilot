import { motion } from 'framer-motion';
import type { FC } from 'react';

const DetailedFeaturesSection: FC = () => {
  const features = [
    {
      icon: "\uD83C\uDFAF",
      title: "VC-Level Analysis",
      description: "Get the same rigorous analysis that top venture capitalists perform on startup ideas."
    },
    {
      icon: "\uD83D\uDCCA",
      title: "Market Validation",
      description: "Understand market size, competition, and growth potential with AI-powered insights."
    },
    {
      icon: "\uD83D\uDCCB",
      title: "Execution Blueprints",
      description: "Receive detailed roadmaps for turning your validated idea into a successful business."
    },
    {
      icon: "\u26A1",
      title: "Instant Feedback",
      description: "Get comprehensive analysis in seconds, not weeks. No waiting for consultants."
    },
    {
      icon: "\uD83D\uDD12",
      title: "Secure & Private",
      description: "Your ideas are encrypted and never shared with third parties."
    },
    {
      icon: "\uD83D\uDCC8",
      title: "Continuous Improvement",
      description: "Track how your idea evolves as you make changes and get updated analysis."
    }
  ];

  return (
    <section id="features" className="min-h-auto py-12 sm:py-16 md:py-20 lg:py-24 px-4 sm:px-6 bg-[#222831]">
      <div className="max-w-6xl mx-auto">
        {/* Section heading */}
        <motion.div 
          className="text-center mb-10 sm:mb-12 lg:mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <span className="text-[#948979] text-xs sm:text-sm uppercase tracking-widest">Features</span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-[#DFD0B8] mt-3 mb-3 sm:mb-4">
            What You Get
          </h2>
          <p className="text-base sm:text-lg lg:text-xl text-[#948979] max-w-2xl mx-auto">
            Powerful features designed to give you the insights you need to validate and build your idea.
          </p>
        </motion.div>
        
        {/* Features grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
          {features.map((feature, index) => (
            <motion.div 
              key={index}
              className="feature-card bg-[#393e46] rounded-xl sm:rounded-2xl p-5 sm:p-6 lg:p-8 border border-[#948979]/20 hover:border-[#DFD0B8]/50 transition-all duration-500 hover:shadow-xl hover:shadow-[#DFD0B8]/15 group hover:bg-gradient-to-br hover:from-[#393e46] hover:to-[#2d3139]"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ scale: 1.02 }}
            >
              <div className="w-10 h-10 sm:w-12 sm:h-12 lg:w-14 lg:h-14 bg-[#222831] rounded-lg sm:rounded-xl flex items-center justify-center text-2xl sm:text-3xl mb-4 sm:mb-5 group-hover:scale-110 transition-transform duration-300">
                {feature.icon}
              </div>
              <h3 className="text-lg sm:text-xl font-semibold text-[#DFD0B8] mb-2 sm:mb-3 group-hover:text-[#E8DCC8] transition-colors">
                {feature.title}
              </h3>
              <p className="text-sm sm:text-base text-[#948979] leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default DetailedFeaturesSection;
