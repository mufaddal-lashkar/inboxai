import { motion } from 'framer-motion';
import { ReactNode } from 'react';

interface GlowButtonProps {
    children: ReactNode;
    onClick?: () => void;
    className?: string;
}

export const GlowButton = ({ children, onClick, className = '' }: GlowButtonProps) => {
    return (
        <motion.button
            onClick={onClick}
            className={`
        relative px-8 py-4 font-semibold text-primary-foreground
        bg-primary rounded-lg overflow-hidden
        transition-all duration-300
        hover:scale-105 active:scale-95
        ${className}
      `}
            whileHover={{
                boxShadow: '0 0 30px hsl(47 85% 49% / 0.6), 0 0 60px hsl(47 85% 49% / 0.3)'
            }}
            whileTap={{ scale: 0.95 }}
        >
            {/* Shimmer effect */}
            <motion.div
                className="absolute inset-0 bg-shimmer bg-[length:200%_100%] pointer-events-none"
                animate={{ backgroundPosition: ['200% 0', '-200% 0'] }}
                transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
            />

            {/* Content */}
            <span className="relative z-10 flex items-center gap-2 font-mono text-sm tracking-wide">
                <span className="text-primary-foreground/60">{'>'}</span>
                {children}
            </span>
        </motion.button>
    );
};
