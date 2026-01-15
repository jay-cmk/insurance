import { useMemo } from 'react';
import { useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { pageTransition, fadeInCard, staggerContainer } from '../motion/variants.js';

const PLANS = {
  car: {
    title: 'Car Insurance',
    heroCopy: 'Protect your car from accidents, theft and natural calamities.',
  },
  bike: {
    title: 'Bike Insurance',
    heroCopy: 'Instant renewals with comprehensive protection for your bike.',
  },
  health: {
    title: 'Health Insurance',
    heroCopy: 'Cashless treatments and peace of mind for your entire family.',
  },
  life: {
    title: 'Life Insurance',
    heroCopy: 'Secure your family’s future with affordable term plans.',
  },
};

function InsuranceDetails() {
  const { id } = useParams();

  const config = useMemo(() => PLANS[id] || PLANS.car, [id]);

  return (
    <motion.div
      variants={pageTransition}
      initial="initial"
      animate="animate"
      exit="exit"
      className="flex flex-1 flex-col gap-6"
    >
      <header className="space-y-2">
        <h1 className="text-xl font-semibold text-white md:text-2xl">
          {config.title} plans
        </h1>
        <p className="max-w-2xl text-sm text-slate-300 md:text-base">
          {config.heroCopy} Compare features, premiums and claims experience across
          insurers in one place.
        </p>
      </header>

      <motion.div
        variants={staggerContainer}
        initial="initial"
        animate="animate"
        className="grid gap-4 md:grid-cols-[1.4fr_1fr]"
      >
        <motion.div
          variants={fadeInCard}
          className="space-y-3 rounded-[24px] border border-white/10 bg-slate-900/80 p-4 text-xs text-slate-200 shadow-soft backdrop-blur-glass md:p-5 md:text-sm"
        >
          <p>
            Live plan comparison via insurer APIs can be integrated here using Axios,
            based on your shortlisted insurers and add-ons. For now, treat this as a
            placeholder for a dynamic comparison table.
          </p>
          <ul className="mt-2 list-disc space-y-1 pl-4">
            <li>Premium break-up including GST and discounts</li>
            <li>Coverage details and important exclusions</li>
            <li>Insurer claim settlement ratios and service ratings</li>
          </ul>
        </motion.div>

        <motion.aside
          variants={fadeInCard}
          className="space-y-3 rounded-[24px] border border-brand-400/30 bg-slate-950/80 p-4 text-xs text-slate-200 shadow-glass-soft backdrop-blur-glass md:p-5 md:text-sm"
        >
          <h2 className="text-sm font-semibold text-white md:text-base">
            How this works
          </h2>
          <ol className="mt-2 list-decimal space-y-1 pl-4">
            <li>Share basic details like city, age and vehicle/health profile.</li>
            <li>We fetch quotes from partnered insurers in real time.</li>
            <li>
              Our advisor helps you choose the right plan and complete the journey
              online.
            </li>
          </ol>
          <p className="pt-2 text-[11px] text-slate-400 md:text-xs">
            For production, plug in your quote engine or partner API integrations
            inside a dedicated data access layer using Axios.
          </p>
        </motion.aside>
      </motion.div>
    </motion.div>
  );
}

export default InsuranceDetails;


