import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Filter, MessageSquare, FileText, AlertTriangle, FormInput } from 'lucide-react';

const features = [
  {
    icon: Filter,
    title: 'Smart Email Filtering',
    code: 'inbox.filter({ keywords, whitelist })',
    description: 'AI scans incoming emails using keywords and whitelisted senders. Noise is eliminated, only meaningful emails are processed.',
    position: 'left' as const,
  },
  {
    icon: MessageSquare,
    title: 'Instant AI Summarization → Telegram',
    code: 'telegram.send(ai.summarize(email))',
    description: 'Important emails are summarized into clear, human-readable insights. Summaries are instantly delivered to Telegram.',
    position: 'right' as const,
  },
  {
    icon: FileText,
    title: 'Automatic Resume & Document Sending',
    code: 'if (intent === "resume_request") reply.attach(docs)',
    description: 'If an email requests a resume or predefined document, the system replies automatically with the correct attachment.',
    position: 'left' as const,
  },
  {
    icon: AlertTriangle,
    title: 'Urgency Detection & Auto Acknowledgement',
    code: 'const urgency = ai.score(email); // 0-1',
    description: 'AI generates an urgency score. If critical, it auto-replies: "The user has been notified and will respond shortly."',
    position: 'right' as const,
  },
  {
    icon: FormInput,
    title: 'Form Detection & Auto Draft Filling',
    code: 'form.detect(link) && draft.fill(userData)',
    description: 'If an email contains a form link, user data is intelligently filled. Draft is saved for final human verification.',
    position: 'left' as const,
  },
];

const FlowConnector = ({ index }: { index: number }) => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <div ref={ref} className="absolute left-1/2 -translate-x-1/2 h-32 flex items-center justify-center">
      <svg
        width="2"
        height="100%"
        className="overflow-visible"
      >
        <motion.line
          x1="1"
          y1="0"
          x2="1"
          y2="100%"
          stroke="url(#flowGradient)"
          strokeWidth="2"
          strokeDasharray="8 8"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={isInView ? { pathLength: 1, opacity: 1 } : {}}
          transition={{ duration: 1, delay: index * 0.2 }}
        />
        <defs>
          <linearGradient id="flowGradient" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="hsl(47 85% 49%)" stopOpacity="0.8" />
            <stop offset="100%" stopColor="hsl(47 85% 49%)" stopOpacity="0.2" />
          </linearGradient>
        </defs>
      </svg>
      
      {/* Data flow dots */}
      <motion.div
        className="absolute w-2 h-2 rounded-full bg-primary glow-primary"
        initial={{ y: -50, opacity: 0 }}
        animate={isInView ? { 
          y: [0, 80],
          opacity: [1, 0],
        } : {}}
        transition={{ 
          duration: 2,
          repeat: Infinity,
          delay: index * 0.3,
          ease: 'linear',
        }}
      />
    </div>
  );
};

const FeatureBlock = ({ 
  feature, 
  index 
}: { 
  feature: typeof features[0]; 
  index: number;
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });
  const Icon = feature.icon;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: feature.position === 'left' ? -50 : 50 }}
      animate={isInView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className={`relative max-w-xl ${
        feature.position === 'left' 
          ? 'md:mr-auto md:pr-12' 
          : 'md:ml-auto md:pl-12'
      }`}
    >
      {/* Connector dot on center line */}
      <div 
        className={`hidden md:block absolute top-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-primary glow-primary ${
          feature.position === 'left' ? '-right-2' : '-left-2'
        }`}
      />
      
      {/* Content card */}
      <div className="relative p-6 rounded-xl border border-border bg-card/50 glass border-glow">
        {/* Icon */}
        <div className="inline-flex items-center justify-center w-12 h-12 rounded-lg bg-primary/10 border border-primary/20 mb-4">
          <Icon className="w-6 h-6 text-primary" />
        </div>

        {/* Title */}
        <h3 className="text-xl font-semibold text-foreground mb-2">
          {feature.title}
        </h3>

        {/* Code snippet */}
        <div className="font-mono text-sm text-primary/80 bg-code-bg border border-code-border rounded-md px-3 py-2 mb-4">
          <span className="text-muted-foreground">{'//'} </span>
          {feature.code}
        </div>

        {/* Description */}
        <p className="text-muted-foreground leading-relaxed">
          {feature.description}
        </p>

        {/* Glowing accent line */}
        <motion.div
          className={`absolute top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-primary/50 to-transparent ${
            feature.position === 'left' ? 'right-0' : 'left-0'
          }`}
          initial={{ scaleY: 0 }}
          animate={isInView ? { scaleY: 1 } : {}}
          transition={{ duration: 0.8, delay: index * 0.1 + 0.3 }}
          style={{ originY: 0 }}
        />
      </div>
    </motion.div>
  );
};

export const FeaturesSection = () => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section className="relative py-32 overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-dark" />
      
      {/* Section header */}
      <div className="relative z-10 max-w-4xl mx-auto px-6 mb-20 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          ref={ref}
        >
          <span className="inline-block font-mono text-sm text-primary mb-4">
            {'// features.map((f) => <Component {...f} />)'}
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Intelligence at Every Step
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Data flows through our AI pipeline, transforming email chaos into actionable insights.
          </p>
        </motion.div>
      </div>

      {/* Features with flowing connectors */}
      <div className="relative max-w-5xl mx-auto px-6">
        {/* Center line */}
        <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-border to-transparent" />

        {/* Features */}
        <div className="space-y-12 md:space-y-0">
          {features.map((feature, index) => (
            <div key={index} className="relative md:py-8">
              <FeatureBlock feature={feature} index={index} />
              {index < features.length - 1 && (
                <div className="hidden md:block">
                  <FlowConnector index={index} />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
