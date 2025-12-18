'use client';

import { useState, useEffect } from 'react';

export default function Header() {
    const [scrolled, setScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { href: '#problem', label: 'Problem' },
        { href: '#solution', label: 'Solution' },
        { href: '#how-it-works', label: 'How It Works' },
        { href: '#why-us', label: 'Why Us' },
        { href: '#for-who', label: 'For Who' },
    ];

    return (
        <header
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled
                ? 'bg-brand-secondary/80 backdrop-blur-md border-b border-white/5 shadow-xl shadow-black/20'
                : 'bg-transparent'
                }`}
        >
            <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
                {/* Logo */}
                <a href="#" className="flex items-center gap-2 group">
                    <div className="w-10 h-10 rounded-xl bg-brand-accent/10 flex items-center justify-center border border-brand-accent/20 group-hover:bg-brand-accent/20 transition-all">
                        <svg
                            className="w-6 h-6 text-brand-accent"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M13 10V3L4 14h7v7l9-11h-7z"
                            />
                        </svg>
                    </div>
                    <span className="text-lg font-serif tracking-wide text-white group-hover:text-brand-accent transition-colors">
                        Liquid Terminal
                    </span>
                </a>

                {/* Desktop Nav */}
                <nav className="hidden md:flex items-center gap-8">
                    {navLinks.map((link) => (
                        <a
                            key={link.href}
                            href={link.href}
                            className="text-sm font-medium text-white/60 hover:text-white hover:scale-105 transition-all"
                        >
                            {link.label}
                        </a>
                    ))}
                </nav>

                {/* CTA Button */}
                <a
                    href="#cta"
                    className="hidden md:flex items-center gap-2 px-5 py-2.5 rounded-lg bg-brand-accent text-brand-tertiary text-sm font-bold hover:bg-brand-accent/90 transition-all shadow-[0_0_20px_-5px_rgba(131,233,255,0.4)] hover:shadow-[0_0_25px_-5px_rgba(131,233,255,0.6)]"
                >
                    Get Access
                </a>

                {/* Mobile Menu Button */}
                <button
                    onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                    className="md:hidden text-white p-2 hover:bg-white/5 rounded-lg transition-colors"
                    aria-label="Toggle menu"
                >
                    <svg
                        className="w-6 h-6"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                    >
                        {mobileMenuOpen ? (
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M6 18L18 6M6 6l12 12"
                            />
                        ) : (
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M4 6h16M4 12h16M4 18h16"
                            />
                        )}
                    </svg>
                </button>
            </div>

            {/* Mobile Menu */}
            {mobileMenuOpen && (
                <div className="md:hidden bg-brand-secondary/95 backdrop-blur-xl border-t border-white/5 absolute w-full left-0 top-full">
                    <nav className="flex flex-col px-6 py-6 gap-4">
                        {navLinks.map((link) => (
                            <a
                                key={link.href}
                                href={link.href}
                                onClick={() => setMobileMenuOpen(false)}
                                className="text-white/60 hover:text-white transition-colors py-2 text-lg font-medium"
                            >
                                {link.label}
                            </a>
                        ))}
                        <a
                            href="#cta"
                            onClick={() => setMobileMenuOpen(false)}
                            className="mt-4 text-center px-5 py-4 rounded-lg bg-brand-accent text-brand-tertiary font-bold"
                        >
                            Get Access
                        </a>
                    </nav>
                </div>
            )}
        </header>
    );
}
