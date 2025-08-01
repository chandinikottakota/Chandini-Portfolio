import React from 'react';
import { ChevronDown, Download, Github, Linkedin } from 'lucide-react';

const Hero = () => {
  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-purple-50 to-indigo-50"
    >
      <div className="container mx-auto px-6 py-20">
     <div className="flex flex-col lg:flex-row items-center justify-between gap-8 lg:gap-12">

          {/* Profile Image (Left Side) */}
          <div className="flex-1 flex justify-center lg:justify-start">
            <div className="relative">
              <div className="w-100 h-80 lg:w-96 lg:h-96 rounded-full bg-gradient-to-br from-blue-400 to-purple-600 p-2">
                <div className="w-full h-full rounded-full bg-white flex items-center justify-center overflow-hidden">
                  {/* 👇 Replace with your actual profile image path */}
                  <img
                    src="\src\public\chandini.jpg"
                    alt="Chandini Kottakota"
                    className="w-full h-full object-cover rounded-full"
                  />
                </div>
              </div>
             
            </div>
          </div>

          {/* Content */}
          <div className="flex-1 text-center lg:text-left">
            <div className="inline-block px-4 py-2 bg-blue-100 text-blue-700 rounded-full text-sm font-medium mb-6">
              Available for AI/ML Opportunities
            </div>

            <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
              Hi, I'm{' '}
              <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                Chandini Kottakota
              </span>
            </h1>

            <h2 className="text-2xl lg:text-3xl text-gray-600 mb-8 font-light">
              AI & ML Enthusiast | Software Engineer
            </h2>

            <p className="text-lg text-gray-600 mb-10 max-w-2xl leading-relaxed">
              Passionate about transforming data into intelligent solutions. Currently at Accenture,
              with 1+ year of IT experience and actively transitioning into AI-focused roles through
              hands-on projects and continuous learning.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-10">
              <button
                onClick={() => scrollToSection('#projects')}
                className="px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg font-semibold hover:from-blue-700 hover:to-purple-700 transition-all transform hover:scale-105 shadow-lg"
              >
                View My Projects
              </button>

              {/* 🔽 Resume Download Button */}
              <a
                href="public\Kottakota Chandini-1.pdf"
                download
                className="px-8 py-4 border-2 border-blue-600 text-blue-600 rounded-lg font-semibold hover:bg-blue-600 hover:text-white transition-all flex items-center justify-center gap-2"
              >
                <Download size={20} />
                Download Resume
              </a>
            </div>

            <div className="flex justify-center lg:justify-start gap-6">
              <a
                href="https://github.com/chandinikottakota"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 bg-white rounded-full shadow-md hover:shadow-lg transition-all transform hover:scale-110"
              >
                <Github size={24} className="text-gray-700" />
              </a>
              <a
                href="https://www.linkedin.com/in/chandinikottakota"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 bg-white rounded-full shadow-md hover:shadow-lg transition-all transform hover:scale-110"
              >
                <Linkedin size={24} className="text-gray-700" />
              </a>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="flex justify-center mt-16">
          <button
            onClick={() => scrollToSection('#about')}
            className="animate-bounce p-2 rounded-full bg-white shadow-md hover:shadow-lg transition-all"
          >
            <ChevronDown size={24} className="text-blue-600" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
