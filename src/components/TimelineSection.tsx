import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Radio, Brain, Cpu, Zap, Send } from 'lucide-react';

const steps = [
  {
    icon: Radio,
    title: 'Inbox Listener Activated',
    code: 'inbox.listen({ continuous: true })',
    description: 'System continuously monitors incoming emails',
  },
  {
    icon: Brain,
    title: 'AI Intent Analysis',
    code: 'const intent = ai.classify(email)',
    description: 'Classifies email purpose: resume request, urgent issue, form, or informational',
  },
  {
    icon: Cpu,
    title: 'Decision Engine',
    code: 'const action = engine.decide(intent, urgency)',
    description: 'Determines next action based on intent and urgency score',
  },
  {
    icon: Zap,
    title: 'Automated Action Layer',
    code: 'await actions.execute(action)',
    description: 'Sends resume, acknowledgment, fills form draft, or generates summary',
  },
  {
    icon: Send,
    title: 'User Notification',
    code: 'telegram.notify(summary)',
    description: 'Clean AI summary sent to Telegram. User stays informed without opening inbox.',
  },
];

export const TimelineSection = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: '-100px' });

  return (
    <section className="relative py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-radial" />

      {/* Section header */}
      <div className="relative z-10 max-w-4xl mx-auto px-6 mb-20 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-block font-mono text-sm text-primary mb-4">
            {'// program.execute(pipeline)'}
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            The Execution Flow
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            From inbox ping to Telegram notification — every step is automated, intelligent, instant.
          </p>
        </motion.div>
      </div>

      {/* Timeline */}
      <div ref={containerRef} className="relative max-w-4xl mx-auto px-6">
        {/* Main timeline line */}
        <div className="absolute left-8 md:left-1/2 md:-translate-x-px top-0 bottom-0 w-0.5 bg-border overflow-hidden">
          <motion.div
            className="absolute inset-0 bg-gradient-to-b from-primary via-primary to-transparent"
            initial={{ scaleY: 0 }}
            animate={isInView ? { scaleY: 1 } : {}}
            transition={{ duration: 1.5, ease: 'easeOut' }}
            style={{ originY: 0 }}
          />
        </div>

        {/* Steps */}
        <div className="relative space-y-12 md:space-y-16">
          {steps.map((step, index) => {
            const Icon = step.icon;
            const isEven = index % 2 === 0;

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                className={`relative flex items-start gap-6 md:gap-0 ${
                  isEven ? 'md:flex-row' : 'md:flex-row-reverse'
                }`}
              >
                {/* Timeline node */}
                <div className="absolute left-8 md:left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-primary glow-primary z-10">
                  <motion.div
                    className="absolute inset-0 rounded-full bg-primary"
                    animate={{ scale: [1, 1.5, 1], opacity: [1, 0.5, 1] }}
                    transition={{ duration: 2, repeat: Infinity, delay: index * 0.3 }}
                  />
                </div>

                {/* Content */}
                <div className={`flex-1 pl-12 md:pl-0 ${isEven ? 'md:pr-12 md:text-right' : 'md:pl-12'}`}>
                  <div className={`inline-block p-6 rounded-xl border border-border bg-card/50 glass ${
                    isEven ? 'md:ml-auto' : ''
                  }`}>
                    {/* Icon and title */}
                    <div className={`flex items-center gap-3 mb-3 ${
                      isEven ? 'md:flex-row-reverse' : ''
                    }`}>
                      <div className="w-10 h-10 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center">
                        <Icon className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <span className="font-mono text-xs text-muted-foreground">
                          step[{index}]
                        </span>
                        <h3 className="text-lg font-semibold text-foreground">
                          {step.title}
                        </h3>
                      </div>
                    </div>

                    {/* Code */}
                    <div className={`font-mono text-sm text-primary/80 bg-code-bg border border-code-border rounded-md px-3 py-2 mb-3 ${
                      isEven ? 'md:text-left' : ''
                    }`}>
                      {step.code}
                    </div>

                    {/* Description */}
                    <p className={`text-sm text-muted-foreground ${isEven ? 'md:text-right' : ''}`}>
                      {step.description}
                    </p>
                  </div>
                </div>

                {/* Spacer for alternating layout */}
                <div className="hidden md:block flex-1" />
              </motion.div>
            );
          })}
        </div>

        {/* Data flow animation */}
        <motion.div
          className="absolute left-8 md:left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-primary glow-primary-intense z-20"
          animate={isInView ? {
            y: [0, 1000],
            opacity: [1, 0],
          } : {}}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: 'linear',
            repeatDelay: 1,
          }}
        />
      </div>
    </section>
  );
};
