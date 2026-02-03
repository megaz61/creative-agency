"use client";

import { motion } from "framer-motion";
import { Users, DollarSign, Headphones, Shield } from "lucide-react";
import Image from "next/image";

const WhyWorkWithUs = () => {
  const benefits = [
    {
      icon: Users,
      title: "Expert Team",
      description: "Our team consists of experienced professionals who are experts in their respective fields.",
      color: "from-purple-600 to-purple-700",
    },
    {
      icon: DollarSign,
      title: "Cost-effective Solutions",
      description: "We provide high-quality services at competitive prices that fit your budget.",
      color: "from-purple-500 to-purple-600",
    },
    {
      icon: Headphones,
      title: "Real-time Support",
      description: "Our support team is available 24/7 to assist you with any questions or concerns.",
      color: "from-purple-700 to-purple-800",
    },
    {
      icon: Shield,
      title: "Ongoing Support",
      description: "We provide continuous support and maintenance to ensure your success.",
      color: "from-purple-400 to-purple-500",
    },
  ];

  return (
    <section id="why-work-with-us" className="py-20 bg-dark-primary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content - Text */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
              className="text-4xl sm:text-5xl font-bold text-white mb-6"
            >
              The Worth
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-purple-600">
                Work With Us
              </span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              viewport={{ once: true }}
              className="text-lg text-gray-300 mb-12 leading-relaxed"
            >
              We are committed to delivering exceptional results that exceed your expectations. Our approach combines creativity, expertise, and dedication to ensure your success.
            </motion.p>

            {/* Benefits Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {benefits.map((benefit, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.4 + index * 0.1 }}
                  viewport={{ once: true }}
                  whileHover={{ y: -5 }}
                  className="group"
                >
                  <div className="bg-dark-secondary rounded-xl p-6 border border-purple-900/20 hover:border-purple-600/50 transition-all duration-300">
                    {/* Icon */}
                    <motion.div
                      whileHover={{ scale: 1.1 }}
                      transition={{ duration: 0.3 }}
                      className={`w-12 h-12 bg-gradient-to-r ${benefit.color} rounded-xl flex items-center justify-center mb-4 group-hover:shadow-lg transition-shadow duration-300`}
                    >
                      <benefit.icon className="w-6 h-6 text-white" />
                    </motion.div>

                    {/* Content */}
                    <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-purple-400 transition-colors duration-200">
                      {benefit.title}
                    </h3>
                    <p className="text-gray-400 text-sm leading-relaxed">
                      {benefit.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right Content - Image */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="relative">
              <Image
                src="/assets/b7611dbf9e5145c2adfd32560dacd7c66e79dec8.jpg"
                alt="Team collaborating"
                width={600}
                height={500}
                className="rounded-2xl shadow-2xl"
              />
              
              {/* Floating Elements */}
              <motion.div
                animate={{ y: [0, -15, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                className="absolute top-10 right-10 w-20 h-20 bg-purple-600/20 rounded-full blur-xl"
              ></motion.div>
              
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                className="absolute bottom-10 left-10 w-32 h-32 bg-purple-800/10 rounded-full blur-2xl"
              ></motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default WhyWorkWithUs;
