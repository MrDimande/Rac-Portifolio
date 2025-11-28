'use client';

import { motion, useInView } from 'framer-motion';
import {
  BookOpen,
  Calendar,
  ClipboardList,
  Cpu,
  Heart,
  Layers,
  Lightbulb,
  MapPin,
  Sparkles,
  Sun,
  Target,
  Users
} from 'lucide-react';
import Image from 'next/image';
import { useRef } from 'react';
import { fadeInLeft, fadeInRight, fadeInUp, staggerContainer } from '../utils/animations';

const AboutMe = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const highlights = [
    {
      icon: Heart,
      title: 'Comprometida',
      description: 'Compromisso com o impacto positivo de cada projecto no território e nas comunidades.',
    },
    {
      icon: Target,
      title: 'Orientada para resultados',
      description: 'Foco em objectivos claros e em resultados mensuráveis e sustentáveis.',
    },
    {
      icon: Lightbulb,
      title: 'Inovadora',
      description: 'Procura de soluções criativas para desafios complexos de planeamento.',
    },
    {
      icon: Sparkles,
      title: 'Adaptável',
      description: 'Capacidade de actuação em contextos diversos, em constante mudança.',
    },
  ];

  return (
    <section id="about" className="section-padding relative overflow-hidden" ref={ref}>
      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-accent-violet/5 rounded-full blur-3xl" />
      </div>

      <div className="section-container relative z-10">
        {/* Section header */}
        <motion.div
          className="text-center mb-16"
          variants={fadeInUp}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
        >
          <motion.span className="inline-block text-primary-400 text-sm font-medium tracking-wider uppercase mb-4">
            Conheça-me melhor
          </motion.span>
          <h2 className="section-title">
            <span className="text-white">Sobre </span>
            <span className="gradient-text">Mim</span>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          {/* Left side - Image/Visual */}
          <motion.div
            className="relative"
            variants={fadeInLeft}
            initial="hidden"
            animate={isInView ? 'visible' : 'hidden'}
          >
            <div className="relative">
              {/* Main glass card with profile visual */}
              <div className="glass-card p-8 relative overflow-hidden">
                {/* Decorative gradient background */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary-500/10 via-transparent to-accent-violet/10" />
                
                {/* Profile Photo */}
                <motion.div 
                  className="relative aspect-[3/4] rounded-2xl overflow-hidden"
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.3 }}
                >
                  <Image
                    src="/rac.JPG"
                    alt="Rabeca Comé - Graduation Photo"
                    fill
                    className="object-cover object-top"
                    priority
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                  {/* Gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-dark-900/60 via-transparent to-transparent" />
                  
                  {/* Name overlay at bottom */}
                  <div className="absolute bottom-0 left-0 right-0 p-6 text-center">
                    <h3 className="text-2xl font-display font-semibold text-white mb-1 text-glow">
                      Rabeca Comé
                    </h3>
                    <p className="text-primary-300">Planificadora Territorial &amp; Administrativa</p>
                  </div>
                </motion.div>

                {/* Floating badges */}
                <motion.div
                  className="absolute top-4 right-4 glass-card px-4 py-2 rounded-full border border-primary-500/30"
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 3, repeat: Infinity }}
                >
                  <span className="text-sm text-primary-300">✨ Foco no Território</span>
                </motion.div>
                
                <motion.div
                  className="absolute bottom-4 left-4 glass-card px-4 py-2 rounded-full border border-accent-cyan/30"
                  animate={{ y: [0, 10, 0] }}
                  transition={{ duration: 4, repeat: Infinity }}
                >
                  <span className="text-sm text-accent-cyan">🌍 Perspectiva Comunitária</span>
                </motion.div>
              </div>

              {/* Decorative elements */}
              <div className="absolute -z-10 top-4 left-4 w-full h-full rounded-2xl border border-primary-500/20" />
              <div className="absolute -z-20 top-8 left-8 w-full h-full rounded-2xl border border-accent-violet/10" />
            </div>

            {/* Empreendimentos under the photo */}
            <div className="mt-6 space-y-3">
              <p className="text-xs text-primary-300 tracking-[0.25em] uppercase mb-1">
                Empreendimentos
              </p>
              <div className="space-y-3 text-sm">
                <div className="glass-card-hover px-4 py-3 rounded-xl border border-white/5">
                  <p className="text-white font-semibold mb-1">CEO – Variety Perfumaria</p>
                  <p className="text-gray-300 leading-relaxed text-xs">
                    Lidera a gestão estratégica e operacional de uma marca dedicada a fragrâncias modernas e acessíveis,
                    com foco em experiência do cliente, expansão de catálogo e posicionamento da marca.
                  </p>
                </div>
                <div className="glass-card-hover px-4 py-3 rounded-xl border border-white/5">
                  <p className="text-white font-semibold mb-1">Co-founder – BrainyWrite</p>
                  <p className="text-gray-300 leading-relaxed text-xs">
                    Co-fundadora de uma plataforma de assessoria académica e criativa, dedicada a revisão, desenvolvimento
                    de conteúdos, consultoria metodológica e aprimoramento da comunicação escrita.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right side - Content */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate={isInView ? 'visible' : 'hidden'}
          >
            <motion.div variants={fadeInRight} className="space-y-6">
              <p className="text-lg text-gray-300 leading-relaxed">
                Sou uma profissional dedicada, com formação em{' '}
                <span className="text-primary-400 font-medium">planeamento e ordenamento territorial</span>{' '}
                e experiência em{' '}
                <span className="text-accent-cyan font-medium">gestão fundiária, SIG</span>{' '}
                e em trabalho directo com comunidades.
              </p>
              
              <p className="text-gray-400 leading-relaxed">
                Tenho particular interesse em processos que aproximam as populações das decisões
                sobre o território, integrando evidência técnica com sensibilidade social e
                respeito pelos contextos locais. Paralelamente, desempenho funções de assistente
                administrativa, assegurando a organização de processos, o apoio administrativo e
                um atendimento profissional e cuidado.
              </p>

              <p className="text-gray-400 leading-relaxed">
                Procuro contribuir para projectos que promovam cidades e comunidades mais justas,
                inclusivas e sustentáveis, mantendo um compromisso com a aprendizagem contínua
                e com a qualidade do trabalho realizado.
              </p>

              <p className="text-gray-400 leading-relaxed">
                Actualmente colaboro como <span className="text-primary-400 font-medium">consultora e pesquisadora</span>
                na <span className="text-accent-cyan font-medium">BMC Pro Services</span>, apoiando estudos e projectos
                ligados ao planeamento territorial e ao cadastro. Estou disponível para estabelecer novas parcerias
                em iniciativas que valorizem o conhecimento técnico, o rigor administrativo e o trabalho próximo com
                comunidades.
              </p>

              <div className="pt-6 space-y-6 border-t border-white/5">
                <div>
                  <p className="text-xs text-primary-300 tracking-[0.25em] uppercase mb-3">
                    Áreas de interesse
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                    {[
                      { label: 'Planeamento urbano sustentável', icon: MapPin },
                      { label: 'Regularização e gestão fundiária', icon: Layers },
                      { label: 'Participação comunitária em decisões territoriais', icon: Users },
                      {
                        label: 'Secretariado e organização administrativa de processos',
                        icon: ClipboardList,
                      },
                    ].map((area) => (
                      <div
                        key={area.label}
                        className="glass-card-hover px-4 py-3 rounded-xl flex items-start gap-3 border border-white/5"
                      >
                        <div className="mt-1 w-8 h-8 rounded-full bg-primary-500/10 flex items-center justify-center border border-primary-500/40">
                          <area.icon className="w-4 h-4 text-primary-300" />
                        </div>
                        <span className="text-gray-300 leading-relaxed">{area.label}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="text-xs text-primary-300 tracking-[0.25em] uppercase mb-3">
                    Hobbies &amp; interesses
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                    <div className="glass-card-hover px-4 py-3 rounded-xl border border-white/5">
                      <div className="flex items-center gap-2 mb-1">
                        <Cpu className="w-4 h-4 text-primary-300" />
                        <p className="text-white font-semibold">Auto didática</p>
                      </div>
                      <p className="text-gray-300 leading-relaxed text-xs">
                        Aprender constantemente e desenvolver competências técnicas e administrativas.
                      </p>
                    </div>
                    <div className="glass-card-hover px-4 py-3 rounded-xl border border-white/5">
                      <div className="flex items-center gap-2 mb-1">
                        <BookOpen className="w-4 h-4 text-primary-300" />
                        <p className="text-white font-semibold">Leitura e escrita</p>
                      </div>
                      <p className="text-gray-300 leading-relaxed text-xs">
                        Interesse por livros sobre desenvolvimento urbano, sustentabilidade, liderança feminina e gestão,
                        bem como pela escrita reflexiva.
                      </p>
                    </div>
                    <div className="glass-card-hover px-4 py-3 rounded-xl border border-white/5">
                      <div className="flex items-center gap-2 mb-1">
                        <Sun className="w-4 h-4 text-primary-300" />
                        <p className="text-white font-semibold">Actividades ao ar livre</p>
                      </div>
                      <p className="text-gray-300 leading-relaxed text-xs">
                        Caminhadas, visitas a comunidades e exploração de novos lugares, mantendo um contacto próximo com
                        a natureza e com diferentes realidades territoriais.
                      </p>
                    </div>
                    <div className="glass-card-hover px-4 py-3 rounded-xl border border-white/5">
                      <div className="flex items-center gap-2 mb-1">
                        <Calendar className="w-4 h-4 text-primary-300" />
                        <p className="text-white font-semibold">Organização &amp; planeamento pessoal</p>
                      </div>
                      <p className="text-gray-300 leading-relaxed text-xs">
                        Criação de planners, organização do tempo e optimização de rotinas para equilibrar vida pessoal,
                        estudos, trabalho e projectos.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Highlights grid */}
            <motion.div
              className="grid grid-cols-2 gap-4 mt-8"
              variants={staggerContainer}
            >
              {highlights.map((item, index) => (
                <motion.div
                  key={index}
                  className="glass-card p-4 group hover:border-primary-500/30 transition-all duration-300"
                  variants={fadeInUp}
                  whileHover={{ y: -4 }}
                >
                  <item.icon className="w-8 h-8 text-primary-400 mb-3 group-hover:scale-110 transition-transform" />
                  <h4 className="font-medium text-white mb-1">{item.title}</h4>
                  <p className="text-sm text-gray-400">{item.description}</p>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutMe;
