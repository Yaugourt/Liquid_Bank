import { Terminal, Github, Twitter, Disc } from "lucide-react";
import Link from "next/link";

export default function Footer() {
    return (
        <footer className="py-20 relative z-10 border-t border-white/5 bg-[#0B0E14]/40 backdrop-blur-xl">
            <div className="container mx-auto px-6">
                <div className="flex flex-col md:flex-row justify-between items-center gap-8 md:gap-0">

                    <div className="flex items-center gap-3 group">
                        <div className="w-10 h-10 bg-brand-accent/10 border border-brand-accent/20 rounded-xl flex items-center justify-center transition-transform group-hover:rotate-12 group-hover:bg-brand-accent/20">
                            <Terminal className="text-brand-accent w-5 h-5" />
                        </div>
                        <span className="font-heading font-bold text-2xl text-white tracking-tight">Liquid Terminal</span>
                    </div>

                    <div className="flex items-center gap-8">
                        {[
                            { icon: Twitter, href: "#" },
                            { icon: Github, href: "#" },
                            { icon: Disc, href: "#" } // Disc for Discord generic
                        ].map((social, i) => (
                            <Link key={i} href={social.href} className="text-zinc-500 hover:text-white transition-colors hover:scale-110 transform duration-200">
                                <social.icon size={20} />
                            </Link>
                        ))}
                    </div>

                </div>

                <div className="mt-12 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-zinc-600">
                    <div>
                        © {new Date().getFullYear()} Liquid Bank. All rights reserved on-chain.
                    </div>
                    <div className="flex gap-8">
                        <Link href="#" className="hover:text-brand-accent transition-colors">Privacy Policy</Link>
                        <Link href="#" className="hover:text-brand-accent transition-colors">Terms of Service</Link>
                    </div>
                </div>

            </div>
        </footer>
    );
}
