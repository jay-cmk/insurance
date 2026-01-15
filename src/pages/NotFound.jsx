import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { pageTransition } from '../motion/variants.js';

function NotFound() {
  return (
    <motion.div
      variants={pageTransition}
      initial="initial"
      animate="animate"
      exit="exit"
      className="flex flex-1 flex-col items-center justify-center gap-4 text-center"
    >
      <p className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-400">
        404 — Page not found
      </p>
      <h1 className="text-2xl font-semibold text-white md:text-3xl">
        This policy page has lapsed.
      </h1>
      <p className="max-w-md text-sm text-slate-300 md:text-base">
        The link you followed may be broken or the page might have been moved. Head
        back home to continue your journey.
      </p>
      <Link
        to="/"
        className="mt-2 inline-flex items-center rounded-full bg-white px-4 py-2 text-sm font-semibold text-slate-900 shadow-soft"
      >
        Go back home
      </Link>
    </motion.div>
  );
}

export default NotFound;


