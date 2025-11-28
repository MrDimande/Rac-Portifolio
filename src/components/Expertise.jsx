'use client';

import { motion, useInView } from 'framer-motion';
import {
    BarChart,
    FileText,
    Globe,
    Heart,
    Megaphone,
    MessageSquare,
    Palette,
    Users
} from 'lucide-react';
import { useRef } from 'react';
import { fadeInUp, gridStagger, staggerContainer } from '../utils/animations';

const Expertise = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const expertiseAreas = [
    {
      icon: Globe,
      title: 'Planeamento Territorial',
      description: 'Desenvolvimento de planos territoriais que equilibram crescimento urbano, ambiente e inclusão social.',
      color: 'from-primary-500 to-primary-600',
      shadowColor: 'rgba(217, 70, 239, 0.3)',
    },
    {
      icon: FileText,
      title: 'Gestão Fundiária & Cadastro',
      description: 'Organização e análise de informação fundiária para apoiar decisões justas e transparentes.',
      color: 'from-accent-cyan to-blue-500',
      shadowColor: 'rgba(34, 211, 238, 0.3)',
    },
    {
      icon: BarChart,
      title: 'Análise Espacial & SIG',
      description: 'Utilização de Sistemas de Informação Geográfica para transformar dados em mapas e insights estratégicos.',
      color: 'from-accent-violet to-purple-600',
      shadowColor: 'rgba(139, 92, 246, 0.3)',
    },
    {
      icon: Palette,
      title: 'Desenho Urbano & Visualização',
      description: 'Criação de cenários visuais para comunicar propostas urbanas de forma clara e envolvente.',
      color: 'from-accent-rose to-red-500',
      shadowColor: 'rgba(251, 113, 133, 0.3)',
    },
    {
      icon: MessageSquare,
      title: 'Comunicação Técnica',
      description: 'Produção de relatórios, pareceres e conteúdos acessíveis para diferentes públicos e decisores.',
      color: 'from-amber-400 to-orange-500',
      shadowColor: 'rgba(251, 191, 36, 0.3)',
    },
    {
      icon: Users,
      title: 'Participação Comunitária',
      description: 'Facilitação de processos participativos que integram comunidades no planeamento do território.',
      color: 'from-emerald-400 to-green-500',
      shadowColor: 'rgba(52, 211, 153, 0.3)',
    },
    {
      icon: Heart,
      title: 'Impacto Social',
      description: 'Projetos orientados para melhorar a qualidade de vida e reduzir desigualdades territoriais.',
      color: 'from-pink-400 to-rose-500',
      shadowColor: 'rgba(244, 114, 182, 0.3)',
    },
    {
      icon: Megaphone,
      title: 'Advocacia & Políticas Públicas',
      description: 'Apoio à definição de políticas e estratégias que promovem cidades mais resilientes e inclusivas.',
      color: 'from-indigo-400 to-indigo-600',
      shadowColor: 'rgba(129, 140, 248, 0.3)',
    },
  ];

  return (
    <section id="expertise" className="section-padding relative overflow-hidden" ref={ref}>
      {/* Background elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-0 w-[500px] h-[500px] bg-primary-500/5 rounded-full blur-3xl -translate-y-1/2 -translate-x-1/2" />
        <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-accent-violet/5 rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />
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
            What I Do Best
          </span>
          <h2 className="section-title">
            <span className="text-white">Areas of </span>
            <span className="gradient-text">Expertise</span>
          </h2>
          <p className="section-subtitle mx-auto mt-4">
            Combining creativity, strategy, and dedication to deliver exceptional results
          </p>
        </motion.div>

        {/* Expertise grid */}
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
          variants={staggerContainer}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
        >
          {expertiseAreas.map((area, index) => (
            <motion.div
              key={index}
              className="group relative"
              variants={fadeInUp}
              custom={index}
              transition={{ delay: gridStagger(index, 4) }}
            >
              <div className="glass-card-hover p-6 h-full relative overflow-hidden">
                {/* Gradient overlay on hover */}
                <div 
                  className="absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-500"
                  style={{
                    background: `linear-gradient(135deg, ${area.shadowColor} 0%, transparent 100%)`,
                  }}
                />

                {/* Icon container */}
                <motion.div
                  className={`w-14 h-14 rounded-xl bg-gradient-to-br ${area.color} flex items-center justify-center mb-5 shadow-lg`}
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  transition={{ type: 'spring', stiffness: 400 }}
                  style={{
                    boxShadow: `0 10px 30px ${area.shadowColor}`,
                  }}
                >
                  <area.icon className="w-7 h-7 text-white" />
                </motion.div>

                {/* Content */}
                <h3 className="text-lg font-semibold text-white mb-3 group-hover:text-primary-300 transition-colors">
                  {area.title}
                </h3>
                <p className="text-gray-400 text-sm leading-relaxed">
                  {area.description}
                </p>

                {/* Decorative corner accent */}
                <div className="absolute bottom-0 right-0 w-16 h-16 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <div className={`absolute bottom-0 right-0 w-8 h-8 bg-gradient-to-br ${area.color} rounded-tl-xl opacity-20`} />
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          className="text-center mt-12"
          variants={fadeInUp}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          transition={{ delay: 0.8 }}
        >
          <p className="text-gray-400 mb-4">
            Interested in working together?
          </p>
          <motion.a
            href="#contact"
            className="inline-flex items-center gap-2 text-primary-400 font-medium hover:text-primary-300 transition-colors"
            whileHover={{ x: 5 }}
          >
            Let's discuss your project
            <span className="text-xl">→</span>
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
};

export default Expertise;
