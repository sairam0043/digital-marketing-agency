import React from 'react';
import { motion } from 'framer-motion';
import { 
  Search, 
  Smartphone, 
  Share2, 
  Video, 
  Globe, 
  Linkedin,
  ArrowRight 
} from 'lucide-react';

const Services: React.FC = () => {
  const services = [
    {
      icon: Search,
      title: 'SEO (Search Engine Optimization)',
      description: 'Boost your website\'s visibility and drive organic traffic with our comprehensive SEO strategies.',
      features: ['Keyword Research', 'On-Page Optimization', 'Technical SEO', 'Link Building'],
      color: 'from-blue-500 to-cyan-500'
    },
    {
      icon: Smartphone,
      title: 'ASO (App Store Optimization)',
      description: 'Maximize your app\'s discoverability and downloads across all app stores.',
      features: ['App Store Research', 'Keyword Optimization', 'Visual Assets', 'Review Management'],
      color: 'from-green-500 to-emerald-500'
    },
    {
      icon: Share2,
      title: 'Social Media Marketing',
      description: 'Build meaningful connections and grow your brand presence across all social platforms.',
      features: ['Content Strategy', 'Community Management', 'Paid Advertising', 'Analytics & Reporting'],
      color: 'from-purple-500 to-pink-500'
    },
    {
      icon: Video,
      title: 'UGC & Video Marketing',
      description: 'Leverage user-generated content and compelling videos to engage your audience.',
      features: ['Content Creation', 'UGC Campaigns', 'Video Production', 'Distribution Strategy'],
      color: 'from-red-500 to-orange-500'
    },
    {
      icon: Globe,
      title: 'Website & App Development',
      description: 'Create stunning, high-performing digital experiences that convert visitors into customers.',
      features: ['UI/UX Design', 'Frontend Development', 'Backend Systems', 'Performance Optimization'],
      color: 'from-indigo-500 to-blue-500'
    },
    {
      icon: Linkedin,
      title: 'LinkedIn Personal Branding',
      description: 'Establish thought leadership and grow your professional network on LinkedIn.',
      features: ['Profile Optimization', 'Content Strategy', 'Network Building', 'Engagement Tactics'],
      color: 'from-blue-600 to-indigo-600'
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
    <section id="services" className="section-padding bg-dark-800">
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
            Our
            <span className="block gradient-text">Services</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Comprehensive digital marketing solutions designed to drive growth, 
            increase brand awareness, and deliver measurable results.
          </p>
        </motion.div>

        {/* Services Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              variants={cardVariants}
              whileHover={{ y: -10 }}
              className="group relative"
            >
              <div className="glass-effect rounded-2xl p-8 h-full card-hover">
                {/* Icon */}
                <div className={`w-16 h-16 bg-gradient-to-r ${service.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <service.icon size={32} className="text-white" />
                </div>

                {/* Content */}
                <h3 className="text-2xl font-bold mb-4 text-white group-hover:text-primary-400 transition-colors duration-300">
                  {service.title}
                </h3>
                
                <p className="text-gray-300 mb-6 leading-relaxed">
                  {service.description}
                </p>

                {/* Features */}
                <ul className="space-y-2 mb-6">
                  {service.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center text-gray-400">
                      <div className={`w-2 h-2 bg-gradient-to-r ${service.color} rounded-full mr-3`} />
                      {feature}
                    </li>
                  ))}
                </ul>

                {/* Learn More Button */}
                <motion.button
                  whileHover={{ x: 5 }}
                  className="inline-flex items-center text-primary-400 hover:text-primary-300 font-semibold group-hover:text-primary-300 transition-colors duration-300"
                >
                  Learn More
                  <ArrowRight size={20} className="ml-2 group-hover:translate-x-1 transition-transform duration-300" />
                </motion.button>
              </div>

              {/* Hover Effect Border */}
              <div className={`absolute inset-0 bg-gradient-to-r ${service.color} rounded-2xl opacity-0 group-hover:opacity-20 transition-opacity duration-300 -z-10 blur-xl`} />
            </motion.div>
          ))}
        </motion.div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-center mt-20"
        >
          <div className="glass-effect rounded-2xl p-12 max-w-4xl mx-auto">
            <h3 className="text-3xl md:text-4xl font-bold mb-6">
              Ready to Transform Your
              <span className="block gradient-text">Digital Presence?</span>
            </h3>
            <p className="text-xl text-gray-300 mb-8">
              Let's discuss how our services can help you achieve your business goals.
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="btn-primary"
            >
              Schedule a Free Consultation
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Services; 