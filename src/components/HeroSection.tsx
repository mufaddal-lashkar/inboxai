import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { CodeRain } from './CodeRain';
import { FloatingCode } from './FloatingCode';
import { GlowButton } from './GlowButton';

export const HeroSection = () => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  return (
    <section
      ref={ref}
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-dark"
    >
      {/* Background effects */}
      <motion.div style={{ y }} className="absolute inset-0">
        <CodeRain />
        <FloatingCode />
        
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-radial from-primary/5 via-transparent to-transparent" />
        
        {/* Bottom fade */}
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
      </motion.div>

      {/* Content */}
      <motion.div
        style={{ opacity }}
        className="relative z-10 max-w-5xl mx-auto px-6 text-center"
      >
        {/* Terminal-style header */}
        {/* <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-2 mb-8 rounded-full border border-border glass"
        >
          <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
          <span className="font-mono text-sm text-muted-foreground">
            system.status: <span className="text-primary">ACTIVE</span>
          </span>
        </motion.div> */}

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6"
        >
          <span className="text-foreground">Your inbox is noisy — </span>
          <br className="hidden md:block" />
          <span className="text-gradient-primary">
            our AI reads, decides, responds, and acts
          </span>
          <span className="text-foreground"> for you.</span>
        </motion.h1>

        {/* Subtext */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          <span className="font-mono text-primary/80">{'// '}</span>
          Automatically filter emails, understand intent, take smart actions, and get 
          clean summaries via Telegram — zero inbox time required.
        </motion.p>

        {/* CTA */}
        {/* <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <GlowButton>Automate My Inbox</GlowButton>
        </motion.div> */}

        {/* Code-style metrics */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
          className="mt-16 flex flex-wrap justify-center gap-8 font-mono text-sm"
        >
          {[
            { label: 'emails_processed', value: '99.9%' },
            { label: 'response_time', value: '<2s' },
            { label: 'accuracy', value: '97.3%' },
          ].map((metric, i) => (
            <div key={i} className="flex items-center gap-2 text-muted-foreground">
              <span className="text-primary/60">const</span>
              <span>{metric.label}</span>
              <span className="text-primary/60">=</span>
              <span className="text-primary">{metric.value}</span>
              <span className="text-primary/60">;</span>
            </div>
          ))}
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="w-6 h-10 rounded-full border-2 border-primary/30 flex items-start justify-center p-2"
        >
          <motion.div
            animate={{ opacity: [0.3, 1, 0.3] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-1.5 h-3 bg-primary rounded-full"
          />
        </motion.div>
      </motion.div>
    </section>
  );
};
