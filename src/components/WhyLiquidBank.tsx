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
        gradient: 'from-blue-500 to-cyan-400',
    },
    {
        icon: (
            <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2m-2-4h.01M17 16h.01" />
            </svg>
        ),
        title: 'Infrastructure',
        description: 'Powered by Enigma Validator',
        gradient: 'from-purple-500 to-pink-400',
    },
    {
        icon: (
            <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
        ),
        title: 'First-mover',
        description: 'Only B2B suite for HyperLiquid',
        gradient: 'from-amber-500 to-orange-400',
    },
    {
        icon: (
            <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z" />
            </svg>
        ),
        title: 'Self-custody',
        description: 'Your keys, your funds',
        gradient: 'from-green-500 to-emerald-400',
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
                    <span className="inline-block px-4 py-1.5 rounded-full bg-[#0066FF]/10 text-[#00D4FF] text-sm font-medium border border-[#0066FF]/20">
                        Why Us
                    </span>
                </div>

                {/* Headline */}
                <h2
                    className={`text-3xl md:text-5xl font-bold text-white text-center mb-16 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                        }`}
                >
                    Why{' '}
                    <span className="gradient-text">Liquid Bank</span>?
                </h2>

                {/* Reasons Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
                    {reasons.map((reason, index) => (
                        <div
                            key={reason.title}
                            className={`group p-6 rounded-2xl glass-card text-center transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                                }`}
                            style={{ transitionDelay: `${150 + index * 100}ms` }}
                        >
                            {/* Icon */}
                            <div className={`w-14 h-14 mx-auto rounded-xl bg-gradient-to-br ${reason.gradient} flex items-center justify-center text-white mb-4 group-hover:scale-110 transition-transform duration-300`}>
                                {reason.icon}
                            </div>

                            {/* Content */}
                            <h3 className="text-lg font-semibold text-white mb-2">
                                {reason.title}
                            </h3>
                            <p className="text-gray-400 text-sm">
                                {reason.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
