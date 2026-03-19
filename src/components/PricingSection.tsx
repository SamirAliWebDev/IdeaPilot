import { motion } from 'framer-motion';
import type { FC } from 'react';

const PricingSection: FC = () => {
  const plans = [
    {
      name: "Starter",
      price: "Free",
      description: "Perfect for trying out IdeaPilot",
      features: [
        "1 idea validation per month",
        "Basic AI analysis",
        "Email support"
      ],
      cta: "Get Started",
      highlighted: false
    },
    {
      name: "Pro",
      price: "$29",
      description: "For serious founders and teams",
      features: [
        "Unlimited idea validations",
        "Advanced AI analysis",
        "Priority support",
        "Export reports",
        "API access"
      ],
      cta: "Start Free Trial",
      highlighted: true
    },
    {
      name: "Enterprise",
      price: "$99",
      description: "For large teams and organizations",
      features: [
        "Everything in Pro",
        "Custom integrations",
        "Dedicated account manager",
        "SLA guarantee",
        "White-label options"
      ],
      cta: "Contact Sales",
      highlighted: false
    }
  ];

  return (
    <section id="pricing" className="min-h-auto py-12 sm:py-16 md:py-20 lg:py-24 px-4 sm:px-6 bg-[#222831]">
      <div className="max-w-6xl mx-auto">
        {/* Section heading */}
        <motion.div 
          className="text-center mb-10 sm:mb-12 lg:mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <span className="text-[#948979] text-xs sm:text-sm uppercase tracking-widest">Pricing</span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-[#DFD0B8] mt-3 mb-3 sm:mb-4">
            Simple, Transparent Pricing
          </h2>
          <p className="text-base sm:text-lg lg:text-xl text-[#948979] max-w-2xl mx-auto">
            Choose the plan that works for you. No hidden fees, no surprises.
          </p>
        </motion.div>
        
        {/* Pricing cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8 items-start sm:items-center">
          {plans.map((plan, index) => (
            <motion.div 
              key={index}
              className={`pricing-card relative rounded-xl sm:rounded-2xl p-5 sm:p-6 lg:p-8 border ${
                plan.highlighted 
                  ? 'bg-[#393e46] border-[#DFD0B8] shadow-lg shadow-[#DFD0B8]/20 sm:scale-105' 
                  : 'bg-[#393e46]/50 border-[#948979]/20'
              } transition-all duration-300 hover:border-[#DFD0B8]/50 hover:shadow-xl hover:shadow-[#DFD0B8]/10`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              whileHover={{ scale: plan.highlighted ? 1.07 : 1.02 }}
            >
              {plan.highlighted && (
                <motion.div 
                  className="absolute -top-3 sm:-top-4 left-1/2 transform -translate-x-1/2 bg-[#DFD0B8] text-[#222831] px-3 sm:px-4 py-1 rounded-full text-xs sm:text-sm font-semibold whitespace-nowrap"
                  initial={{ opacity: 0, y: -10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: 0.2 }}
                >
                  Most Popular
                </motion.div>
              )}
              
              <div className="text-center">
                <h3 className="text-xl sm:text-2xl font-semibold text-[#DFD0B8] mb-2">{plan.name}</h3>
                <p className="text-sm sm:text-base text-[#948979] mb-4 sm:mb-6">{plan.description}</p>
                
                <motion.div 
                  className="mb-6 sm:mb-8"
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.3 }}
                >
                  <span className="text-3xl sm:text-4xl font-bold text-[#DFD0B8]">{plan.price}</span>
                  {plan.price !== "Free" && <span className="text-[#948979]">/month</span>}
                </motion.div>
                
                <ul className="space-y-3 sm:space-y-4 mb-6 sm:mb-8 text-left">
                  {plan.features.map((feature, idx) => (
                    <motion.li 
                      key={idx} 
                      className="flex items-center gap-2 sm:gap-3 text-[#948979] text-sm sm:text-base"
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.3, delay: 0.4 + idx * 0.05 }}
                    >
                      <span className="w-4 h-4 sm:w-5 sm:h-5 bg-[#DFD0B8]/20 rounded-full flex items-center justify-center text-[#DFD0B8] text-xs flex-shrink-0">
                        &#10003;
                      </span>
                      {feature}
                    </motion.li>
                  ))}
                </ul>
                
                <motion.button 
                  className={`w-full py-3 sm:py-4 rounded-lg font-semibold transition-all duration-300 text-sm sm:text-base ${
                    plan.highlighted 
                      ? 'bg-[#DFD0B8] text-[#222831] hover:bg-[#E8DCC8]' 
                      : 'bg-transparent border border-[#DFD0B8] text-[#DFD0B8] hover:bg-[#DFD0B8]/10'
                  }`}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  {plan.cta}
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PricingSection;
