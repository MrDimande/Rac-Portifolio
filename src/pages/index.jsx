import { motion } from 'framer-motion';
import Head from 'next/head';
import {
  AboutMe,
  Contact,
  Education,
  Experience,
  Expertise,
  FocusAreas,
  Footer,
  HeroSection,
  Languages,
  Navbar,
  Services,
  Skills,
  TerritoryMap,
} from '../components';
import { pageTransition } from '../utils/animations';

export default function Home() {
  return (
    <>
      <Head>
        <title>Rabeca Comé | Planificadora Territorial & Administrativa</title>
        <meta
          name="description"
          content="Portfólio de Rabeca Comé, Planificadora Territorial & Administrativa focada em gestão fundiária, SIG, análise espacial e planeamento urbano sustentável."
        />
      </Head>

      <motion.main
        initial="initial"
        animate="animate"
        exit="exit"
        variants={pageTransition}
        className="relative"
      >
        {/* Loading overlay for initial animation */}
        <motion.div
          className="fixed inset-0 z-50 bg-dark-900 pointer-events-none"
          initial={{ opacity: 1 }}
          animate={{ opacity: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        />

        {/* Futuristic Navigation */}
        <Navbar />

        {/* Main content sections */}
        <div className="pt-20 md:pt-24">
          {/* Hero Section - Full viewport height */}
          <HeroSection />

          {/* Focus areas strip */}
          <FocusAreas />

          {/* Section divider */}
          <div className="neon-line w-full max-w-xl mx-auto" />

          {/* About Me Section */}
          <AboutMe />

          {/* Section divider with decorative element */}
          <div className="relative py-8">
            <div className="neon-line w-full max-w-xl mx-auto" />
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
              <div className="neon-dot" />
            </div>
          </div>

          {/* Territory map */}
          <TerritoryMap />

          {/* Section divider */}
          <div className="neon-line w-full max-w-xl mx-auto" />

          {/* Areas of Expertise */}
          <Expertise />

          {/* Section divider */}
          <div className="neon-line w-full max-w-xl mx-auto" />

          {/* Services */}
          <Services />

          {/* Section divider */}
          <div className="neon-line w-full max-w-xl mx-auto" />

          {/* Experience Timeline */}
          <Experience />

          {/* Section divider */}
          <div className="relative py-8">
            <div className="neon-line w-full max-w-xl mx-auto" />
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
              <div className="neon-dot" />
            </div>
          </div>

          {/* Education & Qualifications */}
          <Education />

          {/* Section divider */}
          <div className="neon-line w-full max-w-xl mx-auto" />

          {/* Skills & Competencies */}
          <Skills />

          {/* Section divider */}
          <div className="relative py-8">
            <div className="neon-line w-full max-w-xl mx-auto" />
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
              <div className="neon-dot" />
            </div>
          </div>

          {/* Language Proficiency */}
          <Languages />

          {/* Section divider */}
          <div className="neon-line w-full max-w-xl mx-auto" />

          {/* Contact Section */}
          <Contact />
        </div>

        {/* Footer */}
        <Footer />
      </motion.main>
    </>
  );
}
