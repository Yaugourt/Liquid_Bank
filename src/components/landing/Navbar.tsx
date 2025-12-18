"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/Button";
import { Menu, X, Terminal } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 50);
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const links = [
        { name: "Features", href: "#features" },
        { name: "How it Works", href: "#workflow" },
        { name: "Security", href: "#security" },
        { name: "Problem", href: "#problem" },
    ];

    return (
        <>
            <motion.header
                className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? "py-4" : "py-6"}`}
                initial={{ y: -100 }}
                animate={{ y: 0 }}
                transition={{ duration: 0.5 }}
            >
                <div className={`container mx-auto px-6 ${scrolled ? "max-w-5xl" : ""}`}>
                    <div className={`flex items-center justify-between h-14 md:h-16 px-4 md:px-6 rounded-full transition-all duration-300 ${scrolled ? "bg-[#0B0E14]/70 backdrop-blur-xl border border-white/10 shadow-lg" : "bg-transparent"}`}>

                        {/* Logo */}
                        <Link href="/" className="flex items-center gap-2 group">
                            <div className="w-8 h-8 bg-brand-accent rounded-lg flex items-center justify-center transition-transform group-hover:rotate-12">
                                <Terminal className="text-[#0B0E14] w-5 h-5" />
                            </div>
                            <span className="font-heading font-bold text-lg text-white tracking-tight group-hover:text-brand-accent transition-colors">
                                Liquid Terminal
                            </span>
                        </Link>

                        {/* Desktop Nav */}
                        <nav className="hidden md:flex items-center gap-8">
                            {links.map(link => (
                                <Link
                                    key={link.name}
                                    href={link.href}
                                    className="text-sm font-medium text-zinc-400 hover:text-white transition-colors relative group"
                                >
                                    {link.name}
                                    <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-brand-accent transition-all group-hover:w-full" />
                                </Link>
                            ))}
                        </nav>

                        {/* CTA & Mobile Menu Toggle */}
                        <div className="flex items-center gap-4">
                            <Link href="#">
                                <Button size="sm" className="hidden md:inline-flex rounded-full px-6 bg-white text-black hover:bg-zinc-200 hover:scale-105 transition-all">
                                    Launch App
                                </Button>
                            </Link>
                            <button
                                onClick={() => setIsOpen(true)}
                                className="md:hidden p-2 text-zinc-400 hover:text-white transition-colors"
                            >
                                <Menu className="w-6 h-6" />
                            </button>
                        </div>

                    </div>
                </div>
            </motion.header>

            {/* Mobile Drawer */}
            <AnimatePresence>
                {isOpen && (
                    <>
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setIsOpen(false)}
                            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm md:hidden"
                        />

                        <motion.div
                            initial={{ x: "100%" }}
                            animate={{ x: 0 }}
                            exit={{ x: "100%" }}
                            transition={{ type: "spring", damping: 25, stiffness: 200 }}
                            className="fixed inset-y-0 right-0 z-50 w-full max-w-sm bg-[#0B0E14] border-l border-white/10 md:hidden p-6 flex flex-col"
                        >
                            <div className="flex items-center justify-end mb-8">
                                <button
                                    onClick={() => setIsOpen(false)}
                                    className="p-2 text-zinc-400 hover:text-white bg-white/5 rounded-full"
                                >
                                    <X className="w-6 h-6" />
                                </button>
                            </div>

                            <nav className="flex flex-col gap-6">
                                {links.map((link, i) => (
                                    <motion.div
                                        key={link.name}
                                        initial={{ opacity: 0, x: 20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: i * 0.1 }}
                                    >
                                        <Link
                                            href={link.href}
                                            className="text-2xl font-heading font-medium text-white hover:text-brand-accent block py-2 border-b border-white/5"
                                            onClick={() => setIsOpen(false)}
                                        >
                                            {link.name}
                                        </Link>
                                    </motion.div>
                                ))}
                            </nav>

                            <div className="mt-auto">
                                <Button className="w-full h-14 text-lg rounded-xl bg-brand-accent text-[#0B0E14] hover:bg-brand-accent/90">
                                    Launch App
                                </Button>
                            </div>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
        </>
    );
}
