import React from 'react';
import { Calendar, MapPin, Briefcase, GraduationCap } from 'lucide-react';

const About = () => {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">About Me</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Passionate about leveraging AI and machine learning to solve real-world problems
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <div>
            <h3 className="text-2xl font-bold text-gray-900 mb-6">
              Transforming Ideas into Intelligent Solutions
            </h3>
            
            <p className="text-gray-600 mb-6 leading-relaxed">
              I am a passionate AI/ML enthusiast with 1+ year of experience in the IT industry, 
              currently working at Accenture. My core strengths lie in machine learning, data analysis, 
              conversational AI, and Oracle Cloud Applications.
            </p>
            
            <p className="text-gray-600 mb-8 leading-relaxed">
              I am highly motivated to transition into AI-focused roles and am actively building 
              real-world projects that reflect this goal. My journey includes working with cutting-edge 
              technologies like LangChain, TensorFlow, and various cloud platforms.
            </p>

            {/* Experience Timeline */}
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                  <Briefcase size={20} className="text-blue-600" />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900">Software Engineer at Accenture</h4>
                  <p className="text-gray-600 text-sm flex items-center gap-2 mb-2">
                    <Calendar size={16} />
                    July 2023 – Present
                  </p>
                  <p className="text-gray-600 text-sm">
                    Oracle Applications, VBCS,SQL
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                  <GraduationCap size={20} className="text-purple-600" />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900">BTECH in CSE (ARTIFICIAL INTELLIGENCE & DATA SCIENCE)</h4>
                  <p className="text-gray-600 text-sm flex items-center gap-2 mb-2">
                    <MapPin size={16} />
                    Kakinada Institute Of Engineering And Technology
                  </p>
                  <p className="text-gray-600 text-sm">
                    Strong foundation in ML, EDA,data structures, and Python programming
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Stats & Highlights */}
          <div className="space-y-8">
            <div className="grid grid-cols-2 gap-6">
              <div className="text-center p-6 bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl">
                <div className="text-3xl font-bold text-blue-600 mb-2">1+</div>
                <div className="text-gray-600">Years Experience</div>
              </div>
              <div className="text-center p-6 bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl">
                <div className="text-3xl font-bold text-purple-600 mb-2">5+</div>
                <div className="text-gray-600">AI/ML Projects</div>
              </div>
              <div className="text-center p-6 bg-gradient-to-br from-green-50 to-green-100 rounded-xl">
                <div className="text-3xl font-bold text-green-600 mb-2">10+</div>
                <div className="text-gray-600">Technologies</div>
              </div>
              <div className="text-center p-6 bg-gradient-to-br from-orange-50 to-orange-100 rounded-xl">
                <div className="text-3xl font-bold text-orange-600 mb-2">3+</div>
                <div className="text-gray-600">Certifications</div>
              </div>
            </div>

            {/* Key Highlights */}
            <div className="bg-gray-50 rounded-xl p-6">
              <h4 className="font-semibold text-gray-900 mb-4">Key Highlights</h4>
              <ul className="space-y-3">
                <li className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                  <span className="text-gray-600">Oracle Cloud Infrastructure (OCI) expertise</span>
                </li>
                <li className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-purple-600 rounded-full"></div>
                  <span className="text-gray-600">Advanced Python & ML frameworks</span>
                </li>
                <li className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-green-600 rounded-full"></div>
                  <span className="text-gray-600">Conversational AI & NLP projects</span>
                </li>
                <li className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-orange-600 rounded-full"></div>
                  <span className="text-gray-600">Active HackerRank SQL practice</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;