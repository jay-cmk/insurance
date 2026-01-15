import { motion } from 'framer-motion';
import { ShieldCheck, Clock3, Sparkles } from 'lucide-react';
import { fadeInCard, staggerContainer } from '../motion/variants.js';

const stats = [
  {
    label: 'Claim support NPS',
    value: '92',
    suffix: '/100',
  },
  {
    label: 'Avg. claim resolution',
    value: '< 2',
    suffix: ' days',
  },
  {
    label: 'Cashless hospitals & garages',
    value: '18K+',
  },
];

function WhyChooseUs() {
  return (
    <section className="grid gap-6 md:grid-cols-[1.2fr_1fr]">
      <motion.div
        variants={staggerContainer}
        initial="initial"
        whileInView="animate"
        viewport={{ once: true, amount: 0.3 }}
        className="space-y-4"
      >
        <motion.h2
          variants={fadeInCard}
          className="text-xl font-semibold text-white md:text-2xl"
        >
          Why families trust{' '}
          <span className="bg-gradient-to-r from-brand-200 to-accent-200 bg-clip-text text-transparent">
            InsureTrust
          </span>
        </motion.h2>

        <motion.p
          variants={fadeInCard}
          className="max-w-xl text-sm text-slate-300 md:text-base"
        >
          We combine deep insurance expertise with a human-first approach. From
          choosing the right cover to getting your claim approved, our team and
          technology stay by your side.
        </motion.p>

        <motion.div
          variants={fadeInCard}
          className="grid gap-3 text-xs text-slate-200 md:text-sm"
        >
          <div className="flex items-start gap-3 rounded-2xl bg-slate-900/70 p-3 shadow-soft">
            <div className="mt-0.5 flex h-7 w-7 items-center justify-center rounded-full bg-emerald-500/15">
              <ShieldCheck className="h-3.5 w-3.5 text-emerald-300" />
            </div>
            <div>
              <p className="font-semibold text-white">Claims-first, not sales-first</p>
              <p className="mt-0.5 text-slate-300/90">
                Our advisors are incentivised on claim satisfaction, not just policy
                sales—so recommendations stay unbiased.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3 rounded-2xl bg-slate-900/70 p-3 shadow-soft">
            <div className="mt-0.5 flex h-7 w-7 items-center justify-center rounded-full bg-amber-500/15">
              <Clock3 className="h-3.5 w-3.5 text-amber-300" />
            </div>
            <div>
              <p className="font-semibold text-white">24x7 claims concierge</p>
              <p className="mt-0.5 text-slate-300/90">
                From documentation to follow-ups, our claims desk works with insurers
                so you don&apos;t have to.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3 rounded-2xl bg-slate-900/70 p-3 shadow-soft">
            <div className="mt-0.5 flex h-7 w-7 items-center justify-center rounded-full bg-sky-500/15">
              <Sparkles className="h-3.5 w-3.5 text-sky-300" />
            </div>
            <div>
              <p className="font-semibold text-white">Transparent &amp; jargon-free</p>
              <p className="mt-0.5 text-slate-300/90">
                Key exclusions, waiting periods and conditions are explained in simple
                language before you buy.
              </p>
            </div>
          </div>
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.5 }}
        className="flex flex-col justify-between rounded-[24px] border border-white/10 bg-gradient-glass p-4 text-xs text-slate-200 shadow-glass-soft backdrop-blur-glass md:p-5 md:text-sm"
      >
        <div className="grid grid-cols-3 gap-3">
          {stats.map((stat) => (
            <div key={stat.label} className="rounded-2xl bg-slate-900/80 p-3">
              <p className="text-xs text-slate-300">{stat.label}</p>
              <p className="mt-1 text-lg font-semibold text-white">
                {stat.value}
                <span className="text-[11px] font-normal text-slate-300">
                  {stat.suffix}
                </span>
              </p>
            </div>
          ))}
        </div>

        <div className="mt-4 rounded-2xl bg-slate-900/80 p-3 text-[11px] text-slate-300 md:text-xs">
          <p>
            All policies are issued by IRDAI-licensed insurers. InsureTrust is a
            registered corporate agent. We work with multiple insurers so you always
            get a fair comparison.
          </p>
        </div>
      </motion.div>
    </section>
  );
}

export default WhyChooseUs;


