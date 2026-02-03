"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ChevronDown, ChevronUp } from "lucide-react";

const FourSteps = () => {
  const [activeStep, setActiveStep] = useState(1);

  const steps = [
    {
      id: 1,
      title: "Elements",
      description: "We gather all the necessary elements and requirements for your project, ensuring we have a complete understanding of your needs and goals.",
    },
    {
      id: 2,
      title: "Strategy",
      description: "Our team develops a comprehensive strategy tailored to your specific needs, combining creative solutions with proven methodologies.",
    },
    {
      id: 3,
      title: "Concepts",
      description: "We create and refine concepts based on the strategy, presenting you with innovative solutions that align with your vision.",
    },
    {
      id: 4,
      title: "Launch & Optimize",
      description: "We launch your project and continuously optimize performance to ensure maximum impact and return on investment.",
    },
  ];

  return (
    <section id="four-steps" className="py-20 bg-dark-secondary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="text-4xl sm:text-5xl font-bold text-white mb-6"
          >
            Four Steps To
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-purple-600">
              Success
            </span>
          </motion.h2>
        </motion.div>

        {/* Steps Container */}
        <div className="max-w-4xl mx-auto">
          {steps.map((step, index) => (
            <motion.div
              key={step.id}
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="mb-4"
            >
              <motion.div
                className={`bg-dark-primary rounded-2xl border transition-all duration-300 cursor-pointer ${
                  activeStep === step.id
                    ? "border-purple-600 shadow-lg shadow-purple-600/20"
                    : "border-purple-900/20 hover:border-purple-600/50"
                }`}
                onClick={() => setActiveStep(step.id)}
              >
                <div className="p-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      {/* Step Number */}
                      <motion.div
                        className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg transition-all duration-300 ${
                          activeStep === step.id
                            ? "bg-gradient-to-r from-purple-600 to-purple-700 text-white"
                            : "bg-dark-secondary text-gray-400"
                        }`}
                      >
                        {step.id}
                      </motion.div>

                      {/* Step Title */}
                      <h3 className={`text-xl font-semibold transition-colors duration-300 ${
                        activeStep === step.id ? "text-purple-400" : "text-white"
                      }`}>
                        {step.title}
                      </h3>
                    </div>

                    {/* Arrow Icon */}
                    <motion.div
                      animate={{ rotate: activeStep === step.id ? 180 : 0 }}
                      transition={{ duration: 0.3 }}
                      className="text-gray-400"
                    >
                      {activeStep === step.id ? (
                        <ChevronUp className="w-5 h-5" />
                      ) : (
                        <ChevronDown className="w-5 h-5" />
                      )}
                    </motion.div>
                  </div>

                  {/* Step Description */}
                  {activeStep === step.id && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.3 }}
                      className="mt-4 pt-4 border-t border-purple-900/20"
                    >
                      <p className="text-gray-300 leading-relaxed">
                        {step.description}
                      </p>
                    </motion.div>
                  )}
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FourSteps;
