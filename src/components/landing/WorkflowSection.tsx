"use client";

import { motion } from "framer-motion";
import { UserCheck, Wallet2, LayoutDashboard } from "lucide-react";

export default function WorkflowSection() {
    const steps = [
        {
            icon: UserCheck,
            title: "KYC / KYB Verification",
            desc: "Complete business verification in minutes. We support registered entities and DAOs alike.",
            color: "text-brand-accent",
            bg: "bg-brand-accent/10",
            border: "border-brand-accent/20"
        },
        {
            icon: Wallet2,
            title: "Connect Treasury",
            desc: "Link your existing multi-sig or hardware wallets. Non-custodial security by default.",
            color: "text-brand-gold",
            bg: "bg-brand-gold/10",
            border: "border-brand-gold/20"
        },
        {
            icon: LayoutDashboard,
            title: "Unified Control",
            desc: "Instant access to payroll, cards, and invoicing from a single terminal interface.",
            color: "text-brand-success",
            bg: "bg-brand-success/10",
            border: "border-brand-success/20"
        }
    ];

    return (
        <section id="workflow" className="py-32 relative z-10">
            <div className="container mx-auto px-6">
                <div className="text-center mb-20">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="font-heading text-3xl md:text-5xl font-bold text-white mb-6"
                    >
                        Operational in <br /> <span className="text-brand-gold">three simple steps.</span>
                    </motion.h2>
                </div>

                <div className="relative max-w-5xl mx-auto">
                    {/* Connecting Line (Desktop) */}
                    <div className="absolute left-[28px] md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-white/10 to-transparent -translate-x-1/2 hidden md:block" />

                    {/* Connecting Line (Mobile) - Adjusted position */}
                    <div className="absolute left-[28px] top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-white/10 to-transparent md:hidden" />

                    <div className="space-y-16 md:space-y-24">
                        {steps.map((step, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, margin: "-100px" }}
                                transition={{ duration: 0.6, delay: i * 0.2 }}
                                className={`relative flex flex-col md:flex-row gap-8 items-center ${i % 2 === 1 ? "md:flex-row-reverse" : ""}`}
                            >
                                {/* Center Node */}
                                <div className="absolute left-[28px] md:left-1/2 w-6 h-6 rounded-full bg-[#0B0E14] border-4 border-[#0B0E14] ring-1 ring-white/20 -translate-x-1/2 z-10 flex items-center justify-center shadow-[0_0_15px_rgba(255,255,255,0.2)]">
                                    <div className={`w-2 h-2 rounded-full ${step.bg.replace('/10', '')}`} />
                                </div>

                                {/* Content Card */}
                                <div className={`w-full md:w-1/2 pl-20 md:pl-0 ${i % 2 === 0 ? "md:pr-16 md:text-right" : "md:pl-16 md:text-left"}`}>
                                    <div className={`relative p-8 rounded-3xl bg-white/[0.02] backdrop-blur-xl border border-white/5 hover:border-white/10 transition-all duration-300 group ${i % 2 === 0 ? "md:items-end" : "md:items-start"} flex flex-col items-start`}>

                                        {/* Hover Gradient */}
                                        <div className={`absolute inset-0 bg-gradient-to-br ${step.bg.replace('bg-', 'from-').replace('/10', '/5')} to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl`} />

                                        <div className={`relative z-10 inline-flex items-center justify-center p-3.5 rounded-2xl mb-5 bg-white/5 border border-white/5 ${step.color} group-hover:scale-110 transition-transform duration-300`}>
                                            <step.icon className="w-6 h-6" />
                                        </div>
                                        <h3 className="relative z-10 text-xl md:text-2xl font-bold text-white mb-3 font-heading tracking-tight">{step.title}</h3>
                                        <p className="relative z-10 text-zinc-400 leading-relaxed text-sm md:text-base font-light">{step.desc}</p>
                                    </div>
                                </div>

                                {/* Empty spacing for grid alignment */}
                                <div className="hidden md:block w-1/2" />

                            </motion.div>
                        ))}
                    </div>
                </div>

            </div>
        </section>
    );
}
