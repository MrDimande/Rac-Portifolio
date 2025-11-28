'use client';

import { motion, useInView } from 'framer-motion';
import { Building2, Layers, Map, Waypoints } from 'lucide-react';
import { useRef } from 'react';
import { fadeInUp, staggerContainer, staggerItem } from '../utils/animations';

const areas = [
  {
    icon: Map,
    label: 'Gestão Fundiária',
    description: 'Regularização, cadastro e uso responsável do solo.',
  },
  {
    icon: Layers,
    label: 'SIG & Análise Espacial',
    description: 'Mapas inteligentes para apoiar decisões estratégicas.',
  },
  {
    icon: Waypoints,
    label: 'Planeamento Urbano',
    description: 'Organização do território com foco em mobilidade e inclusão.',
  },
  {
    icon: Building2,
    label: 'Desenvolvimento Territorial',
    description: 'Projetos que ligam comunidades, infraestruturas e ambiente.',
  },
];

const FocusAreas = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section
      ref={ref}
      className="relative py-10 sm:py-12 border-y border-white/5 bg-gradient-to-r from-dark-900/95 via-dark-800/95 to-dark-900/95"
    >
      <div className="section-container relative z-10">
        <motion.div
          className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 mb-6"
          variants={fadeInUp}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
        >
          <div>
            <p className="text-xs text-primary-300 tracking-[0.3em] uppercase mb-2">
              Áreas de Atuação
            </p>
            <h3 className="text-xl md:text-2xl font-display text-white">
              Do mapa à ação no território
            </h3>
          </div>
          <p className="text-sm md:text-base text-gray-400 max-w-xl">
            Integro dados espaciais, políticas públicas e participação comunitária para apoiar decisões de
            planeamento territorial mais justas e informadas.
          </p>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
          variants={staggerContainer}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
        >
          {areas.map((area, index) => (
            <motion.div
              key={area.label}
              className="glass-card-hover p-4 flex gap-3 items-start"
              variants={staggerItem}
              transition={{ delay: 0.1 * index }}
            >
              <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-primary-500/10 border border-primary-500/30 flex items-center justify-center text-primary-300">
                <area.icon className="w-5 h-5" />
              </div>
              <div>
                <p className="text-sm font-medium text-white mb-1">{area.label}</p>
                <p className="text-xs text-gray-400 leading-relaxed">{area.description}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default FocusAreas;
