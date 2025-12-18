"use client";

import * as React from "react";
import { motion, HTMLMotionProps } from "framer-motion";
import { cn } from "@/lib/utils";

interface CardProps extends HTMLMotionProps<"div"> {
    children: React.ReactNode;
    hoverEffect?: boolean;
}

const Card = React.forwardRef<HTMLDivElement, CardProps>(
    ({ className, children, hoverEffect = true, ...props }, ref) => {
        return (
            <motion.div
                ref={ref}
                className={cn(
                    "relative overflow-hidden rounded-2xl border border-white/5 bg-[#151A25]/60 backdrop-blur-md shadow-xl shadow-black/20",
                    hoverEffect && "transition-all hover:border-white/10 hover:shadow-2xl hover:shadow-[#83E9FF]/5 group",
                    className
                )}
                {...props}
            >
                {children}
                {hoverEffect && (
                    <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100 bg-[radial-gradient(400px_at_50%_-10%,rgba(131,233,255,0.05),transparent)]" />
                )}
            </motion.div>
        );
    }
);
Card.displayName = "Card";

export { Card };
