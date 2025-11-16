import React from 'react';
import { Briefcase, Calendar, MapPin, Award } from 'lucide-react';

const Experience: React.FC = () => {
  const experiences = [
    {
      title: '',
      company: '',
      location: '',
      period: '',
      description: '',
      achievements: [
        'Quick learner',
        'Strong analytical and problem-solving skills',
        'Energetic and hardworking',
        'Good communication skills',
        'Ability to work in a team environment'
      ],
      type: 'work'
    },
    {
      title: 'Language Proficiency',
      company: '',
      location: '',
      period: '',
      description: '',
      achievements: [
        'Bangla – Native',
        'English – Good (Reading, Writing & Speaking)'
      ],
      type: 'work'
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-white to-slate-50 dark:from-slate-900 dark:to-slate-800">
      <div className="container mx-auto px-6 max-w-4xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-800 dark:text-white mb-4">
            Professional <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Profile</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto rounded-full mb-4"></div>
          <p className="text-slate-600 dark:text-slate-300 max-w-2xl mx-auto">
            Key strengths and language capabilities
          </p>
        </div>

        <div className="relative">
          {experiences.map((exp, index) => (
            <div
              key={index}
              className="relative flex items-center mb-12"
            >
              {/* Content card */}
              <div className="flex-1">
                <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 border border-slate-200 dark:border-slate-700 group hover:border-blue-300 dark:hover:border-blue-600">
                  {index < 2 ? (
                    <>
                      <div className="mb-3">
                        <h3 className="text-xl font-semibold text-slate-800 dark:text-white group-hover:text-blue-600 transition-colors duration-300">
                          {index === 0 ? 'Strengths' : exp.title}
                        </h3>
                      </div>
                      <div className="space-y-2">
                        {exp.achievements.map((achievement, i) => (
                          <div key={i} className="flex items-center space-x-2">
                            <div className="w-2 h-2 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full"></div>
                            <span className="text-sm text-slate-600 dark:text-slate-300">{achievement}</span>
                          </div>
                        ))}
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex items-center space-x-3">
                          <div className={`p-2 rounded-full ${exp.type === 'certification' ? 'bg-gradient-to-r from-yellow-400 to-orange-500' : 'bg-gradient-to-r from-blue-600 to-purple-600'}`}>
                            {exp.type === 'certification' ? (
                              <Award className="w-5 h-5 text-white" />
                            ) : (
                              <Briefcase className="w-5 h-5 text-white" />
                            )}
                          </div>
                          <div>
                            <h3 className="text-xl font-semibold text-slate-800 dark:text-white group-hover:text-blue-600 transition-colors duration-300">
                              {exp.title}
                            </h3>
                            <p className="text-blue-600 dark:text-blue-400 font-medium">{exp.company}</p>
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center space-x-4 text-sm text-slate-500 dark:text-slate-400 mb-3">
                        <div className="flex items-center space-x-1">
                          <Calendar className="w-4 h-4" />
                          <span>{exp.period}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <MapPin className="w-4 h-4" />
                          <span>{exp.location}</span>
                        </div>
                      </div>

                      <p className="text-slate-600 dark:text-slate-300 mb-4 leading-relaxed">
                        {exp.description}
                      </p>

                      <div className="space-y-2">
                        {exp.achievements.map((achievement, i) => (
                          <div key={i} className="flex items-center space-x-2">
                            <div className="w-2 h-2 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full"></div>
                            <span className="text-sm text-slate-600 dark:text-slate-300">{achievement}</span>
                          </div>
                        ))}
                      </div>
                    </>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;