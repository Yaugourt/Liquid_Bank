"use client";

import { motion } from "framer-motion";
import { Card } from "@/components/ui/Card";
import { CreditCard, Landmark, Users, Receipt, ShieldCheck, ArrowUpRight } from "lucide-react";

export default function ServicesGrid() {
    const features = [
        {
            title: "Corporate Treasury",
            description: "Manage multi-sig wallets and yield generation directly from your terminal.",
            icon: Landmark,
            colSpan: "md:col-span-2",
            gradient: "from-brand-accent/10 via-brand-accent/5 to-transparent",
            delay: 0
        },
        {
            title: "Instant Cards",
            description: "Issue virtual cards for your team in seconds. 0% FX fees.",
            icon: CreditCard,
            colSpan: "md:col-span-1",
            gradient: "from-brand-gold/10 via-brand-gold/5 to-transparent",
            delay: 0.1
        },
        {
            title: "Global Payroll",
            description: "Pay your team in USDC, HYPE, or fiat. Automated compliance.",
            icon: Users,
            colSpan: "md:col-span-1",
            gradient: "from-brand-success/10 via-brand-success/5 to-transparent",
            delay: 0.2
        },
        {
            title: "Smart Invoicing",
            description: "Create and track on-chain invoices with real-time settlement.",
            icon: Receipt,
            colSpan: "md:col-span-2",
            gradient: "from-purple-500/10 via-purple-500/5 to-transparent",
            delay: 0.3
        },
    ];

    return (
        <section id="features" className="py-32 container mx-auto px-4 md:px-6 relative z-10">
            <div className="mb-20 text-center">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="font-heading text-4xl md:text-6xl font-bold text-white mb-6 tracking-tight"
                >
                    Everything you need <br /> to run on-chain.
                </motion.h2>
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.1 }}
                    className="text-lg text-zinc-400 max-w-2xl mx-auto font-light leading-relaxed"
                >
                    Replace your fragmented stack with a unified financial operating system.
                    Designed for speed, security, and scale.
                </motion.p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
                {features.map((feature, i) => (
                    <motion.div
                        key={i}
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: feature.delay, duration: 0.5 }}
                        className={`${feature.colSpan} group relative`}
                    >
                        <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-xl" />

                        <div className="relative h-full min-h-[280px] flex flex-col p-8 rounded-3xl bg-brand-secondary/40 backdrop-blur-xl border border-white/5 hover:border-white/10 transition-all duration-300 overflow-hidden group-hover:-translate-y-1">

                            {/* Hover Gradient Background */}
                            <div className={`absolute inset-0 bg-gradient-to-br ${feature.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />

                            <div className="relative z-10 flex justify-between items-start mb-8">
                                <div className="p-3.5 rounded-2xl bg-white/5 border border-white/10 text-white group-hover:scale-110 transition-transform duration-300">
                                    <feature.icon strokeWidth={1.5} size={28} />
                                </div>
                                <ArrowUpRight className="text-zinc-600 group-hover:text-white transition-colors duration-300" />
                            </div>

                            <div className="relative z-10 mt-auto">
                                <h3 className="text-2xl font-bold text-white mb-3 tracking-tight">{feature.title}</h3>
                                <p className="text-zinc-400 leading-relaxed font-light">
                                    {feature.description}
                                </p>
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>
        </section>
    );
}
