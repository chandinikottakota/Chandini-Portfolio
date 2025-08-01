import React from 'react';
import { ExternalLink, Github, Eye, TrendingUp, Brain, FileText, Car } from 'lucide-react';

const Projects = () => {
  const projects = [
    {
      title: 'Smart Resume Analyzer',
      description: 'An intelligent NLP-powered tool that evaluates resume content and provides personalized recommendations based on job descriptions. Built using NLTK and advanced text processing techniques.',
      icon: <Brain size={24} />,
      tech: ['Python', 'NLTK', 'NLP', 'Text Processing'],
      features: ['Resume content analysis', 'Job matching algorithm', 'Improvement suggestions', 'Skills gap identification'],
      color: 'blue',
    },
    {
      title: 'Spotify 2024 Streaming Data EDA',
      description: 'Comprehensive exploratory data analysis of Spotify streaming patterns with stakeholder-friendly dashboards, revealing insights about monthly listener trends and music preferences.',
      icon: <TrendingUp size={24} />,
      tech: ['Python', 'Pandas', 'Matplotlib', 'Seaborn', 'Data Visualization'],
      features: ['Interactive dashboards', 'Trend analysis', 'Statistical insights', 'Visual storytelling'],
      color: 'green',
    },
    {
      title: 'Car Price EDA Notebook',
      description: 'Published Kaggle notebook featuring detailed car price analysis with beginner-friendly explanations and comprehensive visualizations for model-building preparation.',
      icon: <Car size={24} />,
      tech: ['Python', 'Kaggle', 'EDA', 'Statistical Analysis'],
      features: ['Kaggle publication', 'Educational content', 'Price prediction prep', 'Market analysis'],
      color: 'purple',
    },
    {
      title: 'Document-based Q&A Chatbot',
      description: 'AI-powered Gradio chatbot that answers user questions from uploaded PDFs like resumes, job descriptions, or company policies using Hugging Face models and LangChain.',
      icon: <FileText size={24} />,
      tech: ['Python', 'LangChain', 'Hugging Face', 'Gradio', 'PDF Processing'],
      features: [
        'PDF upload and parsing',
        'Question-answering from documents',
        'Real-time Gradio interface',
        'Embeddings and vector search with FAISS',
      ],
      color: 'red',
    }
  ];

  const getColorClasses = (color: string) => {
    const colorMap = {
      blue: { bg: 'bg-blue-100', text: 'text-blue-600', button: 'bg-blue-600 hover:bg-blue-700' },
      green: { bg: 'bg-green-100', text: 'text-green-600', button: 'bg-green-600 hover:bg-green-700' },
      purple: { bg: 'bg-purple-100', text: 'text-purple-600', button: 'bg-purple-600 hover:bg-purple-700' },
      red: { bg: 'bg-red-100', text: 'text-red-600', button: 'bg-red-600 hover:bg-red-700' },
      orange: { bg: 'bg-orange-100', text: 'text-orange-600', button: 'bg-orange-600 hover:bg-orange-700' }
    };
    return colorMap[color as keyof typeof colorMap];
  };

  return (
    <section id="projects" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Featured Projects</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Real-world AI/ML projects showcasing practical applications and technical expertise
          </p>
        </div>

        <div className="grid lg:grid-cols-2 xl:grid-cols-3 gap-8">
          {projects.map((project, index) => {
            const colors = getColorClasses(project.color);
            return (
              <div key={index} className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-2 border border-gray-100">
                {/* Header */}
                <div className="p-6 border-b border-gray-100">
                  <div className="flex items-center gap-4 mb-4">
                    <div className={`p-3 ${colors.bg} rounded-lg`}>
                      <div className={colors.text}>
                        {project.icon}
                      </div>
                    </div>
                    <h3 className="text-xl font-bold text-gray-900">{project.title}</h3>
                  </div>
                  <p className="text-gray-600 leading-relaxed">{project.description}</p>
                </div>

                {/* Tech Stack */}
                <div className="px-6 py-4 bg-gray-50">
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((tech, techIndex) => (
                      <span
                        key={techIndex}
                        className="px-3 py-1 bg-white text-gray-600 rounded-full text-sm font-medium shadow-sm"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Features */}
                <div className="p-6">
                  <h4 className="font-semibold text-gray-900 mb-3">Key Features:</h4>
                  <ul className="space-y-2 mb-6">
                    {project.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center gap-2 text-gray-600 text-sm">
                        <div className="w-1.5 h-1.5 bg-gray-400 rounded-full"></div>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Projects;
