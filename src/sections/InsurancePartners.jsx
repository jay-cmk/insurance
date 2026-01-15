import { useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { fadeInUp } from '../motion/variants.js';

const categories = [
  'General',
  'Car',
  'Bike',
  'Health',
  'Term',
  'Life',
  'Investment',
  'Business',
  'Travel',
];

const partners = {
  General: [
    { name: 'Zuno Insurance', logo: 'Zuno', color: 'bg-teal-500' },
    { name: 'Magma Insurance', logo: 'MAGMA', color: 'bg-red-500' },
    { name: 'Raheja QBE Insurance', logo: 'RAHEJA QBE', color: 'bg-blue-500' },
    { name: 'National Insurance', logo: 'National', color: 'bg-teal-600' },
    { name: 'HDFC ERGO', logo: 'HDFC ERGO', color: 'bg-blue-600' },
    { name: 'ICICI Lombard', logo: 'ICICI', color: 'bg-indigo-600' },
  ],
  Car: [
    { name: 'Bajaj Allianz', logo: 'Bajaj', color: 'bg-blue-500' },
    { name: 'Reliance General', logo: 'Reliance', color: 'bg-purple-500' },
    { name: 'Tata AIG', logo: 'Tata AIG', color: 'bg-red-500' },
  ],
  Bike: [
    { name: 'Bajaj Allianz', logo: 'Bajaj', color: 'bg-blue-500' },
    { name: 'Reliance General', logo: 'Reliance', color: 'bg-purple-500' },
  ],
  Health: [
    { name: 'Star Health', logo: 'Star', color: 'bg-green-500' },
    { name: 'Aditya Birla', logo: 'ABHIL', color: 'bg-orange-500' },
  ],
  Term: [
    { name: 'LIC', logo: 'LIC', color: 'bg-blue-600' },
    { name: 'HDFC Life', logo: 'HDFC Life', color: 'bg-indigo-600' },
  ],
  Life: [
    { name: 'LIC', logo: 'LIC', color: 'bg-blue-600' },
    { name: 'SBI Life', logo: 'SBI Life', color: 'bg-blue-500' },
  ],
  Investment: [
    { name: 'HDFC Life', logo: 'HDFC Life', color: 'bg-indigo-600' },
    { name: 'ICICI Prudential', logo: 'ICICI Pru', color: 'bg-purple-600' },
  ],
  Business: [
    { name: 'Bajaj Allianz', logo: 'Bajaj', color: 'bg-blue-500' },
    { name: 'ICICI Lombard', logo: 'ICICI', color: 'bg-indigo-600' },
  ],
  Travel: [
    { name: 'Reliance General', logo: 'Reliance', color: 'bg-purple-500' },
    { name: 'Tata AIG', logo: 'Tata AIG', color: 'bg-red-500' },
  ],
};

function InsurancePartners() {
  const [activeCategory, setActiveCategory] = useState('General');
  const [currentIndex, setCurrentIndex] = useState(0);

  const currentPartners = partners[activeCategory] || partners.General;
  const itemsPerView = 4;
  const maxIndex = Math.max(0, currentPartners.length - itemsPerView);

  const handlePrev = () => {
    setCurrentIndex((prev) => Math.max(0, prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => Math.min(maxIndex, prev + 1));
  };

  const handleCategoryChange = (cat) => {
    setActiveCategory(cat);
    setCurrentIndex(0);
  };

  const translateX = `-${currentIndex * (100 / itemsPerView)}%`;

  return (
    <section className="space-y-6 py-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4 }}
        className="space-y-2"
      >
        <h2 className="text-2xl font-bold text-white md:text-3xl">
          Our Insurance Partners
        </h2>
        <p className="text-base text-slate-300">
          We&apos;re associated with India&apos;s popular insurance companies.
        </p>
      </motion.div>

      {/* Category Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-white/10 pb-2">
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => handleCategoryChange(cat)}
            className={`px-3 py-1.5 text-base font-medium transition-colors ${
              activeCategory === cat
                ? 'border-b-2 border-brand-400 text-brand-300'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Carousel */}
      <div className="relative">
        <button
          type="button"
          onClick={handlePrev}
          disabled={currentIndex === 0}
          className="absolute left-0 top-1/2 z-10 -translate-y-1/2 rounded-full bg-white/10 border border-white/20 p-2 shadow-lg backdrop-blur-glass transition-opacity disabled:opacity-30 disabled:cursor-not-allowed hover:bg-white/20"
          aria-label="Previous partners"
        >
          <ChevronLeft className="h-5 w-5 text-white" />
        </button>

        <div className="mx-10 overflow-hidden">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0 }}
            animate={{
              opacity: 1,
              x: translateX,
            }}
            transition={{
              opacity: { duration: 0.3 },
              x: {
                type: 'spring',
                stiffness: 300,
                damping: 30,
              },
            }}
            className="flex gap-4"
          >
            {currentPartners.map((partner, idx) => (
              <motion.div
                key={`${partner.name}-${idx}`}
                variants={fadeInUp}
                initial="initial"
                whileInView="animate"
                viewport={{ once: true }}
                className="flex min-w-[calc(25%-12px)] flex-col items-center justify-center rounded-lg border border-white/10 bg-slate-900/70 p-4 shadow-sm backdrop-blur-glass"
              >
                <div
                  className={`mb-2 flex h-16 w-16 items-center justify-center rounded-lg ${partner.color} text-xs font-bold text-white`}
                >
                  {partner.logo}
                </div>
                <p className="text-center text-sm font-medium text-slate-200">
                  {partner.name}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>

        <button
          type="button"
          onClick={handleNext}
          disabled={currentIndex >= maxIndex}
          className="absolute right-0 top-1/2 z-10 -translate-y-1/2 rounded-full bg-white/10 border border-white/20 p-2 shadow-lg backdrop-blur-glass transition-opacity disabled:opacity-30 disabled:cursor-not-allowed hover:bg-white/20"
          aria-label="Next partners"
        >
          <ChevronRight className="h-5 w-5 text-white" />
        </button>
      </div>
    </section>
  );
}

export default InsurancePartners;

