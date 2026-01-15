import { motion } from 'framer-motion';
import { pageTransition, fadeInCard, staggerContainer } from '../motion/variants.js';
import { useAuth } from '../context/AuthContext.jsx';

function Dashboard() {
  const { user } = useAuth();

  return (
    <motion.div
      variants={pageTransition}
      initial="initial"
      animate="animate"
      exit="exit"
      className="flex flex-1 flex-col gap-6"
    >
      <header className="space-y-1">
        <h1 className="text-xl font-semibold text-white md:text-2xl">
          Welcome, {user?.displayName || user?.phoneNumber || 'Policyholder'}
        </h1>
        <p className="text-sm text-slate-300 md:text-base">
          This is your central hub to track policies, claims, and recommendations.
        </p>
      </header>

      <motion.div
        variants={staggerContainer}
        initial="initial"
        animate="animate"
        className="grid gap-4 md:grid-cols-3"
      >
        <motion.div
          variants={fadeInCard}
          className="rounded-[22px] border border-white/10 bg-slate-900/80 p-4 text-xs text-slate-200 shadow-soft backdrop-blur-glass md:text-sm"
        >
          <p className="text-xs font-medium text-slate-300">Active policies</p>
          <p className="mt-2 text-2xl font-semibold text-white">0</p>
          <p className="mt-1 text-[11px] text-slate-400 md:text-xs">
            Link your existing policies or buy a new cover to see them here.
          </p>
        </motion.div>

        <motion.div
          variants={fadeInCard}
          className="rounded-[22px] border border-white/10 bg-slate-900/80 p-4 text-xs text-slate-200 shadow-soft backdrop-blur-glass md:text-sm"
        >
          <p className="text-xs font-medium text-slate-300">Open claims</p>
          <p className="mt-2 text-2xl font-semibold text-white">0</p>
          <p className="mt-1 text-[11px] text-slate-400 md:text-xs">
            Track your claim status and upload documents in one place.
          </p>
        </motion.div>

        <motion.div
          variants={fadeInCard}
          className="rounded-[22px] border border-white/10 bg-slate-900/80 p-4 text-xs text-slate-200 shadow-soft backdrop-blur-glass md:text-sm"
        >
          <p className="text-xs font-medium text-slate-300">
            Protection score (coming soon)
          </p>
          <p className="mt-2 text-2xl font-semibold text-white">—</p>
          <p className="mt-1 text-[11px] text-slate-400 md:text-xs">
            Once you add policies, we&apos;ll analyse your coverage and highlight
            gaps.
          </p>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}

export default Dashboard;


