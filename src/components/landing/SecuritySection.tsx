"use client";

import { motion } from "framer-motion";
import { Shield, Lock, Terminal } from "lucide-react";

export default function SecuritySection() {
    const steps = [
        { label: "ENCRYPTION", status: "AES-256-GCM", color: "text-brand-accent" },
        { label: "AUDIT_LOGS", status: "IMMUTABLE", color: "text-brand-success" },
        { label: "ACCESS", status: "MULTI-SIG 3/5", color: "text-brand-gold" },
        { label: "COMPLIANCE", status: "SOC2 TYPE II", color: "text-brand-accent" }
    ];

    return (
        <section id="security" className="py-32 relative z-10 overflow-hidden">
            {/* Subtle Grid Background - Localized */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] pointer-events-none" />

            <div className="container mx-auto px-6 relative z-10">
                <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24">

                    {/* Left Content */}
                    <div className="lg:w-1/2">
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="inline-flex items-center gap-2 mb-8 px-4 py-1.5 bg-white/5 rounded-full border border-white/10 text-brand-accent text-sm font-mono tracking-wide"
                        >
                            <Shield className="w-3.5 h-3.5" />
                            <span>Enterprise-Grade Security</span>
                        </motion.div>

                        <motion.h2
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.1 }}
                            className="font-heading text-4xl md:text-6xl font-bold text-white mb-6 tracking-tight leading-tight"
                        >
                            Built for the <br /> Trustless Era.
                        </motion.h2>

                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.2 }}
                            className="text-lg text-zinc-400 leading-relaxed mb-10 font-light"
                        >
                            Liquid Terminal is engineered with a security-first architecture.
                            We combine on-chain transparency with institutional-grade controls.
                        </motion.p>

                        <ul className="space-y-5">
                            {[
                                "Non-custodial by default",
                                "Real-time anomaly detection",
                                "Hardware wallet integration (Ledger, Trezor)"
                            ].map((item, i) => (
                                <motion.li
                                    key={i}
                                    initial={{ opacity: 0, x: -20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: 0.3 + (i * 0.1) }}
                                    className="flex items-center gap-4 text-zinc-300"
                                >
                                    <div className="h-6 w-6 rounded-full bg-brand-accent/10 flex items-center justify-center border border-brand-accent/20">
                                        <Lock className="w-3.5 h-3.5 text-brand-accent" />
                                    </div>
                                    <span className="font-medium">{item}</span>
                                </motion.li>
                            ))}
                        </ul>
                    </div>

                    {/* Right Terminal Visual */}
                    <div className="lg:w-1/2 w-full">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95, y: 20 }}
                            whileInView={{ opacity: 1, scale: 1, y: 0 }}
                            transition={{ duration: 0.6 }}
                            className="rounded-2xl bg-black/80 backdrop-blur-xl border border-white/10 p-1 font-mono text-sm shadow-2xl relative overflow-hidden group"
                        >
                            {/* Terminal Window Header */}
                            <div className="bg-white/5 px-4 py-3 rounded-t-xl flex items-center gap-3 border-b border-white/5">
                                <div className="flex gap-2">
                                    <div className="w-3 h-3 rounded-full bg-[#ff5f56] border border-[#ff5f56]/20" />
                                    <div className="w-3 h-3 rounded-full bg-[#ffbd2e] border border-[#ffbd2e]/20" />
                                    <div className="w-3 h-3 rounded-full bg-[#27c93f] border border-[#27c93f]/20" />
                                </div>
                                <div className="flex-1 text-center font-mono text-xs text-zinc-500 flex items-center justify-center gap-2 opacity-50">
                                    <Terminal size={10} />
                                    security_audit.sh — bash — 80x24
                                </div>
                            </div>

                            {/* Terminal Body */}
                            <div className="p-6 space-y-3 min-h-[300px] text-xs md:text-sm bg-black/40">
                                <div className="text-zinc-400 flex gap-2">
                                    <span className="text-brand-success">➜</span>
                                    <span className="text-blue-400">~/liquid-terminal</span>
                                    <span className="text-white">$ run security_check --target=core_protocol</span>
                                </div>

                                <div className="h-2" />

                                {steps.map((step, i) => (
                                    <motion.div
                                        key={i}
                                        initial={{ opacity: 0, x: -10 }}
                                        whileInView={{ opacity: 1, x: 0 }}
                                        transition={{ delay: i * 0.2 + 0.5 }}
                                        className="flex gap-4 items-center font-medium"
                                    >
                                        <span className="text-zinc-500 w-24">[{step.label}]</span>
                                        <span className="text-zinc-600">................</span>
                                        <span className={`${step.color}`}>{step.status}</span>
                                        {i === steps.length - 1 && (
                                            <motion.span
                                                initial={{ opacity: 0 }}
                                                animate={{ opacity: [0, 1, 0] }}
                                                transition={{ repeat: Infinity, duration: 0.8 }}
                                                className="inline-block w-2 h-4 bg-brand-accent ml-2"
                                            />
                                        )}
                                    </motion.div>
                                ))}

                                <motion.div
                                    initial={{ opacity: 0 }}
                                    whileInView={{ opacity: 1 }}
                                    transition={{ delay: 1.5 }}
                                    className="text-brand-success mt-6 border-l-2 border-brand-success pl-4 py-1"
                                >
                                    &gt; AUDIT COMPLETE. <br />
                                    &gt; SYSTEM INTEGRITY: 100%
                                </motion.div>
                            </div>

                            {/* Reflection/Gloss */}
                            <div className="absolute top-0 right-0 w-full h-full bg-gradient-to-bl from-white/5 via-transparent to-transparent pointer-events-none opacity-50" />
                        </motion.div>
                    </div>

                </div>
            </div>
        </section>
    );
}
