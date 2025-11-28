'use client';

import { motion, useInView } from 'framer-motion';
import { Award, BookOpen, GraduationCap, Star } from 'lucide-react';
import { useRef } from 'react';
import { fadeInUp, gridStagger, staggerContainer } from '../utils/animations';

const Education = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const educationItems = [
    {
      degree: "Licenciatura em Planeamento e Ordenamento Territorial",
      institution: 'Universidade Pedagógica de Maputo',
      year: '2019',
      description: 'Formação superior em planeamento e ordenamento territorial, com ênfase em gestão fundiária, SIG, análise espacial e planeamento urbano sustentável.',
      icon: GraduationCap,
      highlight: 'Enfoque em Gestão Fundiária e SIG',
    },
    {
      degree: 'SRMP',
      institution: 'Rovuma LNG / MozUp',
      year: '2025',
      description: 'Programa de capacitação em SRMP, orientado para o relacionamento com comunidades, o desenvolvimento local e o enquadramento de grandes projectos.',
      icon: Award,
      highlight: 'Capacitação em SRMP',
    },
    {
      degree: 'KoboCollect & Betterrides',
      institution: 'Transdata',
      year: '2025',
      description: 'Formação em recolha e gestão de dados de campo, com recurso às plataformas KoboCollect e Betterrides.',
      icon: BookOpen,
      highlight: 'Utilização de ferramentas de recolha de dados',
    },
    {
      degree: 'Secretariado e Administração',
      institution: 'Wake-Up Maputo',
      year: '2024',
      description: 'Curso de secretariado e administração, com incidência em apoio administrativo, atendimento e organização de processos internos.',
      icon: Star,
      highlight: 'Competências em gestão administrativa',
    },
  ];

  return (
    <section id="education" className="section-padding relative overflow-hidden" ref={ref}>
      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 w-[600px] h-[600px] bg-accent-violet/5 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-primary-500/5 rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />
      </div>

      {/* Grid pattern */}
      <div 
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)
          `,
          backgroundSize: '60px 60px',
        }}
      />

      <div className="section-container relative z-10">
        {/* Section header */}
        <motion.div
          className="text-center mb-16"
          variants={fadeInUp}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
        >
          <span className="inline-block text-primary-400 text-sm font-medium tracking-wider uppercase mb-4">
            Formação Académica
          </span>
          <h2 className="section-title">
            <span className="text-white">Educação & </span>
            <span className="gradient-text">Qualificações</span>
          </h2>
          <p className="section-subtitle mx-auto mt-4">
            Aprendizagem contínua ao serviço do planeamento territorial
          </p>
        </motion.div>

        {/* Education grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
          variants={staggerContainer}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
        >
          {educationItems.map((item, index) => (
            <motion.div
              key={index}
              className="group"
              variants={fadeInUp}
              custom={index}
              transition={{ delay: gridStagger(index, 2) }}
            >
              <div className="glass-card-hover p-6 h-full relative overflow-hidden">
                {/* Top accent line */}
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary-500 via-accent-violet to-accent-cyan opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                <div className="flex items-start gap-5">
                  {/* Icon */}
                  <motion.div
                    className="flex-shrink-0 w-16 h-16 rounded-2xl bg-gradient-to-br from-primary-500/20 to-accent-violet/20 flex items-center justify-center border border-primary-500/20 group-hover:border-primary-500/40 transition-colors"
                    whileHover={{ scale: 1.05, rotate: 5 }}
                  >
                    <item.icon className="w-8 h-8 text-primary-400" />
                  </motion.div>

                  {/* Content */}
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm text-primary-400 font-medium">{item.year}</span>
                      <span className="text-xs px-3 py-1 rounded-full bg-primary-500/10 text-primary-300 border border-primary-500/20">
                        {item.highlight}
                      </span>
                    </div>
                    
                    <h3 className="text-lg font-semibold text-white mb-1 group-hover:text-primary-300 transition-colors">
                      {item.degree}
                    </h3>
                    
                    <p className="text-sm text-accent-cyan mb-3">
                      {item.institution}
                    </p>
                    
                    <p className="text-sm text-gray-400 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>

                {/* Decorative corner */}
                <div className="absolute bottom-0 right-0 w-20 h-20">
                  <div className="absolute bottom-0 right-0 w-full h-full bg-gradient-to-br from-transparent to-primary-500/5 rounded-tl-full" />
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Additional certifications banner */}
        <motion.div
          className="mt-12"
          variants={fadeInUp}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          transition={{ delay: 0.6 }}
        >
          <div className="glass-card p-6 text-center relative overflow-hidden">
            {/* Animated gradient background */}
            <div className="absolute inset-0 bg-gradient-to-r from-primary-500/5 via-accent-violet/5 to-accent-cyan/5 animate-gradient-x" />
            
            <div className="relative z-10">
              <p className="text-gray-400 mb-2">
                Compromisso com a atualização técnica
              </p>
              <p className="text-lg text-white">
                Atualmente a aprofundar competências em{' '}
                <span className="text-primary-400">SIG Avançado</span> e{' '}
                <span className="text-accent-cyan">Planeamento Urbano Sustentável</span>
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Education;
