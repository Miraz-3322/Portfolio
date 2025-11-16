import React from 'react';
import { Calendar, GraduationCap, MapPin } from 'lucide-react';
import MituImage from '@/assets/Mitu.jpg';

const About: React.FC = () => {
  return (
    <section className="py-20 bg-gradient-to-b from-slate-50 to-white dark:from-slate-800 dark:to-slate-900">
      <div className="container mx-auto px-6 max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-800 dark:text-white mb-4">
            About <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Me</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto rounded-full"></div>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div className="group">
              <p className="text-lg text-slate-600 dark:text-slate-300 leading-relaxed mb-6">
                I'm <span className="font-semibold text-blue-600">Sadia Binta Islam Mitu</span>, a dedicated Electrical and Electronics Engineer with a passion for innovation and problem-solving in the field of electronics and power systems.
              </p>
              <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                With expertise in circuit design, power electronics, and embedded systems, I strive to create efficient and sustainable engineering solutions. My journey in electrical engineering has been driven by curiosity and a commitment to advancing technology.
              </p>
            </div>

            <div className="space-y-4">
              <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300 border border-slate-200 dark:border-slate-700">
                <div className="flex items-start space-x-4">
                  <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-3 rounded-full">
                    <GraduationCap className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold text-slate-800 dark:text-white mb-2">Education</h3>
                    <p className="text-slate-600 dark:text-slate-300 font-medium">
                      B.Sc. in Electrical & Electronic Engineering
                    </p>
                    <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">
                      American International University - Bangladesh
                    </p>
                    <div className="flex items-center mt-2 text-sm text-slate-500 dark:text-slate-400">
                      <Calendar className="w-4 h-4 mr-1" />
                      <span>CGPA: 3.81</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300 border border-slate-200 dark:border-slate-700">
                <div className="flex items-start space-x-4">
                  <div className="bg-gradient-to-r from-green-600 to-teal-600 p-3 rounded-full">
                    <GraduationCap className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex-1">
                    <p className="text-slate-600 dark:text-slate-300 font-medium">
                      HSC
                    </p>
                    <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">
                      Rajuk Uttara Model College
                    </p>
                    <div className="flex items-center mt-2 text-sm text-slate-500 dark:text-slate-400">
                      <Calendar className="w-4 h-4 mr-1" />
                      <span>GPA: 5.00</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300 border border-slate-200 dark:border-slate-700">
                <div className="flex items-start space-x-4">
                  <div className="bg-gradient-to-r from-orange-600 to-red-600 p-3 rounded-full">
                    <GraduationCap className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex-1">
                    <p className="text-slate-600 dark:text-slate-300 font-medium">
                      SSC
                    </p>
                    <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">
                      Milestone College
                    </p>
                    <div className="flex items-center mt-2 text-sm text-slate-500 dark:text-slate-400">
                      <Calendar className="w-4 h-4 mr-1" />
                      <span>GPA: 5.00</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="relative z-10 transform hover:scale-105 transition-transform duration-500">
              <img
                src={MituImage}
                alt="Sadia Islam Mitu"
                className="w-full max-w-md mx-auto rounded-2xl shadow-2xl border-4 border-white dark:border-slate-700"
              />
            </div>
            
            {/* Decorative elements */}
            <div className="absolute -top-4 -right-4 w-24 h-24 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full opacity-20 animate-pulse"></div>
            <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full opacity-20 animate-pulse" style={{ animationDelay: '1s' }}></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;