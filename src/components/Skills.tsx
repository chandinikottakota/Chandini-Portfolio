import React from 'react';
import { Code, Database, Brain, Cloud, GitBranch, BarChart3 } from 'lucide-react';

const Skills = () => {
  const skillCategories = [
    {
      title: 'Programming & Development',
      icon: <Code size={24} />,
      color: 'blue',
      skills: [
        { name: 'Python', level: 90 },
        { name: 'SQL', level: 85 },
        { name: 'JavaScript', level: 75 },
        { name: 'Git & GitHub', level: 80 }
      ]
    },
    {
      title: 'Data Science & Analytics',
      icon: <BarChart3 size={24} />,
      color: 'purple',
      skills: [
        { name: 'NumPy & Pandas', level: 90 },
        { name: 'Matplotlib & Seaborn', level: 85 },
        { name: 'Statistics & EDA', level: 80 }
      ]
    },
    {
      title: 'Machine Learning & AI',
      icon: <Brain size={24} />,
      color: 'green',
      skills: [
        { name: 'Scikit-learn', level: 85 },
        { name: 'TensorFlow & PyTorch', level: 80 },
        { name: 'NLP & NLTK', level: 85 },
        { name: 'LangChain & LangGraph', level: 75 }
      ]
    },
    {
      title: 'Cloud & Enterprise',
      icon: <Cloud size={24} />,
      color: 'orange',
      skills: [
        { name: 'Oracle Cloud (OCI)', level: 80 },
        { name: 'Oracle VBCS', level: 75 },
        { name: 'Azure AI ', level: 70 },
        { name: 'Cloud Solutions', level: 75 }
      ]
    }
  ];

  const getColorClasses = (color: string) => {
    const colorMap = {
      blue: { bg: 'bg-blue-100', text: 'text-blue-600', bar: 'bg-blue-600' },
      purple: { bg: 'bg-purple-100', text: 'text-purple-600', bar: 'bg-purple-600' },
      green: { bg: 'bg-green-100', text: 'text-green-600', bar: 'bg-green-600' },
      orange: { bg: 'bg-orange-100', text: 'text-orange-600', bar: 'bg-orange-600' }
    };
    return colorMap[color as keyof typeof colorMap];
  };

  return (
    <section id="skills" className="py-20 bg-gray-50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Skills & Expertise</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            A comprehensive toolkit for building intelligent solutions and data-driven applications
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {skillCategories.map((category, index) => {
            const colors = getColorClasses(category.color);
            return (
              <div key={index} className="bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-all">
                <div className="flex items-center gap-4 mb-6">
                  <div className={`p-3 ${colors.bg} rounded-lg`}>
                    <div className={colors.text}>
                      {category.icon}
                    </div>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900">{category.title}</h3>
                </div>
                
                <div className="space-y-4">
                  {category.skills.map((skill, skillIndex) => (
                    <div key={skillIndex}>
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-gray-700 font-medium">{skill.name}</span>
                        <span className="text-gray-600 text-sm">{skill.level}%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div 
                          className={`h-2 rounded-full ${colors.bar} transition-all duration-700 ease-out`}
                          style={{ width: `${skill.level}%` }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Additional Technologies */}
        <div className="mt-16">
          <h3 className="text-2xl font-bold text-gray-900 text-center mb-8">Technologies & Tools</h3>
          <div className="flex flex-wrap justify-center gap-4">
            {[
              'Python', 'TensorFlow', 'PyTorch', 'Scikit-learn', 'Pandas', 'NumPy',
              'Matplotlib', 'Seaborn', 'NLTK', 'LangChain', 'SQL', 'Oracle Cloud',
              'Git', 'Jupyter', 'VBCS', 'Docker', 'LangGraph', 'Statistics'
            ].map((tech, index) => (
              <span 
                key={index} 
                className="px-4 py-2 bg-white text-gray-700 rounded-full shadow-md hover:shadow-lg transition-all transform hover:scale-105 font-medium"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;