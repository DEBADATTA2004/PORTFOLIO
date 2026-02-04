
import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Github, Linkedin, Mail, FileText } from 'lucide-react';
import { RESUME_DATA } from '../constants';

const Hero: React.FC = () => {
  return (
    <section id="about" className="relative min-h-screen flex items-center pt-20 overflow-hidden scroll-mt-24">
      {/* Background Orbs */}
      <div className="absolute top-1/4 -left-20 w-96 h-96 bg-blue-600/20 rounded-full blur-[120px] -z-10 animate-pulse" />
      <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-purple-600/20 rounded-full blur-[120px] -z-10 animate-pulse delay-1000" />
      
      <div className="container mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-blue-500/30 bg-blue-500/10 text-blue-400 text-xs font-semibold mb-6"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
            </span>
            Available for Internships & Projects
          </motion.div>
          
          <h1 className="text-5xl md:text-7xl font-bold font-display leading-tight mb-6">
            Architecting <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">
              Future Solutions
            </span>
          </h1>
          
          <p className="text-lg text-gray-400 mb-8 max-w-lg leading-relaxed">
            I am <span className="text-white font-semibold">{RESUME_DATA.name}</span>, a CSE student focused on AI/ML and Data Analytics. I blend engineering precision with UI/UX creativity.
          </p>
          
          <div className="flex flex-wrap gap-4 mb-10">
            <a 
              href="#projects"
              onClick={(e) => {
                e.preventDefault();
                const elem = document.getElementById('projects');
                if(elem) elem.scrollIntoView({ behavior: 'smooth', block: 'start' });
              }}
              className="group relative px-8 py-4 bg-white text-black font-bold rounded-xl overflow-hidden shadow-[0_0_30px_rgba(255,255,255,0.1)] transition-all hover:scale-105 active:scale-95 flex items-center gap-2"
            >
              Explore Work <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </a>
            
            <a 
              href={RESUME_DATA.resume}
              className="group relative px-8 py-4 bg-white/5 border border-white/10 text-white font-bold rounded-xl overflow-hidden transition-all hover:bg-white/10 hover:scale-105 active:scale-95 flex items-center gap-2"
            >
              <FileText size={18} className="text-blue-500" /> Resume
            </a>
          </div>

          <div className="flex items-center gap-6 mb-12">
            <div className="flex items-center gap-3">
              {[
                { icon: Github, href: RESUME_DATA.github, label: "GitHub" },
                { icon: Linkedin, href: RESUME_DATA.linkedin, label: "LinkedIn" },
                { icon: Mail, href: `mailto:${RESUME_DATA.email}`, label: "Email" }
              ].map((social, i) => (
                <a 
                  key={i} 
                  href={social.href} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="p-3 rounded-xl border border-white/10 bg-white/5 text-gray-400 hover:text-white hover:border-white/20 hover:bg-white/10 transition-all flex items-center gap-2"
                  title={social.label}
                >
                  <social.icon size={20} />
                </a>
              ))}
            </div>
            <div className="h-4 w-[1px] bg-white/10"></div>
            <a 
              href={RESUME_DATA.github} 
              target="_blank" 
              className="text-sm font-medium text-gray-500 hover:text-blue-400 transition-colors flex items-center gap-2"
            >
              <Github size={16} /> View GitHub Repos
            </a>
          </div>

          <div className="grid grid-cols-3 gap-8 pt-8 border-t border-white/10">
            <div>
              <p className="text-2xl font-bold text-white">7.0</p>
              <p className="text-xs text-gray-500 uppercase tracking-wider">CGPA Avg</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-white">10+</p>
              <p className="text-xs text-gray-500 uppercase tracking-wider">Projects</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-white">2+</p>
              <p className="text-xs text-gray-500 uppercase tracking-wider">Platforms</p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="relative hidden md:block"
        >
          <div className="relative z-10 w-full aspect-square rounded-3xl overflow-hidden border border-white/10 bg-gradient-to-br from-gray-900 to-black shadow-2xl group">
             <img 
              src="https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&q=80&w=1000" 
              alt="Profile Illustration" 
              className="w-full h-full object-cover grayscale opacity-50 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700" 
            />
            {/* Overlay Grid UI */}
            <div className="absolute inset-0 p-8 flex flex-col justify-end">
              <div className="backdrop-blur-md bg-white/5 border border-white/10 p-4 rounded-2xl">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-10 h-10 rounded-full bg-blue-500 flex items-center justify-center font-bold">DS</div>
                  <div>
                    <h4 className="text-sm font-bold">Current Focus</h4>
                    <p className="text-[10px] text-gray-400">Generative AI & Data Pipelines</p>
                  </div>
                </div>
                <div className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden">
                  <div className="h-full bg-blue-500 w-[85%] rounded-full animate-pulse" />
                </div>
              </div>
            </div>
          </div>
          {/* Geometric Accents */}
          <div className="absolute -top-6 -right-6 w-32 h-32 border-2 border-blue-500/20 rounded-full -z-10" />
          <div className="absolute -bottom-6 -left-6 w-24 h-24 bg-purple-500/20 rounded-xl -z-10 rotate-12" />
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
