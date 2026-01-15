import { motion } from 'framer-motion';
import { ArrowRight, Car, HeartPulse, ShieldHalf, Baby } from 'lucide-react';
import { Link } from 'react-router-dom';
import {
  pageTransition,
  staggerContainer,
  fadeInUp,
  fadeInCard,
  hoverLift,
} from '../motion/variants.js';
import Testimonials from '../sections/Testimonials.jsx';
import WhyChooseUs from '../sections/WhyChooseUs.jsx';
import HowItWorks from '../sections/HowItWorks.jsx';
import InsurancePartners from '../sections/InsurancePartners.jsx';

const categories = [
  {
    id: 'car',
    name: 'Car Insurance',
    description: 'Zero-dep, 24x7 roadside assistance & instant policy in 2 mins.',
    icon: Car,
    color: 'from-brand-500/90 to-brand-300/90',
  },
  {
    id: 'bike',
    name: 'Bike Insurance',
    description: 'Cashless repairs at 8,000+ garages with 2-step renewal.',
    icon: ShieldHalf,
    color: 'from-emerald-500/90 to-teal-300/90',
  },
  {
    id: 'health',
    name: 'Health Insurance',
    description: 'Family health plans with no-claim bonus up to 200%.',
    icon: HeartPulse,
    color: 'from-rose-500/90 to-orange-300/90',
  },
  {
    id: 'life',
    name: 'Life Insurance',
    description: 'Term plans with ₹1 Cr cover starting at less than your coffee.',
    icon: Baby,
    color: 'from-sky-500/90 to-indigo-300/90',
  },
];

