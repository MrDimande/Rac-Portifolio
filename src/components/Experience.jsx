'use client';

import { motion, useInView } from 'framer-motion';
import { Briefcase, Calendar, MapPin } from 'lucide-react';
import { useRef } from 'react';
import { fadeInRight, fadeInUp, staggerContainer } from '../utils/animations';

const Experience = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const experiences = [
    {
      title: 'Consultora e Pesquisadora',
      company: 'BMC Pro Services',
      location: 'Moçambique',
      period: '2025 – Presente',
      regime: 'Consultoria e pesquisa',
      description:
        'Prestação de serviços de consultoria e pesquisa em temas de planeamento territorial, gestão fundiária e análise de dados, apoiando projectos desenvolvidos pela BMC Pro Services.',
      achievements: [
        'Colaboração em estudos e relatórios técnicos para apoio à decisão',
        'Recolha e sistematização de informação territorial e socioeconómica',
        'Apoio a equipas multidisciplinares em tarefas de análise e síntese de dados',
      ],
    },
    {
      title: 'Planeamento Territorial',
      company: 'Projecto de Planeamento Territorial de Moamba',
      location: 'Moamba, Moçambique',
      period: '2022 – 2023',
      regime: 'Estágio',
      description:
        'Participação em actividades de planeamento e ordenamento territorial no distrito de Moamba, incluindo análise espacial, propostas de uso do solo e apoio à tomada de decisão das autoridades locais.',
      achievements: [
        'Mapeamento de áreas prioritárias para expansão urbana e protecção ambiental',
        'Consolidação de bases de dados georreferenciados para o distrito',
        'Contribuição para propostas de uso e ocupação do solo ajustadas à realidade local',
      ],
    },
    {
      title: 'Cadastro Territorial',
      company: 'Projecto de Cadastro Territorial de Boane',
      location: 'Boane, Moçambique',
      period: '2022 – 2023',
      regime: 'Estágio',
      description:
        'Colaboração em trabalhos de levantamento e actualização cadastral no município de Boane, com enfoque na recolha de dados no terreno e na organização de informação fundiária.',
      achievements: [
        'Recolha e tratamento de dados de parcelas utilizando ferramentas SIG',
        'Apoio a processos de regularização fundiária de agregados familiares',
        'Melhoria da organização de processos administrativos relacionados com o cadastro',
      ],
    },
    {
      title: 'Criadora e Estratégia de Conteúdo',
      company: 'Trabalho independente',
      location: 'Contexto internacional',
      period: '2018 - 2020',
      description:
        'Desenvolvimento de conteúdos multimédia para diversas organizações, criando narrativas visuais e escritas adaptadas a diferentes públicos e canais.',
      achievements: [
        'Constituição de um portefólio com mais de 50 projectos',
        'Colaboração com mais de 15 marcas e entidades',
        'Crescimento de comunidade digital para mais de 10 000 seguidores',
      ],
    },
    {
      title: 'Assistente Júnior de Comunicação',
      company: 'Media House ABC',
      location: 'Maputo, Moçambique',
      period: '2017 - 2018',
      description:
        'Apoio às actividades diárias de comunicação, produção de conteúdos e monitorização de meios, consolidando conhecimentos nas bases da comunicação estratégica.',
      achievements: [
        'Conclusão de programa de formação em comunicação',
        'Participação em campanhas de grande alcance',
        'Reforço de competências de escrita e edição',
      ],
    },
  ];

  return (
    <section id="experience" className="section-padding relative overflow-hidden" ref={ref}>
      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 right-0 w-96 h-96 bg-primary-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 left-0 w-96 h-96 bg-accent-cyan/5 rounded-full blur-3xl" />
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
            Percurso profissional
          </span>
          <h2 className="section-title">
            <span className="text-white">Experiência </span>
            <span className="gradient-text">Profissional</span>
          </h2>
          <p className="section-subtitle mx-auto mt-4">
            Um percurso marcado por aprendizagem contínua e contributos significativos
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Neon timeline line */}
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-px">
            <motion.div
              className="h-full bg-gradient-to-b from-primary-500 via-accent-violet to-accent-cyan"
              initial={{ scaleY: 0 }}
              animate={isInView ? { scaleY: 1 } : { scaleY: 0 }}
              transition={{ duration: 1.5, ease: 'easeOut' }}
              style={{ 
                originY: 0,
                boxShadow: '0 0 20px rgba(217, 70, 239, 0.5)',
              }}
            />
          </div>

          {/* Timeline items */}
          <motion.div
            className="space-y-12"
            variants={staggerContainer}
            initial="hidden"
            animate={isInView ? 'visible' : 'hidden'}
          >
            {experiences.map((exp, index) => (
              <motion.div
                key={index}
                className={`relative flex items-center ${
                  index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                }`}
                variants={fadeInRight}
              >
                {/* Timeline dot */}
                <motion.div
                  className="absolute left-8 md:left-1/2 w-4 h-4 -translate-x-1/2 z-10"
                  initial={{ scale: 0 }}
                  animate={isInView ? { scale: 1 } : { scale: 0 }}
                  transition={{ delay: 0.3 + index * 0.2 }}
                >
                  <div className="neon-dot" />
                </motion.div>

                {/* Content card */}
                <div className={`w-full md:w-1/2 ${index % 2 === 0 ? 'md:pr-16 pl-20 md:pl-0' : 'md:pl-16 pl-20'}`}>
                  <motion.div
                    className="glass-card-hover p-6 relative overflow-hidden group"
                    whileHover={{ y: -4 }}
                  >
                    {/* Glow effect on hover */}
                    <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary-500 to-transparent" />
                    </div>

                    {/* Period and regime */}
                    <div className="flex flex-col gap-1 mb-3 text-primary-400 text-sm">
                      <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4" />
                        <span className="font-medium">{exp.period}</span>
                      </div>
                      {exp.regime && (
                        <span className="text-xs text-primary-300">
                          Regime: {exp.regime}
                        </span>
                      )}
                    </div>

                    {/* Title */}
                    <h3 className="text-xl font-semibold text-white mb-1">
                      {exp.title}
                    </h3>

                    {/* Company & Location */}
                    <div className="flex flex-wrap items-center gap-4 text-gray-400 text-sm mb-4">
                      <span className="flex items-center gap-1">
                        <Briefcase className="w-4 h-4" />
                        {exp.company}
                      </span>
                      <span className="flex items-center gap-1">
                        <MapPin className="w-4 h-4" />
                        {exp.location}
                      </span>
                    </div>

                    {/* Description */}
                    <p className="text-gray-400 text-sm leading-relaxed mb-4">
                      {exp.description}
                    </p>

                    {/* Achievements */}
                    <div className="space-y-2">
                      {exp.achievements.map((achievement, i) => (
                        <div key={i} className="flex items-center gap-2">
                          <div className="w-1.5 h-1.5 rounded-full bg-primary-400" />
                          <span className="text-sm text-gray-300">{achievement}</span>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                </div>

                {/* Spacer for alternating layout */}
                <div className="hidden md:block w-1/2" />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
