"use client";

import { motion } from "framer-motion";
import { Building2, UserCircle2, Check } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";

export default function UseCasesSection() {
    const personas = [
        {
            title: "Builders & DAOs",
            icon: Building2,
            subtitle: "For organizations scaling on-chain.",
            features: [
                "Automated Payroll & Streaming",
                "Multi-sig Treasury Management",
                "Vendor Invoicing System",
                "Corporate Card Issuance"
            ],
            cta: "Create Organization",
            color: "text-brand-accent",
            accent: "from-brand-accent/20"
        },
        {
            title: "Traders & Individuals",
            icon: UserCircle2,
            subtitle: "For power users maximizing yield.",
            features: [
                "Self-Custody Personal Visa",
                "Instant Off-Ramp to Bank",
                "Yield-Bearing Savings",
                "Expense Tracking"
            ],
            cta: "Get Personal Account",
            color: "text-brand-gold",
            accent: "from-brand-gold/20"
        }
    ];

    return (
        <section className="py-32 relative z-10">
            <div className="container mx-auto px-6">
                <div className="text-center mb-20">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="font-heading text-3xl md:text-5xl font-bold text-white mb-6"
                    >
                        Built for the <br /> entire ecosystem.
                    </motion.h2>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
                    {personas.map((persona, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.2, duration: 0.6 }}
                            className="h-full"
                        >
                            <div className="h-full relative overflow-hidden rounded-3xl bg-white/[0.03] backdrop-blur-xl border border-white/5 hover:border-white/10 transition-all duration-300 group">
                                {/* Top Accent Line */}
                                <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${persona.accent.replace("from-", "via-").replace("/20", "")} from-transparent to-transparent opacity-50`} />

                                <div className={`absolute inset-0 bg-gradient-to-b ${persona.accent} to-transparent opacity-0 group-hover:opacity-10 transition-opacity duration-500`} />

                                <div className="p-8 md:p-12 relative z-10 flex flex-col items-center text-center h-full">
                                    <div className={`p-5 rounded-2xl bg-white/5 mb-8 ring-1 ring-white/10 ${persona.color} group-hover:scale-110 transition-transform duration-300 shadow-[0_0_30px_-10px_rgba(0,0,0,0.5)]`}>
                                        <persona.icon size={40} strokeWidth={1.5} />
                                    </div>

                                    <h3 className="text-3xl font-bold text-white mb-3 font-heading tracking-tight">{persona.title}</h3>
                                    <p className="text-zinc-400 mb-10 text-lg font-light">{persona.subtitle}</p>

                                    <ul className="space-y-4 mb-12 w-full text-left max-w-xs mx-auto">
                                        {persona.features.map((feature, idx) => (
                                            <li key={idx} className="flex items-center gap-4 text-zinc-300 group/item">
                                                <div className={`w-6 h-6 rounded-full bg-white/5 flex items-center justify-center shrink-0 border border-white/5 group-hover/item:border-${persona.color.split('-')[1]}/50 transition-colors`}>
                                                    <Check size={14} className="text-white" />
                                                </div>
                                                <span className="group-hover/item:text-white transition-colors">{feature}</span>
                                            </li>
                                        ))}
                                    </ul>

                                    <div className="mt-auto w-full">
                                        <Button variant={i === 0 ? "primary" : "outline"} className={`w-full py-6 text-lg rounded-xl ${i === 0 ? 'bg-white text-black hover:bg-zinc-200 shadow-xl shadow-brand-accent/10' : 'border-white/10 hover:bg-white/5 text-white'}`}>
                                            {persona.cta}
                                        </Button>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
