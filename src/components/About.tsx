import React from 'react';
import { motion } from 'framer-motion';
import { Award, Users, Target, Heart } from 'lucide-react';

const About: React.FC = () => {
  const values = [
    {
      icon: Target,
      title: 'Results-Driven',
      description: 'We focus on measurable outcomes and ROI for every campaign.'
    },
    {
      icon: Users,
      title: 'Community-First',
      description: 'Building authentic connections between brands and their audiences.'
    },
    {
      icon: Heart,
      title: 'Creative Excellence',
      description: 'Pushing boundaries with innovative strategies and stunning designs.'
    },
    {
      icon: Award,
      title: 'Trust & Transparency',
      description: 'Honest communication and clear reporting on all projects.'
    }
  ];

  return (
    <section id="about" className="section-padding bg-dark-900">
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left Column - Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-md border border-white/20 rounded-full px-4 py-2 mb-6"
            >
              <span className="text-sm font-medium text-primary-400">Est. 2020</span>
            </motion.div>

            {/* Main Heading */}
            <h2 className="text-4xl md:text-6xl font-bold mb-6">
              We're Not Just Another
              <span className="block gradient-text">Marketing Agency</span>
            </h2>

            {/* Story */}
            <div className="space-y-6 text-lg text-gray-300 leading-relaxed">
              <p>
                Founded by a team of digital natives who grew up with the internet, 
                we understand the ever-evolving landscape of digital marketing like no other.
              </p>
              <p>
                Our journey began with a simple belief: that great marketing should feel 
                like a conversation between friends, not a sales pitch. We've helped 
                hundreds of brands find their voice and connect with their audience in 
                meaningful ways.
              </p>
              <p>
                Today, we're proud to be trusted partners for businesses of all sizes, 
                from startups to Fortune 500 companies, helping them navigate the digital 
                world with confidence and creativity.
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-8 mt-12">
              {[
                { number: '4+', label: 'Years Experience' },
                { number: '200+', label: 'Projects Completed' },
                { number: '95%', label: 'Client Retention' },
                { number: '24/7', label: 'Support Available' }
              ].map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.4 + index * 0.1 }}
                  className="text-center"
                >
                  <div className="text-3xl font-bold gradient-text mb-2">
                    {stat.number}
                  </div>
                  <div className="text-gray-400 text-sm font-medium">
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right Column - Visual Elements */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            {/* Main Image Container */}
            <div className="relative">
              {/* Background Gradient */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary-500/20 to-secondary-500/20 rounded-3xl blur-3xl" />
              
              {/* Main Image Placeholder */}
              <div className="relative glass-effect rounded-3xl p-8 text-center">
                <div className="w-64 h-64 mx-auto bg-gradient-to-br from-primary-500 to-secondary-500 rounded-2xl flex items-center justify-center mb-6">
                  <span className="text-6xl font-bold text-white">👨‍💼</span>
                </div>
                <h3 className="text-2xl font-bold text-white mb-2">Alex Chen</h3>
                <p className="text-primary-400 font-medium">Founder & CEO</p>
                <p className="text-gray-300 mt-4">
                  "We believe in the power of authentic connections and data-driven creativity."
                </p>
              </div>

              {/* Floating Elements */}
              <motion.div
                animate={{ y: [0, -20, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -top-4 -right-4 w-20 h-20 bg-gradient-to-r from-green-500 to-emerald-500 rounded-2xl flex items-center justify-center shadow-2xl"
              >
                <span className="text-2xl">🚀</span>
              </motion.div>

              <motion.div
                animate={{ y: [0, 20, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -bottom-4 -left-4 w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center shadow-2xl"
              >
                <span className="text-xl">💡</span>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Values Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-24"
        >
          <div className="text-center mb-16">
            <h3 className="text-3xl md:text-4xl font-bold mb-6">
              Our Core
              <span className="block gradient-text">Values</span>
            </h3>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              The principles that guide every decision we make and every campaign we create.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.6 + index * 0.1 }}
                whileHover={{ y: -10 }}
                className="text-center group"
              >
                <div className="w-20 h-20 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                  <value.icon size={40} className="text-white" />
                </div>
                <h4 className="text-xl font-bold text-white mb-4">{value.title}</h4>
                <p className="text-gray-300 leading-relaxed">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About; 