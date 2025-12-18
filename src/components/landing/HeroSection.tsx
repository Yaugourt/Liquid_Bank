"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { ArrowRight, ChevronRight } from "lucide-react";

export default function HeroSection() {
    const containerVariants: any = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.15,
                delayChildren: 0.2,
            },
        },
    };

    const itemVariants: any = {
        hidden: { opacity: 0, y: 30, filter: "blur(10px)" },
        visible: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.8, ease: "easeOut" } },
    };

    return (
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20 pb-40">
            <motion.div
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                className="container px-4 md:px-6 relative z-10 flex flex-col items-center text-center max-w-5xl mx-auto"
            >
                <motion.div variants={itemVariants} className="mb-8">
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-md text-brand-accent text-sm font-medium tracking-wide shadow-[0_0_20px_-5px_rgba(131,233,255,0.3)]">
                        <span className="relative flex h-2 w-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-accent opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-accent"></span>
                        </span>
                        The Financial OS for HyperLiquid
                    </div>
                </motion.div>

                <motion.h1 variants={itemVariants} className="font-heading text-6xl md:text-8xl lg:text-9xl font-bold leading-[0.95] tracking-tight text-white mb-10 drop-shadow-2xl">
                    One Terminal. <br />
                    <span className="text-transparent bg-clip-text bg-gradient-to-br from-white via-zinc-200 to-zinc-500">
                        Total Control.
                    </span>
                </motion.h1>

                <motion.p variants={itemVariants} className="text-xl md:text-2xl text-zinc-400 max-w-3xl mb-12 leading-relaxed font-light">
                    Manage treasury, payments, and payroll. Seamlessly integrated with the <span className="text-white font-medium">HyperLiquid</span> ecosystem.
                </motion.p>

                <motion.div variants={itemVariants} className="flex flex-col sm:flex-row items-center gap-6">
                    <Button size="lg" className="h-14 px-8 text-lg rounded-full bg-white text-black hover:bg-zinc-200 hover:scale-105 transition-all duration-300 shadow-[0_0_40px_-10px_rgba(255,255,255,0.3)]">
                        Start Now
                        <ChevronRight className="ml-1 h-5 w-5" />
                    </Button>
                    <Button variant="ghost" size="lg" className="h-14 px-8 text-lg rounded-full text-zinc-400 hover:text-white hover:bg-white/5 border border-transparent hover:border-white/10 transition-all duration-300">
                        View Demo
                    </Button>
                </motion.div>
            </motion.div>
        </section>
    );
}
