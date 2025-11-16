import React from 'react';
import { CircuitBoard, Smartphone, Cpu, ShieldCheck, FileSpreadsheet, Wrench } from 'lucide-react';

const Skills: React.FC = () => {
  const skills = [
    { name: 'Electrical & Electronic Circuits', icon: CircuitBoard, level: 90, color: 'from-blue-400 to-blue-600' },
    { name: 'Basic of Mobile Servicing', icon: Smartphone, level: 80, color: 'from-green-400 to-green-600' },
    { name: 'Microcontroller Basics', icon: Cpu, level: 70, color: 'from-purple-400 to-purple-600' },
    { name: 'Electrical Safety & Maintenance', icon: ShieldCheck, level: 75, color: 'from-orange-400 to-orange-600' },
    { name: 'MS Office (Word, Excel, PowerPoint)', icon: FileSpreadsheet, level: 92, color: 'from-yellow-400 to-yellow-600' },
    { name: 'Basic Troubleshooting Skills', icon: Wrench, level: 60, color: 'from-red-400 to-red-600' },
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-white to-slate-50 dark:from-slate-900 dark:to-slate-800">
      <div className="container mx-auto px-6 max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-800 dark:text-white mb-4">
            My <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Skills</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto rounded-full mb-4"></div>
          <p className="text-slate-600 dark:text-slate-300 max-w-2xl mx-auto">
            Technologies and skills I use to bring ideas to life
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skills.map((skill, index) => (
            <div
              key={skill.name}
              className="group bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 border border-slate-200 dark:border-slate-700 hover:border-blue-300 dark:hover:border-blue-600 transform hover:-translate-y-2"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="flex items-center mb-4">
                <div className={`bg-gradient-to-r ${skill.color} p-3 rounded-full group-hover:scale-110 transition-transform duration-300`}>
                  <skill.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-slate-800 dark:text-white ml-4">
                  {skill.name}
                </h3>
              </div>
              
              <div className="mb-2">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm text-slate-600 dark:text-slate-400">Proficiency</span>
                  <span className="text-sm font-semibold text-slate-800 dark:text-white">{skill.level}%</span>
                </div>
                <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-2">
                  <div
                    className={`bg-gradient-to-r ${skill.color} h-2 rounded-full transition-all duration-1000 ease-out`}
                    style={{ width: `${skill.level}%` }}
                  ></div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;