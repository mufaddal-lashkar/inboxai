import { motion } from 'framer-motion';

const codeSnippets = [
  'await inbox.filter()',
  'ai.classify(email)',
  'telegram.send(summary)',
  'const urgency = 0.95',
  'resume.attach()',
  'form.autofill(data)',
  'response.acknowledge()',
  'intent: "urgent"',
  '{ status: "sent" }',
  'priority: HIGH',
];

export const FloatingCode = () => {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {codeSnippets.map((snippet, i) => (
        <motion.div
          key={i}
          className="absolute font-mono text-xs text-primary/20"
          initial={{ 
            x: Math.random() * 100 + '%',
            y: Math.random() * 100 + '%',
            opacity: 0 
          }}
          animate={{ 
            y: [null, '-20%', '120%'],
            opacity: [0, 0.3, 0],
          }}
          transition={{
            duration: 15 + Math.random() * 10,
            delay: i * 2,
            repeat: Infinity,
            ease: 'linear',
          }}
          style={{
            left: `${(i * 10) % 90}%`,
          }}
        >
          {snippet}
        </motion.div>
      ))}
    </div>
  );
};
