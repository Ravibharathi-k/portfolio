"use client";

import { motion } from "framer-motion";

export default function Hero() {
    return (
        <section className="relative h-screen flex flex-col items-center justify-center text-center px-4 overflow-hidden">
            <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1.5, ease: "easeOut" }}
                className="z-10"
            >
                <h1 className="text-6xl md:text-8xl font-black tracking-tighter mb-4 glitch-effect" data-text="RAVIBHARATHI K">
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-violet-500 to-magenta-500">
                        RAVIBHARATHI K
                    </span>
                </h1>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5, duration: 1 }}
                    className="text-xl md:text-2xl font-mono text-cyan-300 mb-8 tracking-widest uppercase"
                >
                    Artificial Intelligence & Data Science Engineer
                </motion.p>

                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1, duration: 1 }}
                    className="max-w-xl mx-auto text-gray-400 italic mb-10"
                >
                    “Building intelligent systems for an inclusive future”
                </motion.p>

                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <motion.a
                        whileHover={{ scale: 1.05, boxShadow: "0 0 20px rgba(0, 243, 255, 0.5)" }}
                        whileTap={{ scale: 0.95 }}
                        href="#projects"
                        className="px-8 py-3 bg-cyan-600/20 border border-cyan-500 text-cyan-400 rounded-full font-bold backdrop-blur-sm transition-all"
                    >
                        ENTER PORTFOLIO
                    </motion.a>
                    <motion.a
                        whileHover={{ scale: 1.05, boxShadow: "0 0 20px rgba(157, 0, 255, 0.5)" }}
                        whileTap={{ scale: 0.95 }}
                        href="#contact"
                        className="px-8 py-3 bg-violet-600/20 border border-violet-500 text-violet-400 rounded-full font-bold backdrop-blur-sm transition-all"
                    >
                        CONTACT TERM
                    </motion.a>
                </div>
            </motion.div>

            {/* Background radial glow */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,243,255,0.05)_0%,transparent_70%)] pointer-events-none" />
        </section>
    );
}
