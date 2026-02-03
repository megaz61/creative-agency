"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ChevronDown, ChevronUp } from "lucide-react";

const FAQ = () => {
  const [activeFAQ, setActiveFAQ] = useState(0);

  const faqs = [
    {
      question: "What services do you offer?",
      answer: "We offer a comprehensive range of digital services including brand identity design, digital marketing, content creation, video development, web development, and strategic consulting. Our team works closely with clients to deliver customized solutions that meet their specific needs.",
    },
    {
      question: "How long does a typical project take?",
      answer: "Project timelines vary depending on the scope and complexity. A simple website might take 4-6 weeks, while a comprehensive digital marketing campaign could take 2-3 months. We provide detailed timelines during the initial consultation and keep you updated throughout the process.",
    },
    {
      question: "What is your pricing structure?",
      answer: "Our pricing is project-based and depends on various factors including scope, timeline, and complexity. We offer flexible pricing options to accommodate different budgets. Contact us for a free consultation and customized quote based on your specific requirements.",
    },
    {
      question: "Do you provide ongoing support?",
      answer: "Yes, we provide comprehensive ongoing support and maintenance services. This includes regular updates, security monitoring, performance optimization, and technical support. We offer various support packages to suit different needs and budgets.",
    },
    {
      question: "Can you work with our existing team?",
      answer: "Absolutely! We have extensive experience collaborating with in-house teams. Whether you need us to lead a project, provide specialized expertise, or work alongside your team, we can adapt our approach to complement your existing workflows and processes.",
    },
  ];

  return (
    <section id="faq" className="py-20 bg-dark-secondary">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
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
            Frequently
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-purple-600">
              Asked
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            viewport={{ once: true }}
            className="text-lg text-gray-300 max-w-2xl mx-auto leading-relaxed"
          >
            Find answers to common questions about our services, process, and how we can help your business grow.
          </motion.p>
        </motion.div>

        {/* FAQ Items */}
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <motion.div
                className={`bg-dark-primary rounded-2xl border transition-all duration-300 cursor-pointer ${
                  activeFAQ === index
                    ? "border-purple-600 shadow-lg shadow-purple-600/20"
                    : "border-purple-900/20 hover:border-purple-600/50"
                }`}
                onClick={() => setActiveFAQ(activeFAQ === index ? -1 : index)}
              >
                <div className="p-6">
                  <div className="flex items-center justify-between">
                    <h3 className={`text-lg font-semibold pr-4 transition-colors duration-300 ${
                      activeFAQ === index ? "text-purple-400" : "text-white"
                    }`}>
                      {faq.question}
                    </h3>

                    {/* Arrow Icon */}
                    <motion.div
                      animate={{ rotate: activeFAQ === index ? 180 : 0 }}
                      transition={{ duration: 0.3 }}
                      className="flex-shrink-0 text-gray-400"
                    >
                      {activeFAQ === index ? (
                        <ChevronUp className="w-5 h-5" />
                      ) : (
                        <ChevronDown className="w-5 h-5" />
                      )}
                    </motion.div>
                  </div>

                  {/* FAQ Answer */}
                  {activeFAQ === index && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.3 }}
                      className="mt-4 pt-4 border-t border-purple-900/20"
                    >
                      <p className="text-gray-300 leading-relaxed">
                        {faq.answer}
                      </p>
                    </motion.div>
                  )}
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>

        {/* CTA Button */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <motion.button
            whileHover={{ scale: 1.05, boxShadow: "0 10px 25px rgba(139, 92, 246, 0.3)" }}
            whileTap={{ scale: 0.95 }}
            className="bg-gradient-to-r from-purple-600 to-purple-700 text-white px-8 py-4 rounded-full font-semibold shadow-lg hover:shadow-xl transition-all duration-300"
            onClick={() => window.location.href = '/coming-soon'}
          >
            Contact Us
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default FAQ;
