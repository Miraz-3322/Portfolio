import React from 'react';
import { User, Mail, Phone, Briefcase } from 'lucide-react';

const References: React.FC = () => {
  const references = [
    {
      name: 'Dr. Rinku Basak',
      designation: 'Associate Professor',
      organization: 'EEE Department',
      email: 'rinku@aiub.edu',
      phone: ''
    },
    {
      name: 'Dr. Md. Kabiruzzaman',
      designation: 'Associate Professor',
      organization: 'EEE Department',
      email: 'kabiruzzaman@aiub.edu',
      phone: ''
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-slate-50 to-white dark:from-slate-800 dark:to-slate-900">
      <div className="container mx-auto px-6 max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-800 dark:text-white mb-4">
            Professional <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">References</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto rounded-full mb-4"></div>
          <p className="text-slate-600 dark:text-slate-300 max-w-2xl mx-auto">
            Trusted professionals who can vouch for my work and character
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {references.map((reference, index) => (
            <div
              key={index}
              className="bg-white dark:bg-slate-800 rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 border border-slate-200 dark:border-slate-700 hover:border-blue-300 dark:hover:border-blue-600"
            >
              <div className="flex items-start space-x-4 mb-6">
                <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-3 rounded-full">
                  <User className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-semibold text-slate-800 dark:text-white mb-1">
                    {reference.name}
                  </h3>
                  <p className="text-blue-600 dark:text-blue-400 font-medium mb-1">
                    {reference.designation}
                  </p>
                  <div className="flex items-center text-slate-600 dark:text-slate-300 text-sm">
                    <Briefcase className="w-4 h-4 mr-2" />
                    <span>{reference.organization}</span>
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex items-center space-x-3 text-slate-600 dark:text-slate-300">
                  <Mail className="w-5 h-5 text-blue-600" />
                  <a href={`mailto:${reference.email}`} className="hover:text-blue-600 transition-colors">
                    {reference.email}
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default References;
