'use client';

import { useState, useEffect, useRef } from 'react';

export default function CTA() {
    const [email, setEmail] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitted, setSubmitted] = useState(false);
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
        <section
            id="cta"
            ref={sectionRef}
            className="relative overflow-hidden"
        >
            <div className="section-container">
                <div className="relative max-w-3xl mx-auto text-center">
                    {/* Background effects */}
                    <div className="absolute inset-0 -z-10">
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-gradient-to-r from-[#0066FF] to-[#00D4FF] opacity-10 blur-[100px] rounded-full" />
                    </div>

                    {/* Content */}
                    <h2
                        className={`text-3xl md:text-5xl font-bold text-white mb-6 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                            }`}
                    >
                        Ready to simplify your{' '}
                        <span className="gradient-text">crypto finances</span>?
                    </h2>

                    <p
                        className={`text-gray-400 text-lg mb-10 transition-all duration-700 delay-100 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                            }`}
                    >
                        Be first to access when we launch
                    </p>

                    {/* Form */}
                    <form
                        onSubmit={handleSubmit}
                        className={`flex flex-col sm:flex-row gap-4 max-w-lg mx-auto transition-all duration-700 delay-200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                            }`}
                    >
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="Enter your email"
                            className="flex-1 px-6 py-4 rounded-xl text-white text-lg"
                            required
                            disabled={isSubmitting}
                        />
                        <button
                            type="submit"
                            disabled={isSubmitting || submitted}
                            className="px-10 py-4 rounded-xl glow-button text-white font-semibold text-lg whitespace-nowrap disabled:opacity-60 disabled:cursor-not-allowed"
                        >
                            {submitted ? '✓ Joined!' : isSubmitting ? 'Joining...' : 'Join Waitlist'}
                        </button>
                    </form>

                    {/* Social proof */}
                    <div
                        className={`mt-10 flex items-center justify-center gap-2 text-gray-500 text-sm transition-all duration-700 delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                            }`}
                    >
                        <div className="flex -space-x-2">
                            {[...Array(4)].map((_, i) => (
                                <div
                                    key={i}
                                    className="w-8 h-8 rounded-full bg-gradient-to-br from-[#0066FF] to-[#00D4FF] border-2 border-[#0a0b14] flex items-center justify-center text-xs text-white font-medium"
                                >
                                    {String.fromCharCode(65 + i)}
                                </div>
                            ))}
                        </div>
                        <span className="ml-2">Join 500+ on the waitlist</span>
                    </div>
                </div>
            </div>
        </section>
    );
}
