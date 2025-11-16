import React, { useState, useEffect } from 'react';
import { ChevronDown, Download, Mail } from 'lucide-react';
import MituImage from '@/assets/Mitu.jpg';

const Hero: React.FC = () => {
  const [text, setText] = useState('');
  const fullText = 'EEE Engineer | Electrical & Electronics Expert';
  
  useEffect(() => {
    let index = 0;
    const timer = setInterval(() => {
      if (index < fullText.length) {
        setText(fullText.slice(0, index + 1));
        index++;
      } else {
        clearInterval(timer);
      }
    }, 100);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative min-h-[120vh] flex items-center justify-center overflow-hidden bg-gradient-to-br from-slate-900 via-blue-900 to-slate-800">
      {/* Animated background */}
      <div className="absolute inset-0 bg-gradient-to-r from-blue-600/20 to-purple-600/20 animate-pulse"></div>
      
      {/* Floating particles */}
      <div className="absolute inset-0">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-2 h-2 bg-blue-400/30 rounded-full animate-bounce"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 2}s`,
              animationDuration: `${2 + Math.random() * 3}s`
            }}
          />
        ))}
      </div>

      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
        <div className="mb-8 transform hover:scale-105 transition-transform duration-300">
          <img
            src={MituImage}
            alt="Sadia Islam Mitu"
            className="w-32 h-32 rounded-full mx-auto mb-6 border-4 border-blue-400/50 shadow-2xl hover:border-blue-300 transition-colors duration-300"
          />
        </div>
        
        <h1 className="text-5xl md:text-7xl font-bold text-white mb-4 animate-fade-in">
          Hi, I'm <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">Sadia Binta Islam Mitu</span>
        </h1>
        
        <div className="h-16 mb-8">
          <p className="text-xl md:text-2xl text-blue-200 font-light">
            {text}<span className="animate-pulse">|</span>
          </p>
        </div>

        <div className="flex justify-center items-center">
          <button className="group pl-12 pr-16 py-4 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-full text-lg font-semibold hover:from-blue-700 hover:to-blue-800 transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-blue-500/25">
            <Mail className="inline-block w-6 h-6 mr-2 group-hover:animate-bounce" />
            Hire Me
          </button>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <ChevronDown className="w-8 h-8 text-blue-400" />
      </div>
    </section>
  );
};

export default Hero;