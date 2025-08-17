import React from 'react';
import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';

const Testimonials: React.FC = () => {
  const testimonials = [
    {
      name: 'Sarah Johnson',
      role: 'CEO, TechStart Inc.',
      company: 'Technology',
      rating: 5,
      content: 'DigitalAgency transformed our online presence completely. We saw a 300% increase in leads within just 3 months. Their team is professional, creative, and truly understands our business.',
      avatar: '👩‍💼',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      name: 'Michael Chen',
      role: 'Marketing Director, FashionCo',
      company: 'Fashion & Retail',
      rating: 5,
      content: 'Working with DigitalAgency has been a game-changer. Their SEO strategies and social media campaigns have helped us dominate our market. ROI exceeded our expectations by 150%.',
      avatar: '👨‍💼',
      color: 'from-purple-500 to-pink-500'
    },
    {
      name: 'Emily Rodriguez',
      role: 'Founder, WellnessPro',
      company: 'Health & Wellness',
      rating: 5,
      content: 'The team at DigitalAgency is incredible. They took our vision and turned it into a reality that exceeded our wildest dreams. Our app downloads increased by 400% in 6 months.',
      avatar: '👩‍⚕️',
      color: 'from-green-500 to-emerald-500'
    },
    {
      name: 'David Thompson',
      role: 'VP Sales, SaaS Solutions',
      company: 'SaaS',
      rating: 5,
      content: 'DigitalAgency\'s LinkedIn personal branding service helped me establish thought leadership in my industry. I\'ve generated more qualified leads in 4 months than in the previous year.',
      avatar: '👨‍💻',
      color: 'from-orange-500 to-red-500'
    },
    {
      name: 'Lisa Wang',
      role: 'CMO, Global Retail',
      company: 'E-commerce',
      rating: 5,
      content: 'Their data-driven approach and creative execution have been phenomenal. We\'ve seen consistent month-over-month growth and our brand awareness has never been stronger.',
      avatar: '👩‍🎨',
      color: 'from-indigo-500 to-purple-500'
    },
    {
      name: 'Robert Kim',
      role: 'CEO, StartupXYZ',
      company: 'Startup',
      rating: 5,
      content: 'DigitalAgency helped us build our brand from the ground up. Their 90-day growth plan delivered results faster than we imagined. Highly recommend for any growing business.',
      avatar: '🚀',
      color: 'from-teal-500 to-green-500'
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
    <section className="section-padding bg-dark-800">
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
            What Our Clients
            <span className="block gradient-text">Say</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Don't just take our word for it. Here's what our clients have to say 
            about their experience working with DigitalAgency.
          </p>
        </motion.div>

        {/* Testimonials Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              variants={cardVariants}
              whileHover={{ y: -10 }}
              className="group relative"
            >
              <div className="glass-effect rounded-2xl p-8 h-full card-hover">
                {/* Quote Icon */}
                <div className="flex justify-between items-start mb-6">
                  <Quote size={24} className="text-primary-400" />
                  <div className="flex space-x-1">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} size={20} className="text-yellow-400 fill-current" />
                    ))}
                  </div>
                </div>

                {/* Content */}
                <p className="text-gray-300 mb-8 leading-relaxed italic">
                  "{testimonial.content}"
                </p>

                {/* Author */}
                <div className="flex items-center space-x-4">
                  <div className={`w-16 h-16 bg-gradient-to-r ${testimonial.color} rounded-2xl flex items-center justify-center text-2xl`}>
                    {testimonial.avatar}
                  </div>
                  <div>
                    <h4 className="text-white font-semibold">{testimonial.name}</h4>
                    <p className="text-primary-400 text-sm font-medium">{testimonial.role}</p>
                    <p className="text-gray-400 text-sm">{testimonial.company}</p>
                  </div>
                </div>

                {/* Hover Effect Border */}
                <div className={`absolute inset-0 bg-gradient-to-r ${testimonial.color} rounded-2xl opacity-0 group-hover:opacity-20 transition-opacity duration-300 -z-10 blur-xl`} />
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Overall Rating */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-center mt-20"
        >
          <div className="glass-effect rounded-2xl p-12 max-w-4xl mx-auto">
            <div className="flex items-center justify-center space-x-2 mb-6">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={32} className="text-yellow-400 fill-current" />
              ))}
            </div>
            <h3 className="text-3xl md:text-4xl font-bold mb-4">
              <span className="gradient-text">4.9/5</span> Average Rating
            </h3>
            <p className="text-xl text-gray-300 mb-8">
              Based on 500+ client reviews across all platforms
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                { label: 'Client Satisfaction', value: '98%' },
                { label: 'Project Success Rate', value: '95%' },
                { label: 'Would Recommend', value: '99%' }
              ].map((stat, index) => (
                <div key={stat.label} className="text-center">
                  <div className="text-3xl font-bold gradient-text mb-2">{stat.value}</div>
                  <div className="text-gray-400 text-sm font-medium">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-center mt-20"
        >
          <div className="glass-effect rounded-2xl p-12 max-w-4xl mx-auto">
            <h3 className="text-3xl md:text-4xl font-bold mb-6">
              Ready to Join Our
              <span className="block gradient-text">Happy Clients?</span>
            </h3>
            <p className="text-xl text-gray-300 mb-8">
              Let's create your success story together. Schedule a free consultation today.
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="btn-primary"
            >
              Book Your Free Consultation
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Testimonials; 