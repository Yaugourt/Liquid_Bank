'use client';

import { useEffect, useRef, useState } from 'react';

const tools = [
    { name: 'Safe', icon: '🔐' },
    { name: 'Request', icon: '📝' },
    { name: 'Cryptio', icon: '📊' },
    { name: 'Sheets', icon: '📑' },
    { name: 'Credit Cards', icon: '💳' },
];

export default function Problem() {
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
            id="problem"
            ref={sectionRef}
            className="relative overflow-hidden"
        >
            <div className="section-container">
                {/* Section badge */}
                <div className="text-center mb-12">
                    <span className="inline-block px-3 py-1.5 rounded-full bg-red-500/10 text-red-400 text-xs font-bold uppercase tracking-wider border border-red-500/20">
                        The Problem
                    </span>
                </div>

                {/* Headline */}
                <h2
                    className={`text-3xl md:text-5xl font-serif text-white text-center mb-6 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                        }`}
                >
                    Crypto projects use{' '}
                    <span className="text-red-400 drop-shadow-[0_0_15px_rgba(248,113,113,0.3)]">5-7 fragmented tools</span>
                </h2>

                <p
                    className={`text-white/40 text-center text-lg max-w-xl mx-auto mb-16 transition-all duration-700 delay-100 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                        }`}
                >
                    No integration. Hours wasted. Security risks.
                </p>

                {/* Tool icons */}
                <div
                    className={`flex flex-wrap justify-center gap-4 md:gap-6 mb-16 transition-all duration-700 delay-200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                        }`}
                >
                    {tools.map((tool, index) => (
                        <div
                            key={tool.name}
                            className="flex flex-col items-center gap-2 p-4 md:p-6 rounded-2xl glass-card w-[100px] md:w-[120px] bg-brand-secondary/40 hover:bg-brand-secondary/60"
                            style={{ transitionDelay: `${200 + index * 50}ms` }}
                        >
                            <span className="text-3xl md:text-4xl filter saturate-0 group-hover:saturate-100 transition-all">{tool.icon}</span>
                            <span className="text-xs md:text-sm text-zinc-400 text-center font-mono">{tool.name}</span>
                        </div>
                    ))}
                </div>

                {/* Pain points */}
                <div
                    className={`grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto transition-all duration-700 delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                        }`}
                >
                    {[
                        { icon: '🔗', title: 'No Integration', desc: 'Tools don\'t talk to each other' },
                        { icon: '⏱️', title: 'Hours Wasted', desc: 'Manual data entry everywhere' },
                        { icon: '⚠️', title: 'Security Risks', desc: 'Multiple attack surfaces' },
                    ].map((point) => (
                        <div
                            key={point.title}
                            className="text-center p-6 rounded-2xl bg-red-500/5 border border-red-500/10 hover:bg-red-500/10 transition-colors"
                        >
                            <span className="text-2xl mb-3 block opacity-80">{point.icon}</span>
                            <h3 className="text-white font-serif font-semibold mb-2">{point.title}</h3>
                            <p className="text-zinc-500 text-sm">{point.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
