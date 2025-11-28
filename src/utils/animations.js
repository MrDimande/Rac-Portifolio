// Framer Motion animation variants and utilities

// Fade animations
export const fadeIn = {
  hidden: { opacity: 0 },
  visible: { 
    opacity: 1,
    transition: { duration: 0.6, ease: 'easeOut' }
  }
};

export const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] }
  }
};

export const fadeInDown = {
  hidden: { opacity: 0, y: -40 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] }
  }
};

export const fadeInLeft = {
  hidden: { opacity: 0, x: -60 },
  visible: { 
    opacity: 1, 
    x: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] }
  }
};

export const fadeInRight = {
  hidden: { opacity: 0, x: 60 },
  visible: { 
    opacity: 1, 
    x: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] }
  }
};

// Scale animations
export const scaleIn = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: { 
    opacity: 1, 
    scale: 1,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] }
  }
};

export const scaleInRotate = {
  hidden: { opacity: 0, scale: 0.5, rotate: -10 },
  visible: { 
    opacity: 1, 
    scale: 1,
    rotate: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] }
  }
};

// Stagger container
export const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.1,
    }
  }
};

export const staggerContainerFast = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.05,
      delayChildren: 0.05,
    }
  }
};

export const staggerContainerSlow = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.2,
    }
  }
};

// Stagger item
export const staggerItem = {
  hidden: { opacity: 0, y: 20 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] }
  }
};

// Slide animations
export const slideInFromTop = {
  hidden: { y: '-100%', opacity: 0 },
  visible: { 
    y: 0, 
    opacity: 1,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] }
  }
};

export const slideInFromBottom = {
  hidden: { y: '100%', opacity: 0 },
  visible: { 
    y: 0, 
    opacity: 1,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] }
  }
};

// Glow pulse animation
export const glowPulse = {
  initial: { 
    boxShadow: '0 0 20px rgba(217, 70, 239, 0.3)'
  },
  animate: {
    boxShadow: [
      '0 0 20px rgba(217, 70, 239, 0.3)',
      '0 0 40px rgba(217, 70, 239, 0.6)',
      '0 0 20px rgba(217, 70, 239, 0.3)',
    ],
    transition: {
      duration: 2,
      repeat: Infinity,
      ease: 'easeInOut',
    }
  }
};

// Float animation
export const floatAnimation = {
  initial: { y: 0 },
  animate: {
    y: [-10, 10, -10],
    transition: {
      duration: 4,
      repeat: Infinity,
      ease: 'easeInOut',
    }
  }
};

// Text reveal animation (character by character)
export const textRevealContainer = {
  hidden: { opacity: 1 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.03,
    }
  }
};

export const textRevealChar = {
  hidden: { opacity: 0, y: 50 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.3,
      ease: [0.22, 1, 0.36, 1],
    }
  }
};

// Line drawing animation (for SVG paths)
export const drawLine = {
  hidden: { pathLength: 0, opacity: 0 },
  visible: {
    pathLength: 1,
    opacity: 1,
    transition: {
      pathLength: { duration: 1.5, ease: 'easeInOut' },
      opacity: { duration: 0.3 }
    }
  }
};

// Card hover effect
export const cardHover = {
  rest: { 
    scale: 1,
    y: 0,
    transition: { duration: 0.3, ease: 'easeOut' }
  },
  hover: { 
    scale: 1.02,
    y: -8,
    transition: { duration: 0.3, ease: 'easeOut' }
  }
};

// Button tap effect
export const buttonTap = {
  tap: { scale: 0.95 }
};

// Viewport options for scroll animations
export const viewportOptions = {
  once: true,
  margin: '-100px',
  amount: 0.3,
};

// Helper function to create custom delay variants
export const createDelayedVariant = (baseVariant, delay) => ({
  ...baseVariant,
  visible: {
    ...baseVariant.visible,
    transition: {
      ...baseVariant.visible?.transition,
      delay,
    }
  }
});

// Helper function for staggered grid items
export const gridStagger = (index, columns = 3) => {
  const row = Math.floor(index / columns);
  const col = index % columns;
  return (row * 0.1) + (col * 0.05);
};

// Particle animation generator
export const createParticleAnimation = (index, total) => {
  const delay = (index / total) * 20;
  const duration = 15 + Math.random() * 10;
  const xOffset = (Math.random() - 0.5) * 200;
  
  return {
    initial: { 
      y: '100vh', 
      x: xOffset,
      opacity: 0,
      scale: Math.random() * 0.5 + 0.5,
    },
    animate: {
      y: '-100vh',
      opacity: [0, 1, 1, 0],
      transition: {
        duration,
        delay,
        repeat: Infinity,
        ease: 'linear',
      }
    }
  };
};

// Page transition variants
export const pageTransition = {
  initial: { opacity: 0 },
  animate: { 
    opacity: 1,
    transition: { duration: 0.5 }
  },
  exit: { 
    opacity: 0,
    transition: { duration: 0.3 }
  }
};

export default {
  fadeIn,
  fadeInUp,
  fadeInDown,
  fadeInLeft,
  fadeInRight,
  scaleIn,
  scaleInRotate,
  staggerContainer,
  staggerContainerFast,
  staggerContainerSlow,
  staggerItem,
  slideInFromTop,
  slideInFromBottom,
  glowPulse,
  floatAnimation,
  textRevealContainer,
  textRevealChar,
  drawLine,
  cardHover,
  buttonTap,
  viewportOptions,
  createDelayedVariant,
  gridStagger,
  createParticleAnimation,
  pageTransition,
};