function Home() {
  return (
    <motion.div
      variants={pageTransition}
      initial="initial"
      animate="animate"
      exit="exit"
      className="flex flex-1 flex-col gap-10"
    >
      {/* Hero Section */}
      <section className="grid gap-10 pt-2 md:grid-cols-[1.1fr_1fr] md:pt-6">
        <motion.div
          variants={staggerContainer}
          initial="initial"
          animate="animate"
          className="flex flex-col gap-6"
        >
          <motion.div variants={fadeInUp} className="inline-flex items-center gap-2">
            <span className="inline-flex items-center rounded-full border border-emerald-300/40 bg-emerald-500/10 px-2 py-0.5 text-[11px] font-medium uppercase tracking-[0.2em] text-emerald-200">
              Trusted by 5M+ policy holders
            </span>
          </motion.div>

          <motion.h1
            variants={fadeInUp}
            className="text-3xl font-semibold tracking-tight text-white md:text-4xl lg:text-5xl"
          >
            Insurance that feels{' '}
            <span className="bg-gradient-to-r from-brand-300 via-white to-accent-300 bg-clip-text text-transparent">
              simple, human
            </span>{' '}
            and built for you.
          </motion.h1>

          <motion.p
            variants={fadeInUp}
            className="max-w-xl text-sm leading-relaxed text-slate-300 md:text-base"
          >
            Compare plans across top insurers, get expert guidance in minutes, and
            buy policies with complete transparency. No hidden terms, no last-minute
            surprises—just the right cover for your life&apos;s journey.
          </motion.p>

          <motion.div
            variants={fadeInUp}
            className="flex flex-wrap items-center gap-4 pt-2"
          >
            <Link to="/categories">
              <motion.button
                type="button"
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.97, y: 0 }}
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-brand-500 via-brand-400 to-accent-500 px-5 py-2.5 text-sm font-semibold text-white shadow-glass-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-300/80"
              >
                Compare insurance plans
                <ArrowRight className="h-4 w-4" />
              </motion.button>
            </Link>

            <button
              type="button"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-medium text-slate-100 shadow-soft backdrop-blur-glass hover:border-brand-400/70 hover:bg-brand-500/5"
            >
              Talk to an advisor in 5 mins
            </button>
          </motion.div>

          <motion.div
            variants={fadeInUp}
            className="mt-4 grid grid-cols-3 gap-3 rounded-glass border border-white/10 bg-gradient-glass p-3 text-[11px] text-slate-200 shadow-glass-soft backdrop-blur-glass md:text-xs"
          >
            <div className="flex flex-col">
              <span className="text-sm font-semibold text-white md:text-base">
                ₹1,200 Cr+
              </span>
              <span className="text-slate-300/80">Claims settled</span>
            </div>
            <div className="flex flex-col">
              <span className="text-sm font-semibold text-white md:text-base">
                45+ insurers
              </span>
              <span className="text-slate-300/80">On a single platform</span>
            </div>
            <div className="flex flex-col">
              <span className="text-sm font-semibold text-white md:text-base">
                24x7
              </span>
              <span className="text-slate-300/80">Claims support team</span>
            </div>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 24, scale: 0.96 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          transition={{ duration: 0.6, ease: [0.16, 0.77, 0.47, 1] }}
          className="relative"
        >
          <div className="absolute -inset-6 rounded-[32px] bg-brand-500/10 blur-3xl" />
          <div className="relative flex h-full flex-col justify-between rounded-[28px] border border-white/10 bg-gradient-glass p-4 shadow-glass-soft backdrop-blur-glass md:p-6">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-xs font-medium uppercase tracking-[0.2em] text-brand-200">
                  Real-time protection score
                </p>
                <p className="mt-1 text-3xl font-semibold text-white">84 / 100</p>
              </div>
              <div className="h-16 w-16 rounded-2xl bg-gradient-to-br from-brand-400 to-emerald-400" />
            </div>

            <div className="mt-4 space-y-3 text-xs">
              <div className="flex items-center justify-between">
                <span className="text-slate-200">Health cover</span>
                <span className="text-emerald-300">Strong</span>
              </div>
              <div className="h-1.5 w-full rounded-full bg-slate-800">
                <div className="h-full w-4/5 rounded-full bg-gradient-to-r from-emerald-400 to-emerald-300" />
              </div>

              <div className="flex items-center justify-between pt-1">
                <span className="text-slate-200">Life cover</span>
                <span className="text-amber-300">Can improve</span>
              </div>
              <div className="h-1.5 w-full rounded-full bg-slate-800">
                <div className="h-full w-2/3 rounded-full bg-gradient-to-r from-amber-400 to-amber-300" />
              </div>
            </div>

            {/* <div className="mt-4 rounded-2xl bg-slate-900/70 p-3 text-xs text-slate-300">
              <p>
                Based on your age, dependents and lifestyle, you&apos;re under-insured
                by approximately{' '}
                <span className="font-semibold text-brand-200">₹42 Lakhs</span> across
                life and health. Strengthen your cover in under 3 minutes.
              </p>
            </div> */}
          </div>
        </motion.div>
      </section>

      {/* Categories */}
      <section className="space-y-5">
        <div className="flex items-center justify-between gap-3">
          <h2 className="text-xl font-semibold text-white md:text-2xl">
            Protect everything that matters.
          </h2>
          <Link
            to="/categories"
            className="text-xs font-medium text-brand-200 hover:text-brand-100 md:text-sm"
          >
            View all plans →
          </Link>
        </div>

        <motion.div
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, amount: 0.2 }}
          className="grid gap-4 md:grid-cols-2"
        >
          {categories.map((category) => {
            const Icon = category.icon;
            return (
              <motion.div
                key={category.id}
                variants={fadeInCard}
                whileHover={hoverLift.whileHover}
                whileTap={hoverLift.whileTap}
                className="group relative overflow-hidden rounded-[24px] border border-white/10 bg-slate-900/70 p-4 shadow-soft backdrop-blur-glass md:p-5"
              >
                <div className="absolute inset-0 bg-gradient-to-r opacity-0 transition-opacity duration-300 group-hover:opacity-60 group-hover:[background-image:linear-gradient(120deg,rgba(51,102,255,0.5),rgba(34,193,195,0.4))]" />
                <div className="relative flex items-start gap-4">
                  <div
                    className={`flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br ${category.color} shadow-soft`}
                  >
                    <Icon className="h-5 w-5 text-slate-950" />
                  </div>
                  <div className="flex flex-1 flex-col gap-1">
                    <h3 className="text-base font-semibold text-white md:text-lg">
                      {category.name}
                    </h3>
                    <p className="text-xs text-slate-200/90 md:text-sm">
                      {category.description}
                    </p>
                    <div className="mt-2 flex items-center justify-between text-[11px] text-slate-300 md:text-xs">
                      <span>Instant quotes from 20+ insurers</span>
                      <Link
                        to={`/insurance/${category.id}`}
                        className="inline-flex items-center gap-1 rounded-full bg-white/5 px-2 py-1 text-[11px] font-medium text-brand-50 shadow-soft hover:bg-white/10"
                      >
                        View details
                        <ArrowRight className="h-3 w-3" />
                      </Link>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </section>

      {/* How It Works Section */}
      <section>
        <HowItWorks />
      </section>

      {/* Insurance Partners Section */}
      <section>
        <InsurancePartners />
      </section>

      <WhyChooseUs />
      <Testimonials />

      {/* Call to Action */}
      <section className="mt-2">
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.45 }}
          className="relative overflow-hidden rounded-[26px] border border-brand-400/30 bg-gradient-to-r from-brand-600 via-brand-500 to-accent-500 p-[1px] shadow-glass-soft"
        >
          <div className="relative flex flex-col gap-4 rounded-[24px] bg-slate-950/90 px-4 py-5 md:flex-row md:items-center md:justify-between md:px-6 md:py-6">
            <div>
              <h3 className="text-lg font-semibold text-white md:text-xl">
                Ready to close your protection gap?
              </h3>
              <p className="mt-1 max-w-xl text-xs text-slate-200 md:text-sm">
                Log in to your dashboard, upload existing policies, and get a
                personalised protection report with expert recommendations in less
                than 5 minutes.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <Link to="/login">
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.03, y: -1 }}
                  whileTap={{ scale: 0.97 }}
                  className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-semibold text-slate-900 shadow-soft md:text-sm"
                >
                  Login to continue
                  <ArrowRight className="h-4 w-4" />
                </motion.button>
              </Link>
              <span className="text-[11px] text-slate-100 md:text-xs">
                No spam. No calls without consent.
              </span>
            </div>
          </div>
        </motion.div>
      </section>
    </motion.div>
  );
}

export default Home;


