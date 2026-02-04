
import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, MapPin, Calendar } from 'lucide-react';
import { EXPERIENCES } from '../constants';

const Experience: React.FC = () => {
  return (
    <section id="experience" className="py-24 scroll-mt-24">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-6">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold font-display mb-4">Work <span className="text-blue-500">Journey</span></h2>
            <p className="text-gray-400 max-w-xl">Hands-on experience in industrial data analytics and problem-solving.</p>
          </div>
        </div>

        <div className="space-y-12">
          {EXPERIENCES.map((exp, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative pl-8 md:pl-0"
            >
              <div className="grid md:grid-cols-[1fr_2px_2fr] gap-8 md:gap-16">
                <div className="text-right hidden md:block">
                  <span className="text-blue-500 font-bold font-display text-lg">{exp.period}</span>
                  <p className="text-gray-500 text-sm mt-1">{exp.location}</p>
                </div>

                <div className="absolute left-0 md:static flex justify-center">
                  <div className="w-1 md:w-0.5 h-full bg-blue-500/20 relative">
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-blue-500 shadow-[0_0_15px_rgba(59,130,246,0.5)]" />
                  </div>
                </div>

                <div className="bg-white/5 border border-white/10 p-8 rounded-3xl hover:bg-white/10 transition-all">
                  <div className="md:hidden flex items-center gap-4 mb-4 text-xs font-bold text-blue-500 uppercase tracking-widest">
                    <Calendar size={14} /> {exp.period}
                  </div>
                  <h3 className="text-2xl font-bold mb-1">{exp.role}</h3>
                  <div className="flex items-center gap-2 text-gray-400 mb-6 font-medium">
                    <Briefcase size={18} className="text-blue-500" /> {exp.company}
                    <span className="mx-2 text-gray-700">|</span>
                    <MapPin size={16} /> {exp.location}
                  </div>
                  <ul className="space-y-4">
                    {exp.highlights.map((h, i) => (
                      <li key={i} className="flex gap-4 text-gray-400 leading-relaxed">
                        <span className="mt-2.5 w-1.5 h-1.5 rounded-full bg-blue-500 shrink-0" />
                        {h}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
