import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Quote } from 'lucide-react';

const testimonials = [
  {
    name: 'Ankit Verma',
    city: 'Gurugram',
    text: 'The claim team handheld my parents through a complex health claim. Everything was transparent and fast.',
    product: 'Family Health Insurance',
  },
  {
    name: 'Neha Singh',
    city: 'Mumbai',
    text: 'I could compare term plans from 10+ insurers with clear pros and cons. Took me 15 minutes to decide.',
    product: 'Life Insurance',
  },
  {
    name: 'Rohit Sharma',
    city: 'Bengaluru',
    text: 'My car claim was approved in 3 days without multiple follow-ups. Easily the smoothest experience so far.',
    product: 'Car Insurance',
  },
];

const slideVariants = {
  enter: (direction) => ({
    x: direction > 0 ? 40 : -40,
    opacity: 0,
    scale: 0.98,
  }),
  center: {
    x: 0,
    opacity: 1,
    scale: 1,
  },
  exit: (direction) => ({
    x: direction < 0 ? 40 : -40,
    opacity: 0,
    scale: 0.98,
  }),
};

function Testimonials() {
  const [[index, direction], setIndex] = useState([0, 0]);

  useEffect(() => {
    const id = setInterval(() => {
      setIndex(([prevIndex]) => [
        (prevIndex + 1) % testimonials.length,
        1,
      ]);
    }, 6000);
    return () => clearInterval(id);
  }, []);

  const current = testimonials[index];

  return (
    <section className="mt-2 grid gap-6 md:grid-cols-[1.2fr_1fr]">
      <div className="space-y-3">
        <h2 className="text-xl font-semibold text-white md:text-2xl">
          Loved by families across India.
        </h2>
        <p className="max-w-xl text-sm text-slate-300 md:text-base">
          Real stories from real customers whose claims and covers we&apos;ve managed
          over the years.
        </p>
      </div>

      <div className="relative overflow-hidden rounded-[24px] border border-white/10 bg-slate-900/80 p-4 text-xs text-slate-200 shadow-glass-soft backdrop-blur-glass md:p-5 md:text-sm">
        <div className="absolute right-4 top-3 text-brand-300/40">
          <Quote className="h-8 w-8" />
        </div>
        <AnimatePresence custom={direction} mode="wait">
          <motion.div
            key={current.name}
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{
              x: { type: 'spring', stiffness: 260, damping: 24 },
              opacity: { duration: 0.2 },
            }}
          >
            <p className="pr-10 text-sm text-slate-100 md:text-base">
              “{current.text}”
            </p>
            <div className="mt-4 flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold text-white">
                  {current.name}
                </p>
                <p className="text-[11px] text-slate-300">
                  {current.city} • {current.product}
                </p>
              </div>
              <div className="rounded-full bg-emerald-500/10 px-3 py-1 text-[11px] text-emerald-200">
                Verified policyholder
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        <div className="mt-4 flex items-center justify-between text-[10px] text-slate-400">
          <div className="flex gap-1.5">
            {testimonials.map((t, i) => (
              <button
                key={t.name}
                type="button"
                onClick={() => setIndex([i, i > index ? 1 : -1])}
                className={`h-1.5 rounded-full transition-all ${
                  i === index ? 'w-4 bg-brand-300' : 'w-1.5 bg-slate-500/70'
                }`}
              />
            ))}
          </div>
          {/* <span>Swipe auto · 6s</span> */}
        </div>
      </div>
    </section>
  );
}

export default Testimonials;


