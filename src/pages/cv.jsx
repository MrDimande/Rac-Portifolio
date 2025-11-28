import { motion } from 'framer-motion';
import Head from 'next/head';
import { AboutMe, Education, Experience, Footer, Languages, Navbar, Skills } from '../components';
import { pageTransition } from '../utils/animations';

export default function CVPage() {
  return (
    <>
      <Head>
        <title>Rabeca Comé | CV Online</title>
        <meta
          name="description"
          content="CV online de Rabeca Comé, Planificadora Territorial & Assistente Administrativa com experiência em planeamento, cadastro, SIG e apoio administrativo."
        />
      </Head>

      <motion.main
        initial="initial"
        animate="animate"
        exit="exit"
        variants={pageTransition}
        className="relative"
      >
        <Navbar />

        <div className="pt-20 space-y-12">
          {/* Perfil / Sobre Mim */}
          <AboutMe />

          {/* Experiência Profissional */}
          <Experience />

          {/* Educação */}
          <Education />

          {/* Competências */}
          <Skills />

          {/* Línguas */}
          <Languages />
        </div>

        <Footer />
      </motion.main>
    </>
  );
}
