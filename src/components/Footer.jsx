'use client';

import { motion } from 'framer-motion';
import { ArrowUp, Github, Heart, Instagram, Linkedin, Twitter } from 'lucide-react';
import Particles from './Particles';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentYear = new Date().getFullYear();

  const footerLinks = {
    navigation: [
      { label: 'Início', href: '#' },
      { label: 'Sobre', href: '#about' },
      { label: 'Experiência', href: '#experience' },
      { label: 'Competências', href: '#skills' },
      { label: 'Contacto', href: '#contact' },
    ],
  };

  const socialLinks = [
    { icon: Linkedin, href: '#', label: 'LinkedIn' },
    { icon: Instagram, href: '#', label: 'Instagram' },
    { icon: Twitter, href: '#', label: 'Twitter' },
    { icon: Github, href: '#', label: 'GitHub' },
  ];

  return (
    <footer className="relative pt-20 pb-8 overflow-hidden">
      {/* Particles background */}
      <Particles count={30} className="opacity-40" />
      
      {/* Top gradient border */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary-500/50 to-transparent" />

      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-primary-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-accent-violet/5 rounded-full blur-3xl" />
      </div>

      <div className="section-container relative z-10">
        {/* Main footer content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand section */}
          <div className="lg:col-span-2">
            <motion.a
              href="#"
              className="inline-block mb-6"
              whileHover={{ scale: 1.02 }}
            >
              <h3 className="text-2xl font-display font-bold gradient-text">
                Rabeca Comé
              </h3>
            </motion.a>
            <p className="text-gray-400 max-w-md mb-4 leading-relaxed">
              Planificadora Territorial &amp; Assistente Administrativa, focada em gestão fundiária,
              planeamento urbano, apoio administrativo e trabalho próximo com comunidades.
            </p>

            <div className="text-sm text-gray-300 space-y-1 mb-6">
              <p>
                <span className="font-medium text-white">Email:</span>{' '}
                <a href="mailto:rabecacome21@email.com" className="hover:text-primary-400">
                  rabecacome21@email.com
                </a>
              </p>
              <p>
                <span className="font-medium text-white">Telefone:</span>{' '}
                <a href="tel:+258870883428" className="hover:text-primary-400">
                  +258 87 088 3428
                </a>
              </p>
            </div>
            
            {/* Social links */}
            <div className="flex gap-3">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={index}
                  href={social.href}
                  className="w-10 h-10 rounded-xl glass-card flex items-center justify-center text-gray-400 hover:text-primary-400 hover:border-primary-500/30 transition-all"
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  aria-label={social.label}
                >
                  <social.icon className="w-4 h-4" />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Navigation links */}
          <div>
            <h4 className="text-white font-semibold mb-4">Ligações rápidas</h4>
            <ul className="space-y-3">
              {footerLinks.navigation.map((link, index) => (
                <li key={index}>
                  <motion.a
                    href={link.href}
                    className="text-gray-400 hover:text-primary-400 transition-colors inline-flex items-center gap-2 group"
                    whileHover={{ x: 4 }}
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-primary-500/30 group-hover:bg-primary-500 transition-colors" />
                    {link.label}
                  </motion.a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col md:flex-row items-center justify-between pt-8 border-t border-white/5">
          <p className="text-gray-400 text-sm flex items-center gap-1 mb-4 md:mb-0">
            © {currentYear} Rabeca Comé.{' '}
            <span className="hidden sm:inline">Focada em planeamento territorial, cadastro e gestão administrativa.</span>
            <motion.span
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 1, repeat: Infinity }}
            >
              <Heart className="w-4 h-4 text-primary-500 fill-primary-500" />
            </motion.span>
          </p>

          <div className="flex items-center gap-4 text-sm text-gray-400">
            <a href="#about" className="hover:text-primary-400 transition-colors">
              Sobre
            </a>
            <a href="#experience" className="hover:text-primary-400 transition-colors">
              Experiência
            </a>
            <a href="#contact" className="hover:text-primary-400 transition-colors">
              Contacto
            </a>
          </div>
        </div>
      </div>

      {/* Scroll to top button */}
      <motion.button
        onClick={scrollToTop}
        className="fixed bottom-8 right-8 w-12 h-12 rounded-xl glass-card flex items-center justify-center text-gray-400 hover:text-primary-400 hover:border-primary-500/30 transition-all shadow-lg z-50"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        whileHover={{ scale: 1.1, y: -4 }}
        whileTap={{ scale: 0.95 }}
        aria-label="Scroll to top"
      >
        <ArrowUp className="w-5 h-5" />
      </motion.button>
    </footer>
  );
};

export default Footer;
