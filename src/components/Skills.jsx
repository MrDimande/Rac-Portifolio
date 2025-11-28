'use client';

import { motion, useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { fadeInUp, staggerContainer, staggerItem } from '../utils/animations';

const Skills = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [hoveredSkill, setHoveredSkill] = useState(null);

  const skillCategories = [
    {
      category: 'Competências de SIG & Território',
      color: 'from-primary-500 to-primary-600',
      glowColor: 'rgba(217, 70, 239, 0.4)',
      skills: [
        { name: 'SIG (ArcGIS, QGIS)', level: 95 },
        { name: 'Parcelamento territorial', level: 92 },
        { name: 'Relatórios técnicos', level: 90 },
      ],
    },
    {
      category: 'Competências Profissionais',
      color: 'from-accent-cyan to-blue-500',
      glowColor: 'rgba(34, 211, 238, 0.4)',
      skills: [
        { name: 'Mediação de conflitos', level: 88 },
        { name: 'Organização & gestão de processos', level: 92 },
        { name: 'Gestão de agenda e reuniões', level: 90 },
        { name: 'Gestão documental & arquivo', level: 90 },
        { name: 'Atendimento ao público & comunicação institucional', level: 92 },
        { name: 'Redação de correspondência e actas', level: 88 },
        { name: 'Microsoft Office', level: 90 },
      ],
    },
  ];

  const softwareTools = [
    'ArcGIS',
    'QGIS',
    'Microsoft Office (Excel, Word, PowerPoint)',
    'Google Workspace',
    'Outlook / Email corporativo',
    'Microsoft Teams / Zoom',
    'Trello',
    'Slack',
  ];

  return (
    <section id="skills" className="section-padding relative overflow-hidden" ref={ref}>
      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-0 w-96 h-96 bg-primary-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-accent-violet/5 rounded-full blur-3xl" />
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
            Competências Técnicas
          </span>
          <h2 className="section-title">
            <span className="text-white">Competências & </span>
            <span className="gradient-text">Ferramentas</span>
          </h2>
          <p className="section-subtitle mx-auto mt-4">
            Competências desenvolvidas no planeamento territorial, gestão fundiária, SIG, trabalho com comunidades
            e apoio em secretariado e administração
          </p>
        </motion.div>

        {/* Skills grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16"
          variants={staggerContainer}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
        >
          {skillCategories.map((category, catIndex) => (
            <motion.div
              key={catIndex}
              className="glass-card p-6"
              variants={staggerItem}
            >
              {/* Category header */}
              <h3 className="text-lg font-semibold text-white mb-6 flex items-center gap-3">
                <div className={`w-3 h-3 rounded-full bg-gradient-to-r ${category.color}`} />
                {category.category}
              </h3>

              {/* Skills list */}
              <div className="space-y-4">
                {category.skills.map((skill, skillIndex) => (
                  <motion.div
                    key={skillIndex}
                    className="group"
                    onMouseEnter={() => setHoveredSkill(`${catIndex}-${skillIndex}`)}
                    onMouseLeave={() => setHoveredSkill(null)}
                  >
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm text-gray-300 group-hover:text-white transition-colors">
                        {skill.name}
                      </span>
                      <span className="text-xs text-primary-400 font-medium">
                        {skill.level}%
                      </span>
                    </div>

                    {/* Progress bar */}
                    <div className="h-2 bg-dark-700 rounded-full overflow-hidden">
                      <motion.div
                        className={`h-full rounded-full bg-gradient-to-r ${category.color}`}
                        initial={{ width: 0 }}
                        animate={isInView ? { width: `${skill.level}%` } : { width: 0 }}
                        transition={{ 
                          duration: 1, 
                          delay: 0.5 + catIndex * 0.1 + skillIndex * 0.05,
                          ease: [0.22, 1, 0.36, 1]
                        }}
                        style={{
                          boxShadow: hoveredSkill === `${catIndex}-${skillIndex}` 
                            ? `0 0 15px ${category.glowColor}` 
                            : 'none',
                        }}
                      />
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Software & Tools section */}
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          transition={{ delay: 0.8 }}
        >
          <h3 className="text-lg font-semibold text-white text-center mb-8">
            Software & Ferramentas
          </h3>
          <div className="flex flex-wrap justify-center gap-3">
            {softwareTools.map((tool, index) => (
              <motion.span
                key={index}
                className="px-4 py-2 rounded-full glass-card text-sm text-gray-300 hover:text-white hover:border-primary-500/30 transition-all cursor-default group"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
                transition={{ delay: 1 + index * 0.03 }}
                whileHover={{ 
                  scale: 1.05,
                  boxShadow: '0 0 20px rgba(217, 70, 239, 0.3)',
                }}
              >
                {tool}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
