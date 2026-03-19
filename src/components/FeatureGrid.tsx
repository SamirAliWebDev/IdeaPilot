import { motion } from 'framer-motion';
import type { FC } from 'react';

const FeatureGrid: FC = () => {
  const features = [
    {
      title: "VC-Level Reasoning",
      description: "Get strategic feedback that mimics top-tier venture capitalists' due diligence process."
    },
    {
      title: "Market Viability",
      description: "Understand your idea's potential market size, competition, and growth trajectory."
    },
    {
      title: "Execution Blueprints",
      description: "Receive actionable roadmaps for turning validated ideas into reality."
    }
  ];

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
          <span className="text-[#948979] text-sm uppercase tracking-widest">Step 2</span>
          <h3 className="text-2xl md:text-3xl font-semibold text-[#DFD0B8] mt-2">Explore Features</h3>
        </motion.div>
        
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left column - text */}
          <motion.div 
            className="space-y-8 order-2 md:order-1"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-[#DFD0B8] leading-tight">
              Powerful Analysis Features
            </h2>
            <p className="text-xl md:text-2xl text-[#948979] leading-relaxed">
              Our AI-powered platform provides comprehensive analysis across multiple dimensions to validate your idea's potential.
            </p>
            <div className="space-y-6">
              {features.map((feature, index) => (
                <motion.div 
                  key={index} 
                  className="flex items-start gap-5"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <div className="w-2 h-2 bg-[#DFD0B8] rounded-full mt-3"></div>
                  <div>
                    <h3 className="text-2xl font-semibold text-[#DFD0B8] mb-2">{feature.title}</h3>
                    <p className="text-[#948979] text-lg">{feature.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
          
          {/* Right column - card with vertical bar */}
          <motion.div 
            className="order-1 md:order-2"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <div className="bg-[#393e46] rounded-2xl shadow-xl border border-[#948979]/20 overflow-hidden">
              {/* Vertical bar on the left */}
              <div className="flex">
                <div className="w-1.5 bg-[#DFD0B8]"></div>
                <div className="flex-1 p-8 space-y-6">
                  {/* Simulated card content with feature cards */}
                  <div className="space-y-4">
                    {features.map((feature, index) => (
                      <motion.div 
                        key={index} 
                        className="bg-[#222831] rounded-lg p-5 border border-[#948979]/20"
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.4, delay: index * 0.1 }}
                      >
                        <div className="flex items-center gap-3 mb-2">
                          <div className="w-8 h-8 bg-[#DFD0B8]/20 rounded-full flex items-center justify-center text-[#DFD0B8] text-sm">
                            {index + 1}
                          </div>
                          <h4 className="text-[#DFD0B8] font-semibold text-lg">{feature.title}</h4>
                        </div>
                        <p className="text-[#948979] text-base pl-11">{feature.description}</p>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default FeatureGrid;