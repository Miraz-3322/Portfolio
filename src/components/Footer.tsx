import React from 'react';
import { Heart, ArrowUp, Linkedin, Github, Mail, MessageCircle } from 'lucide-react';

const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-slate-900 text-white relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-gradient-to-r from-blue-900/20 to-purple-900/20"></div>
      
      <div className="relative z-10">
        <div className="container mx-auto px-6 py-12">
          <div className="grid md:grid-cols-3 gap-8 items-center">
            {/* Brand */}
            <div className="text-center md:text-left">
              <h3 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent mb-2">
                Sadia Binta Islam Mitu
              </h3>
              <p className="text-slate-400">EEE Engineer | Electrical & Electronics Expert</p>
            </div>

            {/* Quick Links */}
            <div className="text-center">
              <div className="flex justify-center space-x-8">
                <a href="#about" className="text-slate-400 hover:text-blue-400 transition-colors duration-300">About</a>
                <a href="#skills" className="text-slate-400 hover:text-blue-400 transition-colors duration-300">Skills</a>
                <a href="#projects" className="text-slate-400 hover:text-blue-400 transition-colors duration-300">Projects</a>
                <a href="#contact" className="text-slate-400 hover:text-blue-400 transition-colors duration-300">Contact</a>
              </div>
            </div>

            {/* Social Links */}
            <div className="text-center md:text-right">
              <div className="flex justify-center md:justify-end space-x-4">
                <a
                  href="#"
                  className="group bg-slate-800 p-3 rounded-full hover:bg-green-600 transition-all duration-300 transform hover:scale-110"
                >
                  <Mail className="w-5 h-5 group-hover:text-white" />
                </a>
                <a
                  href="#"
                  className="group bg-slate-800 p-3 rounded-full hover:bg-green-600 transition-all duration-300 transform hover:scale-110"
                >
                  <MessageCircle className="w-5 h-5 group-hover:text-white" />
                </a>
              </div>
            </div>
          </div>

          <div className="border-t border-slate-800 mt-8 pt-8 text-center">
            <p className="text-slate-400 flex items-center justify-center space-x-2">
              <span>© 2025 Made with</span>
              <Heart className="w-4 h-4 text-red-500 animate-pulse" />
              <span>by Sadia Binta Islam Mitu</span>
            </p>
          </div>
        </div>

        {/* Scroll to top button */}
        <button
          onClick={scrollToTop}
          className="fixed bottom-8 right-8 bg-gradient-to-r from-blue-600 to-purple-600 text-white p-3 rounded-full shadow-lg hover:shadow-xl transform hover:scale-110 transition-all duration-300 z-50 group"
        >
          <ArrowUp className="w-6 h-6 group-hover:-translate-y-1 transition-transform duration-300" />
        </button>
      </div>
    </footer>
  );
};

export default Footer;