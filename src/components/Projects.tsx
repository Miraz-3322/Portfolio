import React from 'react';
import { ExternalLink, Github, Zap, Lightbulb, Wind } from 'lucide-react';
import MotorProtectionImage from '@/assets/MotorProtection.jpg';
import SmartStreetLightImage from '@/assets/SmartStreetLight.jpg';
import HybridSystemImage from '@/assets/Hybrid-Wind-and-Solar-System.jpg';

const Projects: React.FC = () => {
  const projects = [
    {
      title: 'Industrial Motor Protection System',
      description: 'Advanced protection system for industrial motors with real-time monitoring, overload detection, and automated shutdown mechanisms.',
      image: MotorProtectionImage,
      tech: ['PLC', 'Relay Circuits', 'Sensors'],
      type: 'EEE Project',
      icon: Zap
    },
    {
      title: 'Smart Streetlight System',
      description: 'IoT-based intelligent street lighting solution with automatic brightness control, motion detection, and energy optimization features.',
      image: SmartStreetLightImage,
      tech: ['Arduino', 'LDR Sensors', 'LED Drivers'],
      type: 'EEE Project',
      icon: Lightbulb
    },
    {
      title: 'Hybrid Solar-Wind Energy Management System',
      description: 'Integrated renewable energy system combining solar and wind power with intelligent load management and battery storage optimization.',
      image: HybridSystemImage,
      tech: ['Power Electronics', 'MPPT', 'Energy Storage'],
      type: 'EEE Project',
      icon: Wind
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-slate-50 to-white dark:from-slate-800 dark:to-slate-900">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-800 dark:text-white mb-4">
            Featured <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Projects</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto rounded-full mb-4"></div>
          <p className="text-slate-600 dark:text-slate-300 max-w-2xl mx-auto">
            A showcase of my recent work and personal projects
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="group bg-white dark:bg-slate-800 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 border border-slate-200 dark:border-slate-700 hover:border-blue-300 dark:hover:border-blue-600 transform hover:-translate-y-3"
            >
              <div className="relative overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="absolute top-4 right-4">
                  <div className="bg-white/90 dark:bg-slate-800/90 backdrop-blur-sm rounded-full p-2">
                    <project.icon className="w-5 h-5 text-blue-600" />
                  </div>
                </div>
              </div>
              
              <div className="p-6">
                <div className="mb-3">
                  <h3 className="text-xl font-semibold text-slate-800 dark:text-white group-hover:text-blue-600 transition-colors duration-300 mb-2">
                    {project.title}
                  </h3>
                  <span className="text-xs bg-blue-100 dark:bg-blue-900/30 text-blue-600 px-2 py-1 rounded-full">
                    {project.type}
                  </span>
                </div>
                
                <p className="text-slate-600 dark:text-slate-300 text-sm mb-4 leading-relaxed">
                  {project.description}
                </p>
                
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="text-xs bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 px-2 py-1 rounded-full"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;