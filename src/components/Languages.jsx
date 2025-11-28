'use client';

import { motion, useInView } from 'framer-motion';
import { Globe } from 'lucide-react';
import { useRef } from 'react';
import { fadeInUp, staggerContainer, staggerItem } from '../utils/animations';

const Languages = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const languages = [
    {
      name: 'Português',
      level: 'Nativo',
      proficiency: 100,
      flag: '🇵🇹',
      description: 'Falante nativa, com excelente capacidade de comunicação oral e escrita.',
    },
    {
      name: 'Inglês',
      level: 'Fluente',
      proficiency: 95,
      flag: '🇬🇧',
      description: 'Domínio fluente em contextos académicos e profissionais.',
    },
    {
      name: 'Francês',
      level: 'Intermédio',
      proficiency: 65,
      flag: '🇫🇷',
      description: 'Capacidade de comunicação em situações do quotidiano e em contextos profissionais básicos.',
    },
  ];

  const getLevelColor = (proficiency) => {
    if (proficiency >= 90) return 'from-emerald-400 to-green-500';
    if (proficiency >= 70) return 'from-accent-cyan to-blue-500';
    return 'from-amber-400 to-orange-500';
  };

  const getLevelGlow = (proficiency) => {
    if (proficiency >= 90) return 'rgba(52, 211, 153, 0.4)';
    if (proficiency >= 70) return 'rgba(34, 211, 238, 0.4)';
    return 'rgba(251, 191, 36, 0.4)';
  };

  return (
    <section id="languages" className="section-padding relative overflow-hidden" ref={ref}>
      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 w-[800px] h-[800px] bg-accent-violet/3 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
      </div>

      <div className="section-container relative z-10">
        {/* Section header */}
        <motion.div
          className="text-center mb-16"
          variants={fadeInUp}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
        >
          <span className="inline-block text-primary-400 text-sm font-medium tracking-wider uppercase mb-4">
            Comunicação Multilingue
          </span>
          <h2 className="section-title">
            <span className="text-white">Competência </span>
            <span className="gradient-text">Linguística</span>
          </h2>
          <p className="section-subtitle mx-auto mt-4">
            Competências linguísticas que permitem uma comunicação eficaz em contextos multiculturais
          </p>
        </motion.div>

        {/* Languages grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto"
          variants={staggerContainer}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
        >
          {languages.map((lang, index) => (
            <motion.div
              key={index}
              className="group"
              variants={staggerItem}
            >
              <motion.div
                className="glass-card-hover p-8 text-center h-full relative overflow-hidden"
                whileHover={{ y: -8 }}
              >
                {/* Glow effect */}
                <div 
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  style={{
                    background: `radial-gradient(circle at center, ${getLevelGlow(lang.proficiency)} 0%, transparent 70%)`,
                  }}
                />

                {/* Flag emoji */}
                <motion.div
                  className="text-6xl mb-4"
                  whileHover={{ scale: 1.2, rotate: [0, -10, 10, 0] }}
                  transition={{ duration: 0.5 }}
                >
                  {lang.flag}
                </motion.div>

                {/* Language name */}
                <h3 className="text-xl font-semibold text-white mb-2">
                  {lang.name}
                </h3>

                {/* Level badge */}
                <span className={`inline-block px-4 py-1 rounded-full text-sm font-medium mb-4 bg-gradient-to-r ${getLevelColor(lang.proficiency)} text-white`}>
                  {lang.level}
                </span>

                {/* Circular progress indicator */}
                <div className="relative w-24 h-24 mx-auto mb-4">
                  <svg className="w-full h-full transform -rotate-90">
                    {/* Background circle */}
                    <circle
                      cx="48"
                      cy="48"
                      r="40"
                      fill="none"
                      stroke="rgba(255, 255, 255, 0.1)"
                      strokeWidth="6"
                    />
                    {/* Progress circle */}
                    <motion.circle
                      cx="48"
                      cy="48"
                      r="40"
                      fill="none"
                      stroke={`url(#gradient-${index})`}
                      strokeWidth="6"
                      strokeLinecap="round"
                      initial={{ strokeDasharray: '0 251.2' }}
                      animate={isInView ? { 
                        strokeDasharray: `${(lang.proficiency / 100) * 251.2} 251.2` 
                      } : { strokeDasharray: '0 251.2' }}
                      transition={{ duration: 1.5, delay: 0.5 + index * 0.2 }}
                      style={{
                        filter: `drop-shadow(0 0 8px ${getLevelGlow(lang.proficiency)})`,
                      }}
                    />
                    {/* Gradient definition */}
                    <defs>
                      <linearGradient id={`gradient-${index}`} x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor={lang.proficiency >= 90 ? '#34d399' : lang.proficiency >= 70 ? '#22d3ee' : '#fbbf24'} />
                        <stop offset="100%" stopColor={lang.proficiency >= 90 ? '#22c55e' : lang.proficiency >= 70 ? '#3b82f6' : '#f97316'} />
                      </linearGradient>
                    </defs>
                  </svg>
                  {/* Percentage text */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-2xl font-bold text-white">{lang.proficiency}%</span>
                  </div>
                </div>

                {/* Description */}
                <p className="text-sm text-gray-400 leading-relaxed">
                  {lang.description}
                </p>

                {/* Globe icon decoration */}
                <Globe className="absolute bottom-4 right-4 w-8 h-8 text-white/5 group-hover:text-primary-500/20 transition-colors" />
              </motion.div>
            </motion.div>
          ))}
        </motion.div>

        {/* Additional note */}
        <motion.p
          className="text-center text-gray-400 mt-12"
          variants={fadeInUp}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          transition={{ delay: 1 }}
        >
          Actualmente a aprender <span className="text-primary-400">Espanhol</span>, com o objectivo de alargar as competências de comunicação.
        </motion.p>
      </div>
    </section>
  );
};

export default Languages;
