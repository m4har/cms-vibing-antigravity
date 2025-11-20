"use client"
import { motion } from "framer-motion"

export default function AboutPage() {
    return (
        <div className="container mx-auto px-4 py-16 max-w-4xl">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="space-y-12"
            >
                <div className="space-y-4 border-l-2 border-primary pl-6">
                    <h1 className="text-4xl font-bold font-mono uppercase tracking-tighter">About Prime Planetarium</h1>
                    <p className="text-muted-foreground font-mono text-sm tracking-widest uppercase">System Version 1.0.0 // Build 2024</p>
                </div>

                <div className="grid gap-8 md:grid-cols-2">
                    <div className="space-y-4">
                        <h2 className="text-xl font-bold font-mono uppercase text-foreground">Core Mission</h2>
                        <p className="text-muted-foreground leading-relaxed">
                            Prime Planetarium is designed to be the central nervous system for modern content distribution. 
                            We strip away the unnecessary to focus on raw performance, structural integrity, and data clarity.
                        </p>
                    </div>
                    <div className="space-y-4">
                        <h2 className="text-xl font-bold font-mono uppercase text-foreground">Architecture</h2>
                        <p className="text-muted-foreground leading-relaxed">
                            Built on a foundation of Next.js and SQLite, our architecture prioritizes speed and reliability. 
                            The industrial design language reflects our commitment to functional aesthetics.
                        </p>
                    </div>
                </div>

                <div className="bg-neutral-900/50 border border-neutral-800 p-8 space-y-6">
                    <h3 className="text-lg font-bold font-mono uppercase tracking-wider border-b border-neutral-800 pb-4">System Specifications</h3>
                    <ul className="space-y-3 font-mono text-sm text-muted-foreground">
                        <li className="flex justify-between">
                            <span>FRAMEWORK</span>
                            <span className="text-foreground">NEXT.JS 15</span>
                        </li>
                        <li className="flex justify-between">
                            <span>STYLING</span>
                            <span className="text-foreground">TAILWIND CSS V4</span>
                        </li>
                        <li className="flex justify-between">
                            <span>DATABASE</span>
                            <span className="text-foreground">SQLITE / DRIZZLE</span>
                        </li>
                        <li className="flex justify-between">
                            <span>AUTH</span>
                            <span className="text-foreground">BETTER-AUTH</span>
                        </li>
                    </ul>
                </div>
            </motion.div>
        </div>
    )
}
