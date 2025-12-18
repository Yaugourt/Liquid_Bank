'use client';

import { useEffect, useRef, useState } from 'react';

const audiences = [
    {
        title: 'For Projects & DAOs',
        icon: (
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
            </svg>
        ),
        color: 'bg-brand-accent/20 text-brand-accent',
        features: [
            'Treasury management',
            'Corporate cards for team',
            'Invoice clients in crypto',
            'Run payroll on-chain',
        ],
    },
    {
        title: 'For Traders & Individuals',
        icon: (
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
        ),
        color: 'bg-brand-gold/20 text-brand-gold',
        features: [
            'Personal Visa card',
            'Spend your HL profits',
            'Self-custody',
            'Instant deposits',
        ],
    },
];

export default function ForWho() {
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
            id="for-who"
            ref={sectionRef}
            className="relative"
        >
            <div className="section-container">
                {/* Section badge */}
                <div className="text-center mb-12">
                    <span className="inline-block px-3 py-1.5 rounded-full bg-brand-main/40 text-zinc-400 text-xs font-bold uppercase tracking-wider border border-white/10">
                        For Who
                    </span>
                </div>

                {/* Headline */}
                <h2
                    className={`text-3xl md:text-5xl font-serif text-white text-center mb-16 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                        }`}
                >
                    Built for{' '}
                    <span className="text-brand-accent drop-shadow-[0_0_15px_rgba(131,233,255,0.3)]">everyone in crypto</span>
                </h2>

                {/* Two columns */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-4xl mx-auto">
                    {audiences.map((audience, index) => (
                        <div
                            key={audience.title}
                            className={`relative p-8 rounded-3xl glass-card overflow-hidden transition-all duration-700 hover:bg-brand-secondary/80 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                                }`}
                            style={{ transitionDelay: `${200 + index * 150}ms` }}
                        >
                            {/* Header */}
                            <div className="flex items-center gap-4 mb-6">
                                <div className={`w-14 h-14 rounded-xl ${audience.color} flex items-center justify-center`}>
                                    {audience.icon}
                                </div>
                                <h3 className="text-xl font-serif font-bold text-white">
                                    {audience.title}
                                </h3>
                            </div>

                            {/* Features */}
                            <ul className="space-y-4">
                                {audience.features.map((feature, featureIndex) => (
                                    <li
                                        key={featureIndex}
                                        className="flex items-center gap-3"
                                    >
                                        <div className={`w-5 h-5 rounded-full ${audience.color} flex items-center justify-center flex-shrink-0 bg-opacity-20`}>
                                            <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                                                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                            </svg>
                                        </div>
                                        <span className="text-zinc-300">{feature}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
