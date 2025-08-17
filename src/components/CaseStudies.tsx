import React from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, Users, DollarSign, Target } from 'lucide-react';

const CaseStudies: React.FC = () => {
  const caseStudies = [
    {
      title: 'E-commerce Growth Revolution',
      industry: 'Fashion & Retail',
      description: 'Transformed a struggling online store into a thriving e-commerce powerhouse.',
      beforeAfter: {
        before: { traffic: '10K', sales: '$50K', conversion: '1.2%' },
        after: { traffic: '150K', sales: '$450K', conversion: '3.8%' }
      },
      results: [
        '4X organic traffic growth in 5 months',
        '300% increase in monthly revenue',
        'Improved conversion rate by 217%'
      ],
      color: 'from-blue-500 to-cyan-500',
      icon: TrendingUp
    },
    {
      title: 'SaaS Lead Generation Mastery',
      industry: 'Technology',
      description: 'Built a comprehensive lead generation system for a B2B SaaS company.',
      beforeAfter: {
        before: { leads: '50', mql: '15', revenue: '$25K' },
        after: { leads: '300', mql: '120', revenue: '$180K' }
      },
      results: [
        '6X increase in qualified leads',
        '500% boost in monthly recurring revenue',
        'Reduced CAC by 40%'
      ],
      color: 'from-green-500 to-emerald-500',
      icon: Target
    },
    {
      title: 'Personal Brand Transformation',
      industry: 'Professional Services',
      description: 'Elevated a consultant\'s LinkedIn presence to industry thought leadership.',
      beforeAfter: {
        before: { followers: '2K', engagement: '1.5%', leads: '5' },
        after: { followers: '25K', engagement: '8.2%', leads: '45' }
      },
      results: [
        '12.5X follower growth in 8 months',
        '447% increase in engagement rate',
        'Generated 40+ qualified leads monthly'
      ],
      color: 'from-purple-500 to-pink-500',
      icon: Users
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <section id="case-studies" className="section-padding bg-dark-800">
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
            Real Results,
            <span className="block gradient-text">Real Stories</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Don't just take our word for it. Here's how we've transformed businesses 
            and delivered exceptional ROI for our clients.
          </p>
        </motion.div>

        {/* Case Studies Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 lg:grid-cols-3 gap-8"
        >
          {caseStudies.map((study, index) => (
            <motion.div
              key={study.title}
              variants={cardVariants}
              whileHover={{ y: -10 }}
              className="group relative"
            >
              <div className="glass-effect rounded-2xl p-8 h-full card-hover">
                {/* Header */}
                <div className="flex items-start justify-between mb-6">
                  <div className={`w-16 h-16 bg-gradient-to-r ${study.color} rounded-2xl flex items-center justify-center`}>
                    <study.icon size={32} className="text-white" />
                  </div>
                  <span className="text-sm font-medium text-primary-400 bg-primary-400/10 px-3 py-1 rounded-full">
                    {study.industry}
                  </span>
                </div>

                {/* Title & Description */}
                <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-primary-400 transition-colors duration-300">
                  {study.title}
                </h3>
                <p className="text-gray-300 mb-8 leading-relaxed">
                  {study.description}
                </p>

                {/* Before/After Comparison */}
                <div className="grid grid-cols-2 gap-6 mb-8">
                  <div className="text-center">
                    <div className="text-sm text-gray-400 mb-2">Before</div>
                    <div className="space-y-3">
                      {Object.entries(study.beforeAfter.before).map(([key, value]) => (
                        <div key={key}>
                          <div className="text-2xl font-bold text-gray-500">{value}</div>
                          <div className="text-xs text-gray-500 capitalize">{key}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="text-center">
                    <div className="text-sm text-gray-400 mb-2">After</div>
                    <div className="space-y-3">
                      {Object.entries(study.beforeAfter.after).map(([key, value]) => (
                        <div key={key}>
                          <div className="text-2xl font-bold gradient-text">{value}</div>
                          <div className="text-xs text-gray-500 capitalize">{key}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Key Results */}
                <div className="space-y-3">
                  <h4 className="font-semibold text-white mb-3">Key Results:</h4>
                  {study.results.map((result, resultIndex) => (
                    <div key={resultIndex} className="flex items-start space-x-3">
                      <div className={`w-2 h-2 bg-gradient-to-r ${study.color} rounded-full mt-2 flex-shrink-0`} />
                      <span className="text-gray-300 text-sm leading-relaxed">{result}</span>
                    </div>
                  ))}
                </div>

                {/* Hover Effect Border */}
                <div className={`absolute inset-0 bg-gradient-to-r ${study.color} rounded-2xl opacity-0 group-hover:opacity-20 transition-opacity duration-300 -z-10 blur-xl`} />
              </div>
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
              Ready to Write Your
              <span className="block gradient-text">Success Story?</span>
            </h3>
            <p className="text-xl text-gray-300 mb-8">
              Join the ranks of our successful clients and let's create your next case study together.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="btn-primary"
              >
                View More Case Studies
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="btn-secondary"
              >
                Schedule a Strategy Call
              </motion.button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CaseStudies; 