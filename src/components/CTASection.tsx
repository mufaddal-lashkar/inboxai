import { motion } from 'framer-motion';
import { GlowButton } from './GlowButton';
import { useNavigate } from 'react-router-dom';

export const CTASection = () => {
    const navigate = useNavigate();

    return (
        <section className="relative py-32 overflow-hidden">
            {/* Background */}
            <div className="absolute inset-0 bg-gradient-dark" />

            {/* Radial glow */}
            <div className="absolute inset-0 bg-gradient-radial from-primary/10 via-transparent to-transparent opacity-50" />

            <div className="relative z-10 max-w-3xl mx-auto px-6 text-center">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                >
                    {/* Terminal prompt */}
                    <div className="inline-flex items-center gap-3 font-mono text-sm text-muted-foreground mb-8">
                        <span className="text-primary">$</span>
                        <span>ready_to_automate</span>
                        <span className="text-primary">?</span>
                        <motion.span
                            className="w-2 h-5 bg-primary"
                            animate={{ opacity: [1, 0] }}
                            transition={{ duration: 0.8, repeat: Infinity }}
                        />
                    </div>

                    <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-6">
                        Stop reading emails.
                        <br />
                        <span className="text-gradient-primary">Start shipping.</span>
                    </h2>

                    <p className="text-lg text-muted-foreground mb-10 max-w-xl mx-auto">
                        Let AI handle the inbox noise while you focus on what matters.
                        <br />
                        <span className="font-mono text-sm text-primary/60">
                            {'// zero configuration. instant setup.'}
                        </span>
                    </p>

                    <GlowButton onClick={() => navigate('/dashboard')}>Automate My Inbox</GlowButton>

                    {/* Stats */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.5 }}
                        className="mt-16 grid grid-cols-3 gap-8 max-w-md mx-auto"
                    >
                        {[
                            { value: '<5min', label: 'Setup Time' },
                            { value: '24/7', label: 'Monitoring' },
                            { value: '∞', label: 'Time Saved' },
                        ].map((stat, i) => (
                            <div key={i} className="text-center">
                                <div className="text-2xl md:text-3xl font-bold text-primary font-mono">
                                    {stat.value}
                                </div>
                                <div className="text-sm text-muted-foreground mt-1">
                                    {stat.label}
                                </div>
                            </div>
                        ))}
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
};
