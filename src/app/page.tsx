"use client"
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[calc(100vh-4rem)] relative overflow-hidden bg-background">
      {/* Grid Background */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#202020_1px,transparent_1px),linear-gradient(to_bottom,#202020_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] -z-10 pointer-events-none" />
      
      <div className="container px-4 md:px-6 flex flex-col items-center text-center space-y-8 z-10">
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="space-y-6"
        >
            <div className="inline-block border border-neutral-800 bg-neutral-900/50 px-3 py-1 text-xs font-mono text-neutral-400 backdrop-blur-sm">
                SYSTEM STATUS: ONLINE
            </div>
            <h1 className="text-5xl font-bold tracking-tighter sm:text-6xl md:text-8xl lg:text-9xl font-mono uppercase text-foreground">
                Prime<br/>Planetarium
            </h1>
            <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl font-light tracking-wide">
                The next generation content management system. <br/>
                Engineered for performance. Designed for clarity.
            </p>
        </motion.div>

        <motion.div
             initial={{ opacity: 0, y: 20 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ duration: 0.5, delay: 0.2 }}
             className="flex flex-col sm:flex-row gap-4"
        >
            <Link href="/articles">
                <Button size="lg" className="h-14 px-10 font-mono text-sm uppercase tracking-widest rounded-none border border-neutral-700 bg-neutral-900 hover:bg-neutral-800 text-foreground">
                    Explore Data
                </Button>
            </Link>
            <Link href="/register">
                <Button size="lg" variant="outline" className="h-14 px-10 font-mono text-sm uppercase tracking-widest rounded-none border-neutral-700 hover:bg-neutral-900 hover:text-foreground bg-transparent">
                    Initialize Access
                </Button>
            </Link>
        </motion.div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-neutral-800 to-transparent" />
      <div className="absolute bottom-0 left-1/2 w-px h-24 bg-gradient-to-t from-neutral-800 to-transparent" />
    </div>
  );
}
