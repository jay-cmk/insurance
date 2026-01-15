import { motion } from 'framer-motion';
import { FileText, FileCheck, CheckCircle2, ArrowRight } from 'lucide-react';
import { fadeInUp, staggerContainer } from '../motion/variants.js';

const steps = [
  {
    icon: FileText,
    title: 'Fill in Your Details',
    description:
      'Fill in your details and get insurance policy premium quotes from top-rated insurers instantly.',
    iconBg: 'bg-blue-100',
    iconColor: 'text-blue-600',
  },
  {
    icon: FileCheck,
    title: 'Select a Plan',
    description:
      'From numerous available quotes, choose the one that best suits your requirements and budget.',
    iconBg: 'bg-blue-100',
    iconColor: 'text-blue-600',
  },
  {
    icon: CheckCircle2,
    title: 'Make Payment and Sit Back',
    description: 'Pay online and get your policy right away in your inbox.',
    iconBg: 'bg-blue-100',
    iconColor: 'text-blue-600',
  },
];

function HowItWorks() {
  return (
    <section className="space-y-6 py-8">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4 }}
        className="text-2xl font-bold text-white md:text-3xl"
      >
        How InsuranceDekho Works?
      </motion.h2>

      <motion.div
        variants={staggerContainer}
        initial="initial"
        whileInView="animate"
        viewport={{ once: true, amount: 0.2 }}
        className="grid gap-6 md:grid-cols-3"
      >
        {steps.map((step, index) => {
          const Icon = step.icon;
          return (
            <motion.div
              key={step.title}
              variants={fadeInUp}
              className="relative flex flex-col items-start"
            >
              <div className="flex w-full flex-col items-start gap-4">
                <div
                  className={`flex h-16 w-16 items-center justify-center rounded-lg ${step.iconBg} shadow-sm`}
                >
                  <Icon className={`h-8 w-8 ${step.iconColor}`} />
                </div>

                <div className="space-y-2">
                  <h3 className="text-lg font-bold text-white md:text-xl">
                    {step.title}
                  </h3>
                  <p className="text-base leading-relaxed text-slate-300">
                    {step.description}
                  </p>
                </div>
              </div>

              {index < steps.length - 1 && (
                <div className="absolute -right-3 top-8 hidden text-pink-300 md:block">
                  <ArrowRight className="h-6 w-6" />
                </div>
              )}
            </motion.div>
          );
        })}
      </motion.div>
    </section>
  );
}

export default HowItWorks;

