'use client';

import { useState } from 'react';

export default function Hero() {
    const [email, setEmail] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!email) return;

        setIsSubmitting(true);
        // Simulate API call - replace with actual API integration
        await new Promise(resolve => setTimeout(resolve, 1000));
        setSubmitted(true);
        setIsSubmitting(false);
        setEmail('');
    };

    return (
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
            {/* Background orbs (Subtle) */}
            <div className="absolute top-[-20%] right-[-10%] w-[800px] h-[800px] bg-brand-accent/5 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute bottom-[-20%] left-[-10%] w-[600px] h-[600px] bg-blue-900/10 rounded-full blur-3xl pointer-events-none" />

            {/* Grid overlay */}
            <div
                className="absolute inset-0 opacity-[0.03]"
                style={{
                    backgroundImage: `
            linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)
          `,
                    backgroundSize: '40px 40px'
                }}
            />

            <div className="section-container relative z-10 text-center">
                {/* Badge */}
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-brand-secondary/80 border border-white/5 mb-8 animate-fade-in backdrop-blur-sm">
                    <span className="w-1.5 h-1.5 rounded-full bg-brand-accent animate-pulse" />
                    <span className="text-xs font-medium text-white/60 tracking-wider uppercase">Built for HyperLiquid</span>
                </div>

                {/* Headline */}
                <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif text-white mb-6 animate-fade-in delay-100 leading-tight">
                    The Complete Financial
                    <br />
                    <span className="text-brand-accent drop-shadow-[0_0_15px_rgba(131,233,255,0.3)]">Terminal</span>
                </h1>

                {/* Subheadline */}
                <p className="text-lg md:text-xl text-white/40 max-w-2xl mx-auto mb-10 animate-fade-in delay-200 leading-relaxed">
                    Treasury, cards, invoicing, expenses, payroll, and accounting — all in one platform.
                </p>

                {/* Email Form */}
                <form
                    onSubmit={handleSubmit}
                    className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto animate-fade-in delay-300"
                >
                    <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="Enter your email"
                        className="flex-1 glass-input px-5 py-3.5 rounded-xl text-white placeholder:text-white/30"
                        required
                        disabled={isSubmitting}
                    />
                    <button
                        type="submit"
                        disabled={isSubmitting || submitted}
                        className="px-8 py-3.5 rounded-xl bg-brand-accent text-brand-tertiary font-bold hover:bg-brand-accent/90 transition-all shadow-[0_0_20px_-5px_rgba(131,233,255,0.4)] hover:shadow-[0_0_25px_-5px_rgba(131,233,255,0.6)] disabled:opacity-60 disabled:cursor-not-allowed"
                    >
                        {submitted ? '✓ Joined!' : isSubmitting ? 'Joining...' : 'Get Early Access'}
                    </button>
                </form>

                {/* Trust indicators */}
                <div className="mt-12 flex flex-wrap items-center justify-center gap-8 text-xs font-mono text-white/30 animate-fade-in delay-400 uppercase tracking-widest">
                    <div className="flex items-center gap-2">
                        <div className="w-1 h-1 bg-brand-success rounded-full" />
                        <span>Self-custody</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <div className="w-1 h-1 bg-brand-success rounded-full" />
                        <span>No lock-in</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <div className="w-1 h-1 bg-brand-success rounded-full" />
                        <span>Enterprise ready</span>
                    </div>
                </div>

                {/* Scroll indicator */}
                <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce opacity-50">
                    <svg className="w-5 h-5 text-white/40" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 14l-7 7m0 0l-7-7" />
                    </svg>
                </div>
            </div>
        </section>
    );
}
