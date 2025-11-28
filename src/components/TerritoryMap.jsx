'use client';

import { motion, useInView } from 'framer-motion';
import { MapPin } from 'lucide-react';
import { useRef } from 'react';
import { fadeInUp } from '../utils/animations';

const locations = [
  {
    name: 'Moamba',
    role: 'Planeamento territorial',
    description: 'Experiência em actividades de planeamento e ordenamento territorial no distrito.',
  },
  {
    name: 'Boane',
    role: 'Cadastro territorial',
    description: 'Trabalhos de levantamento e actualização cadastral no município.',
  },
  {
    name: 'Maputo',
    role: 'Consultoria e pesquisa',
    description: 'Colaboração em estudos e projectos com enfoque em gestão fundiária e análise espacial.',
  },
];

const TerritoryMap = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section
      id="territory"
      ref={ref}
      className="section-padding relative overflow-hidden"
    >
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/3 w-96 h-96 bg-primary-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/3 w-96 h-96 bg-accent-cyan/5 rounded-full blur-3xl" />
      </div>

      <div className="section-container relative z-10">
        <motion.div
          className="text-center mb-12"
          variants={fadeInUp}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
        >
          <span className="inline-block text-primary-400 text-sm font-medium tracking-wider uppercase mb-4">
            Territórios de actuação
          </span>
          <h2 className="section-title">
            <span className="text-white">Mapa dos </span>
            <span className="gradient-text">projectos</span>
          </h2>
          <p className="section-subtitle mx-auto mt-4 max-w-2xl">
            Visão geral das principais áreas onde tenho experiência em planeamento territorial, cadastro e
            consultoria: Moamba, Boane e Maputo.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-10 items-start">
          {/* Simple interactive map via iframe */}
          <motion.div
            className="glass-card overflow-hidden h-[260px] sm:h-[320px] relative"
            variants={fadeInUp}
            initial="hidden"
            animate={isInView ? 'visible' : 'hidden'}
          >
            <iframe
              title="Mapa de Moçambique"
              src="https://www.openstreetmap.org/export/embed.html?bbox=31.8,-26.5,33.5,-24.5&layer=mapnik"
              className="w-full h-full border-0 rounded-2xl"
              loading="lazy"
            />
            <a
              href="https://www.openstreetmap.org/#map=9/-25.7/32.7"
              target="_blank"
              rel="noreferrer"
              className="absolute bottom-2 right-3 text-[10px] text-gray-400 hover:text-primary-300"
            >
              Ver mapa completo no OpenStreetMap
            </a>
          </motion.div>

          {/* Location chips */}
          <motion.div
            className="space-y-4"
            variants={fadeInUp}
            initial="hidden"
            animate={isInView ? 'visible' : 'hidden'}
          >
            {locations.map((loc) => (
              <div
                key={loc.name}
                className="glass-card-hover p-4 rounded-2xl flex gap-3 items-start border border-white/5"
              >
                <div className="mt-1 w-9 h-9 rounded-xl bg-primary-500/10 border border-primary-500/40 flex items-center justify-center text-primary-300">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-white mb-1">{loc.name}</p>
                  <p className="text-xs text-primary-300 mb-1">{loc.role}</p>
                  <p className="text-xs text-gray-400 leading-relaxed">{loc.description}</p>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default TerritoryMap;
