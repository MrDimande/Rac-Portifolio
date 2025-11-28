'use client';

import { motion, useInView } from 'framer-motion';
import { ClipboardList, Layers, Map, Search, Users } from 'lucide-react';
import { useRef } from 'react';
import { fadeInUp, staggerContainer, staggerItem } from '../utils/animations';

const services = [
  {
    icon: Map,
    title: 'Consultoria em Planeamento Territorial',
    description:
      'Apoio técnico para elaboração de planos de uso do solo, análises espaciais, interpretação de cartografia e orientação em processos de regularização fundiária.',
  },
  {
    icon: Layers,
    title: 'Serviços de Cadastro e Geoprocessamento',
    description:
      'Prestação de serviços em recolha de dados, actualização de bases geoespaciais, digitalização e organização de informação territorial.',
  },
  {
    icon: ClipboardList,
    title: 'Assistência Administrativa e Gestão de Processos',
    description:
      'Gestão documental, organização de projectos, acompanhamento de processos públicos e suporte operacional para empresas e instituições.',
  },
  {
    icon: Users,
    title: 'Apoio a Projectos Comunitários',
    description:
      'Participação e facilitação em consultas comunitárias, mediação de conflitos territoriais e capacitação local para temas de ordenamento.',
  },
  {
    icon: Search,
    title: 'Micro-serviços Técnicos',
    description:
      'Criação de mapas temáticos, edição de relatórios técnicos, questionários digitais (KoboCollect / Betterrides) e levantamentos básicos de campo.',
  },
];

const Services = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section
      id="services"
      ref={ref}
      className="section-padding relative overflow-hidden"
    >
      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent-violet/5 rounded-full blur-3xl" />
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
            Serviços
          </span>
          <h2 className="section-title">
            <span className="text-white">Como posso </span>
            <span className="gradient-text">apoiar o seu projecto</span>
          </h2>
          <p className="section-subtitle mx-auto mt-4 max-w-2xl">
            Integro planeamento territorial, gestão fundiária, apoio administrativo e pesquisa aplicada para
            oferecer soluções completas em torno do território e dos seus processos.
          </p>
        </motion.div>

        {/* Services grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8"
          variants={staggerContainer}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
        >
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              className="glass-card-hover p-6 flex gap-4 items-start relative overflow-hidden"
              variants={staggerItem}
            >
              {/* Accent border */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary-500 via-accent-violet to-accent-cyan" />
              </div>

              {/* Icon */}
              <div className="flex-shrink-0 w-11 h-11 rounded-2xl bg-primary-500/10 border border-primary-500/30 flex items-center justify-center text-primary-300">
                <service.icon className="w-5 h-5" />
              </div>

              {/* Text */}
              <div>
                <h3 className="text-base md:text-lg font-semibold text-white mb-2">{service.title}</h3>
                <p className="text-sm text-gray-400 leading-relaxed">{service.description}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Services;
