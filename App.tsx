
import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Skills from './components/Skills';
import Experience from './components/Experience';
import AIChat from './components/AIChat';
import { PROJECTS, RESUME_DATA } from './constants';
import { motion } from 'framer-motion';
import { ExternalLink, Github, Mail, MapPin, Send, Phone, Linkedin } from 'lucide-react';

const App: React.FC = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = `Portfolio Inquiry from ${formData.name}`;
    const body = `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`;
    window.location.href = `mailto:${RESUME_DATA.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <div className="min-h-screen">
      <Navbar />
      
      <main>
        <Hero />
        
        {/* Projects Grid */}
        <section id="projects" className="py-24 bg-black/40 scroll-mt-24">
          <div className="container mx-auto px-6">
            <div className="max-w-2xl mb-16">
              <h2 className="text-4xl md:text-5xl font-bold font-display mb-4">Featured <span className="text-blue-500">Creations</span></h2>
              <p className="text-gray-400">Selected work showcasing end-to-end engineering and design.</p>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {PROJECTS.map((project, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="group bg-white/5 border border-white/10 rounded-3xl overflow-hidden hover:border-blue-500/50 transition-all shadow-2xl"
                >
                  <div className="aspect-video relative overflow-hidden">
                    <img 
                      src={project.image} 
                      alt={project.title} 
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-6">
                      <div className="flex gap-3">
                        <button className="p-3 bg-white text-black rounded-full hover:bg-blue-500 hover:text-white transition-all">
                          <ExternalLink size={18} />
                        </button>
                        <button className="p-3 bg-white/10 backdrop-blur-md text-white border border-white/20 rounded-full hover:bg-white hover:text-black transition-all">
                          <Github size={18} />
                        </button>
                      </div>
                    </div>
                  </div>
                  <div className="p-6">
                    <div className="flex flex-wrap gap-2 mb-4">
                      {project.tags.map(tag => (
                        <span key={tag} className="text-[10px] font-bold uppercase tracking-widest text-blue-400 border border-blue-400/20 px-2 py-0.5 rounded-md">{tag}</span>
                      ))}
                    </div>
                    <h3 className="text-xl font-bold mb-3">{project.title}</h3>
                    <p className="text-sm text-gray-400 leading-relaxed mb-4">{project.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <Skills />
        <Experience />

        {/* Contact Section */}
        <section id="contact" className="py-24 relative overflow-hidden scroll-mt-24">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-5xl h-[500px] bg-blue-600/5 rounded-full blur-[120px] -z-10" />
          
          <div className="container mx-auto px-6">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div>
                <h2 className="text-5xl md:text-6xl font-bold font-display mb-8">Let's <span className="text-blue-500">Collaborate</span></h2>
                <p className="text-lg text-gray-400 mb-12 max-w-lg leading-relaxed">
                  I'm always open to discussing data engineering projects, AI/ML research, or modern web design opportunities.
                </p>
                
                <div className="space-y-6">
                  <div className="flex items-center gap-4 group">
                    <div className="p-4 bg-white/5 rounded-2xl border border-white/10 group-hover:bg-blue-600/10 group-hover:border-blue-500/30 transition-all">
                      <Mail className="text-blue-400" />
                    </div>
                    <div>
                      <p className="text-xs text-gray-500 uppercase tracking-widest">Email Me</p>
                      <p className="text-lg font-bold">{RESUME_DATA.email}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 group">
                    <div className="p-4 bg-white/5 rounded-2xl border border-white/10 group-hover:bg-blue-600/10 group-hover:border-blue-500/30 transition-all">
                      <Phone className="text-blue-400" />
                    </div>
                    <div>
                      <p className="text-xs text-gray-500 uppercase tracking-widest">Call Me</p>
                      <p className="text-lg font-bold">+91 {RESUME_DATA.phone}</p>
                    </div>
                  </div>
                  <a 
                    href={RESUME_DATA.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-4 group cursor-pointer"
                  >
                    <div className="p-4 bg-white/5 rounded-2xl border border-white/10 group-hover:bg-blue-600/10 group-hover:border-blue-500/30 transition-all">
                      <Linkedin className="text-blue-400" />
                    </div>
                    <div>
                      <p className="text-xs text-gray-500 uppercase tracking-widest">LinkedIn</p>
                      <p className="text-lg font-bold group-hover:text-blue-400 transition-colors">Connect with me</p>
                    </div>
                  </a>
                  <div className="flex items-center gap-4 group">
                    <div className="p-4 bg-white/5 rounded-2xl border border-white/10 group-hover:bg-blue-600/10 group-hover:border-blue-500/30 transition-all">
                      <MapPin className="text-blue-400" />
                    </div>
                    <div>
                      <p className="text-xs text-gray-500 uppercase tracking-widest">Location</p>
                      <p className="text-lg font-bold">{RESUME_DATA.location}</p>
                    </div>
                  </div>
                </div>
              </div>

              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="p-8 md:p-12 bg-white/5 border border-white/10 rounded-[3rem] shadow-2xl"
              >
                <form className="space-y-6" onSubmit={handleContactSubmit}>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-gray-400 uppercase tracking-widest px-1">Full Name</label>
                      <input 
                        required
                        type="text" 
                        placeholder="John Doe" 
                        value={formData.name}
                        onChange={(e) => setFormData({...formData, name: e.target.value})}
                        className="w-full bg-black/40 border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-blue-500 transition-all" 
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-gray-400 uppercase tracking-widest px-1">Email Address</label>
                      <input 
                        required
                        type="email" 
                        placeholder="john@example.com" 
                        value={formData.email}
                        onChange={(e) => setFormData({...formData, email: e.target.value})}
                        className="w-full bg-black/40 border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-blue-500 transition-all" 
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-gray-400 uppercase tracking-widest px-1">Message</label>
                    <textarea 
                      required
                      rows={4} 
                      placeholder="Tell me about your project..." 
                      value={formData.message}
                      onChange={(e) => setFormData({...formData, message: e.target.value})}
                      className="w-full bg-black/40 border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-blue-500 transition-all resize-none"
                    ></textarea>
                  </div>
                  <button type="submit" className="w-full py-5 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-2xl shadow-lg shadow-blue-500/20 transition-all flex items-center justify-center gap-3 active:scale-[0.98]">
                    Send Message <Send size={20} />
                  </button>
                </form>
              </motion.div>
            </div>
          </div>
        </section>
      </main>

      <footer className="py-12 border-t border-white/5">
        <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-gray-500 text-sm">© 2024 Debadatta Swain. Built with precision and code.</p>
          <div className="flex gap-8 text-sm font-medium text-gray-400">
            <a href="#" className="hover:text-white">Privacy</a>
            <a href="#" className="hover:text-white">Terms</a>
            <a href="#" className="hover:text-white">Credits</a>
          </div>
        </div>
      </footer>

      <AIChat />
    </div>
  );
};

export default App;
