'use client';

import { motion } from 'framer-motion';
import { ChevronDown, Download, Mail } from 'lucide-react';
import { fadeIn, fadeInUp, floatAnimation, staggerContainer } from '../utils/animations';
import Particles from './Particles';

const HeroSection = () => {
  const scrollToAbout = () => {
    document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background elements */}
      <Particles count={60} />
      
      {/* Animated gradient orbs */}
      <motion.div
        className="absolute top-1/4 left-1/4 w-[600px] h-[600px] rounded-full opacity-30"
        style={{
          background: 'radial-gradient(circle, rgba(217, 70, 239, 0.4) 0%, transparent 70%)',
          filter: 'blur(60px)',
        }}
        animate={{
          scale: [1, 1.2, 1],
          x: [0, 50, 0],
          y: [0, -30, 0],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />
      <motion.div
        className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] rounded-full opacity-20"
        style={{
          background: 'radial-gradient(circle, rgba(139, 92, 246, 0.4) 0%, transparent 70%)',
          filter: 'blur(60px)',
        }}
        animate={{
          scale: [1, 1.3, 1],
          x: [0, -40, 0],
          y: [0, 40, 0],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: 1,
        }}
      />

      {/* Grid pattern overlay */}
      <div 
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)
          `,
          backgroundSize: '100px 100px',
        }}
      />

      {/* Main content */}
      <motion.div
        className="relative z-10 text-center px-4 max-w-5xl mx-auto"
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
      >
        {/* Decorative badge */}
        <motion.div
          variants={fadeInUp}
          className="inline-flex items-center gap-2 px-4 py-2 mb-4 rounded-full glass-card border border-primary-500/30"
        >
          <span className="w-2 h-2 rounded-full bg-primary-400 animate-pulse" />
          <span className="text-sm text-primary-300 font-medium">
            Portfólio Profissional
          </span>
        </motion.div>

        {/* Main title */}
        <motion.h1
          variants={fadeInUp}
          className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-display font-bold mb-3"
        >
          <span className="block text-white">Olá, eu sou</span>
          <span className="block gradient-text mt-2">Rabeca Comé</span>
        </motion.h1>

        {/* Role & subtitle directly under name */}
        <motion.p
          variants={fadeInUp}
          className="text-base sm:text-lg text-primary-300 mb-1"
        >
          Planificadora Territorial &amp; Assistente Administrativa
        </motion.p>

        <motion.p
          variants={fadeInUp}
          className="text-xs sm:text-sm md:text-base tracking-[0.25em] uppercase text-gray-400 mb-6"
        >
          Gestão Fundiária | SIG | Análise Espacial | Planeamento Urbano
        </motion.p>

        {/* Subtitle description */}
        <motion.p
          variants={fadeInUp}
          className="text-lg sm:text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto mb-12 leading-relaxed"
        >
          Especialista em{' '}
          <span className="text-primary-400">planeamento territorial</span>,{' '}
          <span className="text-accent-cyan">gestão fundiária e SIG</span> e{' '}
          <span className="text-accent-violet">análise espacial aplicada ao planeamento urbano</span>
          , transformando dados em decisões estratégicas para cidades mais justas e inteligentes.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          variants={fadeInUp}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <motion.a
            href="#contact"
            className="btn-primary flex items-center gap-2 group"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <Mail className="w-5 h-5" />
            <span>Entrar em contacto</span>
            <motion.span
              className="absolute inset-0 rounded-xl bg-white/10"
              initial={{ opacity: 0 }}
              whileHover={{ opacity: 1 }}
              transition={{ duration: 0.3 }}
            />
          </motion.a>
          
          <motion.a
            href="https://curri-culo-rabeca-come-2025.tiiny.site"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary flex items-center gap-2 group"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <Download className="w-5 h-5 group-hover:animate-bounce" />
            <span>Descarregar CV</span>
          </motion.a>
        </motion.div>

        {/* Stats row */}
        <motion.div
          variants={fadeIn}
          className="mt-16 mb-8 md:mb-10 grid grid-cols-2 md:grid-cols-4 gap-6 max-w-3xl mx-auto"
        >
          {[
            { value: '5+', label: 'Anos de experiência' },
            { value: '3', label: 'Idiomas' },
            { value: '10+', label: 'Projectos' },
            { value: '100%', label: 'Dedicação' },
          ].map((stat, index) => (
            <motion.div
              key={index}
              className="glass-card p-4 text-center"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 + index * 0.1 }}
            >
              <div className="text-2xl md:text-3xl font-bold gradient-text">
                {stat.value}
              </div>
              <div className="text-sm text-gray-400 mt-1">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>

        <motion.button
          variants={fadeInUp}
          onClick={scrollToAbout}
          className="mx-auto mt-2 flex flex-col items-center gap-2 text-gray-400 hover:text-white transition-colors"
          aria-label="Deslizar para ver mais conteúdo"
        >
          {/* Mouse icon */}
          <div className="w-7 h-11 rounded-full border border-gray-600/70 flex items-start justify-center p-1">
            <motion.div
              className="w-1 h-2 rounded-full bg-gray-300"
              animate={{ y: [0, 6, 0], opacity: [1, 0.3, 1] }}
              transition={{ duration: 1.4, repeat: Infinity }}
            />
          </div>
          {/* Down arrow */}
          <motion.div
            animate={{ y: [0, 3, 0] }}
            transition={{ duration: 1.6, repeat: Infinity }}
          >
            <ChevronDown className="w-4 h-4" />
          </motion.div>
        </motion.button>
      </motion.div>

      {/* Side decorative elements */}
      <div className="absolute left-8 top-1/2 -translate-y-1/2 hidden lg:flex flex-col gap-4">
        {['GitHub', 'LinkedIn', 'Twitter'].map((social, index) => (
          <motion.a
            key={social}
            href="#"
            className="w-10 h-10 rounded-full glass-card flex items-center justify-center text-gray-400 hover:text-primary-400 hover:border-primary-400/50 transition-all"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 1 + index * 0.1 }}
            whileHover={{ scale: 1.1 }}
          >
            <span className="text-xs font-medium">{social[0]}</span>
          </motion.a>
        ))}
      </div>

      {/* Floating decorative shapes */}
      <motion.div
        className="absolute top-1/4 right-12 w-20 h-20 border border-primary-500/20 rounded-xl hidden lg:block"
        {...floatAnimation}
        style={{ rotate: 45 }}
      />
      <motion.div
        className="absolute bottom-1/3 left-16 w-16 h-16 border border-accent-cyan/20 rounded-full hidden lg:block"
        animate={{
          y: [0, -15, 0],
          x: [0, 10, 0],
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />
    </section>
  );
};

export default HeroSection;
