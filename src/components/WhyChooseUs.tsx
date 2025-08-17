import React from 'react';
import { motion } from 'framer-motion';
import { 
  BarChart3, 
  Palette, 
  Clock, 
  Shield, 
  Zap, 
  Users,
  Target,
  TrendingUp
} from 'lucide-react';

const WhyChooseUs: React.FC = () => {
  const usps = [
    {
      icon: BarChart3,
      title: 'Data-Driven Strategies',
      description: 'Every decision is backed by comprehensive analytics and real-time data insights.',
      color: 'from-blue-500 to-cyan-500',
      features: ['Advanced Analytics', 'A/B Testing', 'Performance Tracking', 'ROI Optimization']
    },
    {
      icon: Palette,
      title: 'Creative Branding',
      description: 'Stand out from the crowd with unique, memorable brand experiences.',
      color: 'from-purple-500 to-pink-500',
      features: ['Visual Identity', 'Brand Strategy', 'Creative Direction', 'Storytelling']
    },
    {
      icon: Clock,
      title: '90-Day Growth Plans',
      description: 'Fast-track your success with our proven, results-focused methodology.',
      color: 'from-green-500 to-emerald-500',
      features: ['Quick Wins', 'Milestone Tracking', 'Regular Reviews', 'Agile Execution']
    },
    {
      icon: Shield,
      title: 'Proven Results',
      description: 'Track record of delivering exceptional ROI and measurable business growth.',
      color: 'from-orange-500 to-red-500',
      features: ['Success Metrics', 'Case Studies', 'Client Testimonials', 'Performance Guarantees']
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <section className="section-padding bg-dark-900">
      <div className="container-custom">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-6xl font-bold mb-6">
            Why Choose
            <span className="block gradient-text">DigitalAgency?</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            We're not just another marketing agency. We're your strategic partner 
            in digital growth, combining creativity with data-driven precision.
          </p>
        </motion.div>

        {/* USPs Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20"
        >
          {usps.map((usp, index) => (
            <motion.div
              key={usp.title}
              variants={cardVariants}
              whileHover={{ y: -10 }}
              className="group relative"
            >
              <div className="glass-effect rounded-2xl p-8 h-full card-hover">
                {/* Icon */}
                <motion.div
                  whileHover={{ rotate: 360, scale: 1.1 }}
                  transition={{ duration: 0.6 }}
                  className={`w-20 h-20 bg-gradient-to-r ${usp.color} rounded-2xl flex items-center justify-center mb-6 group-hover:shadow-2xl transition-shadow duration-300`}
                >
                  <usp.icon size={40} className="text-white" />
                </motion.div>

                {/* Content */}
                <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-primary-400 transition-colors duration-300">
                  {usp.title}
                </h3>
                
                <p className="text-gray-300 mb-6 leading-relaxed">
                  {usp.description}
                </p>

                {/* Features */}
                <ul className="space-y-3">
                  {usp.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center text-gray-400">
                      <div className={`w-2 h-2 bg-gradient-to-r ${usp.color} rounded-full mr-3`} />
                      {feature}
                    </li>
                  ))}
                </ul>

                {/* Hover Effect Border */}
                <div className={`absolute inset-0 bg-gradient-to-r ${usp.color} rounded-2xl opacity-0 group-hover:opacity-20 transition-opacity duration-300 -z-10 blur-xl`} />
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Additional Benefits */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20"
        >
          {[
            {
              icon: Zap,
              title: 'Lightning Fast',
              description: 'Get results in weeks, not months. Our agile approach ensures rapid execution.',
              color: 'from-yellow-500 to-orange-500'
            },
            {
              icon: Users,
              title: 'Expert Team',
              description: 'Work with certified professionals who live and breathe digital marketing.',
              color: 'from-indigo-500 to-purple-500'
            },
            {
              icon: TrendingUp,
              title: 'Continuous Growth',
              description: 'We don\'t just launch campaigns, we build sustainable growth engines.',
              color: 'from-teal-500 to-green-500'
            }
          ].map((benefit, index) => (
            <motion.div
              key={benefit.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 + index * 0.1 }}
              whileHover={{ y: -5 }}
              className="text-center group"
            >
              <motion.div
                whileHover={{ scale: 1.1 }}
                className={`w-16 h-16 bg-gradient-to-r ${benefit.color} rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:shadow-2xl transition-shadow duration-300`}
              >
                <benefit.icon size={32} className="text-white" />
              </motion.div>
              <h4 className="text-xl font-bold text-white mb-4 group-hover:text-primary-400 transition-colors duration-300">
                {benefit.title}
              </h4>
              <p className="text-gray-300 leading-relaxed">{benefit.description}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-center"
        >
          <div className="glass-effect rounded-2xl p-12 max-w-4xl mx-auto">
            <h3 className="text-3xl md:text-4xl font-bold mb-6">
              Ready to Experience the
              <span className="block gradient-text">DigitalAgency Difference?</span>
            </h3>
            <p className="text-xl text-gray-300 mb-8">
              Join hundreds of satisfied clients who've transformed their digital presence with us.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="btn-primary"
              >
                Start Your Journey
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="btn-secondary"
              >
                Download Our Process Guide
              </motion.button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default WhyChooseUs; 