import React from 'react';
import { Brain, BarChart3, MessageSquare, FileText, Cloud, Settings } from 'lucide-react';

const Services = () => {
  const services = [
    {
      title: 'AI/ML Model Development',
      description: 'Custom machine learning models tailored to your business needs, from data preprocessing to model deployment and optimization.',
      icon: <Brain size={32} />,
      features: [
        'Custom ML algorithm development',
        'Model training and validation',
        'Performance optimization',
        'Production deployment'
      ],
      color: 'blue'
    },
    {
      title: 'Exploratory Data Analysis',
      description: 'Transform raw data into actionable insights with comprehensive analysis, beautiful visualizations, and stakeholder-ready reports.',
      icon: <BarChart3 size={32} />,
      features: [
        'Statistical analysis',
        'Data visualization',
        'Trend identification',
        'Business insights'
      ],
      color: 'green'
    },
    {
      title: 'Conversational AI Solutions',
      description: 'Intelligent chatbots and conversational interfaces using modern frameworks like LangChain for enhanced user experiences.',
      icon: <MessageSquare size={32} />,
      features: [
        'Chatbot development',
        'NLP integration',
        'LangChain implementation',
        'Multi-platform deployment'
      ],
      color: 'purple'
    },
    {
      title: 'Resume Analysis Tools',
      description: 'Automated resume screening and analysis tools using NLP to match candidates with job requirements efficiently.',
      icon: <FileText size={32} />,
      features: [
        'Resume parsing and analysis',
        'Skills matching',
        'Candidate ranking',
        'Improvement recommendations'
      ],
      color: 'orange'
    },
    {
      title: 'Cloud-based AI Solutions',
      description: 'Scalable AI solutions deployed on cloud platforms with focus on Oracle Cloud Infrastructure and modern architectures.',
      icon: <Cloud size={32} />,
      features: [
        'Oracle Cloud deployment',
        'Scalable architecture',
        'Cost optimization',
        'Performance monitoring'
      ],
      color: 'indigo'
    },
    {
      title: 'Oracle VBCS Customization',
      description: 'Custom Oracle Visual Builder Cloud Service applications with integrated AI capabilities and modern user interfaces.',
      icon: <Settings size={32} />,
      features: [
        'VBCS development',
        'Custom components',
        'Integration services',
        'UI/UX optimization'
      ],
      color: 'red'
    }
  ];

  const getColorClasses = (color: string) => {
    const colorMap = {
      blue: { bg: 'bg-blue-100', text: 'text-blue-600', border: 'border-blue-200', hover: 'hover:border-blue-300' },
      green: { bg: 'bg-green-100', text: 'text-green-600', border: 'border-green-200', hover: 'hover:border-green-300' },
      purple: { bg: 'bg-purple-100', text: 'text-purple-600', border: 'border-purple-200', hover: 'hover:border-purple-300' },
      orange: { bg: 'bg-orange-100', text: 'text-orange-600', border: 'border-orange-200', hover: 'hover:border-orange-300' },
      indigo: { bg: 'bg-indigo-100', text: 'text-indigo-600', border: 'border-indigo-200', hover: 'hover:border-indigo-300' },
      red: { bg: 'bg-red-100', text: 'text-red-600', border: 'border-red-200', hover: 'hover:border-red-300' }
    };
    return colorMap[color as keyof typeof colorMap];
  };

  return (
    <section id="services" className="py-20 bg-gray-50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Services Offered</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Comprehensive AI/ML solutions to help businesses leverage the power of intelligent automation and data-driven insights
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const colors = getColorClasses(service.color);
            return (
              <div 
                key={index} 
                className={`bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-2 border-2 ${colors.border} ${colors.hover}`}
              >
                {/* Icon */}
                <div className={`w-16 h-16 ${colors.bg} rounded-xl flex items-center justify-center mb-6`}>
                  <div className={colors.text}>
                    {service.icon}
                  </div>
                </div>

                {/* Content */}
                <h3 className="text-xl font-bold text-gray-900 mb-4">{service.title}</h3>
                <p className="text-gray-600 mb-6 leading-relaxed">{service.description}</p>

                {/* Features */}
                <ul className="space-y-2">
                  {service.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center gap-3 text-gray-600">
                      <div className={`w-2 h-2 rounded-full ${colors.text.replace('text-', 'bg-')}`}></div>
                      <span className="text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16">
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-8 text-white">
            <h3 className="text-2xl font-bold mb-4">Ready to Transform Your Business with AI?</h3>
            <p className="text-blue-100 mb-6 max-w-2xl mx-auto">
              Let's discuss how AI and machine learning can solve your specific challenges and drive growth for your organization.
            </p>
            <button 
              onClick={() => {
                const element = document.querySelector('#contact');
                element?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="px-8 py-4 bg-white text-blue-600 rounded-lg font-semibold hover:bg-gray-100 transition-all transform hover:scale-105 shadow-lg"
            >
              Get Started Today
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;