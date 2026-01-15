export const pageTransition = {
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -16 },
  transition: {
    duration: 0.35,
    ease: [0.22, 0.61, 0.36, 1],
  },
};

export const fadeInUp = {
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: {
    duration: 0.5,
    ease: [0.22, 0.61, 0.36, 1],
  },
};

export const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.05,
    },
  },
};

export const fadeInCard = {
  initial: { opacity: 0, y: 14, scale: 0.98 },
  animate: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.45,
      ease: [0.19, 0.7, 0.3, 0.98],
    },
  },
};

export const hoverLift = {
  whileHover: {
    y: -6,
    scale: 1.02,
    boxShadow: '0 18px 45px rgba(15,23,42,0.35)',
  },
  whileTap: { scale: 0.98, y: 1 },
};


