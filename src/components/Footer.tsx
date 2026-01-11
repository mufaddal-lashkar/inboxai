import { motion } from 'framer-motion';

export const Footer = () => {
  return (
    <footer className="relative py-12 border-t border-border">
      <div className="max-w-5xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo / Brand */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="flex items-center gap-2"
          >
            <div className="w-8 h-8 rounded-lg bg-primary/20 border border-primary/30 flex items-center justify-center">
              <span className="text-primary font-mono font-bold text-sm">AI</span>
            </div>
            <span className="font-semibold text-foreground">InboxAI</span>
          </motion.div>

          {/* Code comment footer */}
          <div className="font-mono text-sm text-muted-foreground">
            <span className="text-primary/60">{'/*'}</span>
            <span className="mx-2">Built with intelligence, powered by automation</span>
            <span className="text-primary/60">{'*/'}</span>
          </div>

          {/* Copyright */}
          <div className="text-sm text-muted-foreground">
            © 2025 InboxAI
          </div>
        </div>
      </div>
    </footer>
  );
};
