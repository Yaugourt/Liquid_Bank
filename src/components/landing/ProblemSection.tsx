"use client";

import { motion } from "framer-motion";
import { FileSpreadsheet, Lock, AlertTriangle, CheckCircle2 } from "lucide-react";
import { Card } from "@/components/ui/Card";

export default function ProblemSection() {
    return (
        <section id="problem" className="py-32 relative overflow-hidden z-10">
            <div className="container mx-auto px-6">

                <div className="text-center mb-20">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-red-500/10 border border-red-500/20 text-red-500 text-xs font-mono mb-6"
                    >
                        <AlertTriangle className="w-3 h-3" />
                        <span>The Fragmentation Problem</span>
                    </motion.div>

                    <h2 className="font-heading text-3xl md:text-5xl font-bold text-white mb-6">
                        Stop running your treasury <br /> on <span className="text-red-500">spreadsheets.</span>
                    </h2>
                    <p className="text-zinc-400 max-w-2xl mx-auto text-lg font-light leading-relaxed">
                        The average crypto project uses 5-7 disconnected tools. No integration. Security risks. Hours wasted on manual reconciliation.
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    {/* CHAOS SIDE */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="relative h-[450px] w-full bg-white/[0.02] backdrop-blur-md rounded-3xl border border-white/5 overflow-hidden flex items-center justify-center p-8 group"
                    >
                        {/* Background Noise with subtle red tint */}
                        <div className="absolute inset-0 bg-gradient-to-br from-red-500/5 to-transparent group-hover:bg-red-500/10 transition-colors duration-500" />

                        {/* Floating Elements */}
                        {[
                            { icon: FileSpreadsheet, label: "Excel_V3_FINAL.xlsx", x: -100, y: -80, rot: -12, delay: 0 },
                            { icon: Lock, label: "Keys.txt", x: 110, y: -50, rot: 15, delay: 1 },
                            { icon: AlertTriangle, label: "Missed Payment", x: -50, y: 90, rot: -5, delay: 0.5 },
                            { icon: FileSpreadsheet, label: "Payroll_Dec.csv", x: 70, y: 60, rot: 8, delay: 1.5 },
                        ].map((item, i) => (
                            <motion.div
                                key={i}
                                animate={{
                                    y: [item.y, item.y - 15, item.y],
                                    rotate: [item.rot, item.rot + 5, item.rot - 5, item.rot]
                                }}
                                transition={{
                                    duration: 5,
                                    repeat: Infinity,
                                    ease: "easeInOut",
                                    delay: item.delay
                                }}
                                style={{ x: item.x }}
                                className="absolute bg-[#0B0E14]/80 border border-red-500/20 p-4 rounded-xl shadow-2xl flex items-center gap-3 backdrop-blur-md z-10 hover:border-red-500/50 transition-colors"
                            >
                                <div className="w-8 h-8 rounded-lg bg-red-500/10 flex items-center justify-center text-red-500">
                                    <item.icon size={16} />
                                </div>
                                <span className="text-sm font-mono text-red-100/80">{item.label}</span>
                            </motion.div>
                        ))}

                        <div className="absolute inset-0 flex items-center justify-center z-0">
                            <span className="text-[14rem] font-bold text-red-500/5 select-none blur-sm">X</span>
                        </div>
                        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-red-500/50 text-xs font-mono uppercase tracking-widest">
                            Current Workflow
                        </div>
                    </motion.div>

                    {/* CONTROL SIDE (Liquid Terminal) */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="relative h-[450px] w-full bg-brand-secondary/40 backdrop-blur-xl rounded-3xl border border-brand-accent/20 overflow-hidden flex flex-col p-1 shadow-[0_0_60px_-20px_rgba(131,233,255,0.15)] group"
                    >
                        <div className="bg-white/5 h-10 flex items-center px-4 gap-2 border-b border-white/5 rounded-t-[20px]">
                            <div className="flex gap-1.5">
                                <div className="w-2.5 h-2.5 rounded-full bg-red-500/50" />
                                <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/50" />
                                <div className="w-2.5 h-2.5 rounded-full bg-green-500/50" />
                            </div>
                            <span className="text-[10px] text-zinc-400 font-mono ml-3 opacity-60">liquid_terminal_os — v2.0.4</span>
                        </div>

                        <div className="flex-1 p-8 font-mono text-sm relative">
                            <div className="absolute inset-0 bg-brand-accent/5 pointer-events-none" />

                            <div className="space-y-4">
                                <div className="flex items-center gap-3 text-zinc-400">
                                    <span className="text-brand-accent">➜</span>
                                    <span>Initializing centralized dashboard...</span>
                                </div>

                                {[
                                    "Syncing Wallets...",
                                    "Verifying Permissions...",
                                    "Automating Payroll...",
                                    "Generating Tax Reports..."
                                ].map((step, i) => (
                                    <motion.div
                                        key={i}
                                        initial={{ opacity: 0, x: -10 }}
                                        whileInView={{ opacity: 1, x: 0 }}
                                        transition={{ delay: 0.5 + i * 0.2 }}
                                        className="flex items-center gap-3 pl-4 border-l border-white/5"
                                    >
                                        <CheckCircle2 className="w-4 h-4 text-brand-success" />
                                        <span className="text-white">{step}</span>
                                        <span className="text-zinc-600 text-xs ml-auto">[OK]</span>
                                    </motion.div>
                                ))}

                                <motion.div
                                    initial={{ opacity: 0, scale: 0.95 }}
                                    whileInView={{ opacity: 1, scale: 1 }}
                                    transition={{ delay: 1.5 }}
                                    className="mt-8 p-4 bg-brand-accent/10 border border-brand-accent/20 rounded-lg text-brand-accent text-xs relative overflow-hidden"
                                >
                                    <div className="absolute top-0 right-0 p-2 opacity-50">
                                        <div className="animate-spin w-4 h-4 border-2 border-current border-t-transparent rounded-full" />
                                    </div>
                                    Status: OPERATIONAL <br />
                                    Efficiency: +340%
                                </motion.div>
                            </div>
                        </div>
                    </motion.div>

                </div>
            </div>
        </section>
    );
}
