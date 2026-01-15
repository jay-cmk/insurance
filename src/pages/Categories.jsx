import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Car, ShieldHalf, HeartPulse, Baby } from 'lucide-react';
import { pageTransition, staggerContainer, fadeInCard, hoverLift } from '../motion/variants.js';

const categories = [
  {
    id: 'car',
    name: 'Car Insurance',
    icon: Car,
    features: ['Zero-dep add-ons', 'Engine & consumables cover', 'Daily travel allowance'],
  },
  {
    id: 'bike',
    name: 'Bike Insurance',
    icon: ShieldHalf,
    features: ['1-day claim initiation', 'Multi-year discounting', 'Helmet & accessories cover'],
  },
  {
    id: 'health',
    name: 'Health Insurance',
    icon: HeartPulse,
    features: ['No-claim bonus up to 200%', 'Room-rent flexibility', 'Maternity add-ons'],
  },
  {
    id: 'life',
    name: 'Life Insurance',
    icon: Baby,
    features: ['Income replacement plans', 'Return of premium options', 'Accidental covers'],
  },
];

function Categories() {
  const navigate = useNavigate();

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
          Choose an insurance category
        </h1>
        <p className="max-w-2xl text-sm text-slate-300 md:text-base">
          Start with what you want to protect. We&apos;ll help you compare plans from
          top insurers with transparent features and pricing.
        </p>
      </header>

      <motion.div
        variants={staggerContainer}
        initial="initial"
        animate="animate"
        className="grid gap-4 md:grid-cols-2"
      >
        {categories.map((category) => {
          const Icon = category.icon;
          return (
            <motion.button
              type="button"
              key={category.id}
              variants={fadeInCard}
              whileHover={hoverLift.whileHover}
              whileTap={hoverLift.whileTap}
              onClick={() => navigate(`/insurance/${category.id}`)}
              className="group flex flex-col items-start gap-3 rounded-[24px] border border-white/10 bg-slate-900/80 p-4 text-left text-sm text-slate-200 shadow-soft backdrop-blur-glass md:p-5"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-500 to-accent-500 text-slate-950">
                  <Icon className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-base font-semibold text-white md:text-lg">
                    {category.name}
                  </p>
                  <p className="text-xs text-slate-300">
                    View curated plans with transparent break-ups.
                  </p>
                </div>
              </div>
              <ul className="mt-1 space-y-1 text-xs text-slate-300">
                {category.features.map((f) => (
                  <li key={f}>• {f}</li>
                ))}
              </ul>
              <span className="mt-2 text-xs font-medium text-brand-200">
                Explore &amp; compare plans →
              </span>
            </motion.button>
          );
        })}
      </motion.div>
    </motion.div>
  );
}

export default Categories;


