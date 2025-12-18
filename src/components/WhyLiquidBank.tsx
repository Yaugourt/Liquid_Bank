'use client';

import { useEffect, useRef, useState } from 'react';

const reasons = [
    {
        icon: (
            <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
            </svg>
        ),
        title: 'Distribution',
        description: 'Built on Liquid Terminal (open source)',
        color: 'bg-brand-accent/20 text-brand-accent',
    },
    {
        icon: (
            <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2m-2-4h.01M17 16h.01" />
            </svg>
        ),
        title: 'Infrastructure',
        description: 'Powered by Enigma Validator',
        color: 'bg-brand-success/20 text-brand-success',
    },
    {
        icon: (
            <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
        ),
        title: 'First-mover',
        description: 'Only B2B suite for HyperLiquid',
        color: 'bg-brand-gold/20 text-brand-gold',
    },
    {
        icon: (
            <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z" />
            </svg>
        ),
        title: 'Self-custody',
        description: 'Your keys, your funds',
        color: 'bg-brand-accent/20 text-brand-accent',
    },
];

export default function WhyLiquidBank() {
    const [isVisible, setIsVisible] = useState(false);
    const sectionRef = useRef<HTMLElement>(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                }
            },
            { threshold: 0.2 }
        );

        if (sectionRef.current) {
            observer.observe(sectionRef.current);
        }

        return () => observer.disconnect();
    }, []);

    return (
        <section
            id="why-us"
            ref={sectionRef}
            className="relative"
        >
            <div className="section-container">
                {/* Section badge */}
                <div className="text-center mb-12">
                    <span className="inline-block px-3 py-1.5 rounded-full bg-brand-success/10 text-brand-success text-xs font-bold uppercase tracking-wider border border-brand-success/20">
                        Why Us
                    </span>
                </div>

                {/* Headline */}
                <h2
                    className={`text-3xl md:text-5xl font-serif text-white text-center mb-16 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                        }`}
                >
                    Why{' '}
                    <span className="text-brand-success drop-shadow-[0_0_15px_rgba(74,222,128,0.3)]">Liquid Terminal</span>?
                </h2>

                {/* Reasons Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
                    {reasons.map((reason, index) => (
                        <div
                            key={reason.title}
                            className={`group p-6 rounded-2xl glass-card text-center transition-all duration-700 hover:bg-brand-secondary/80 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                                }`}
                            style={{ transitionDelay: `${150 + index * 100}ms` }}
                        >
                            {/* Icon */}
                            <div className={`w-14 h-14 mx-auto rounded-xl ${reason.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                                {reason.icon}
                            </div>

                            {/* Content */}
                            <h3 className="text-lg font-serif font-bold text-white mb-2">
                                {reason.title}
                            </h3>
                            <p className="text-zinc-500 text-sm">
                                {reason.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
