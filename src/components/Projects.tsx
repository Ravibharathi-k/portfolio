"use client";

import { motion } from "framer-motion";
import { ExternalLink, Github, Monitor } from "lucide-react";

export default function Projects() {
    const projects = [
        {
            title: "Rural Education Enhancement",
            tagline: "Flagship Project • AI + Offline Learning",
            description: "AI-powered web app designed for under-resourced communities. Features offline learning modules, interactive doubt-solving, and gamified quizzes.",
            tech: ["Python", "Machine Learning", "Offline PWA"],
            color: "from-cyan-500/20 to-violet-500/20",
        },
        {
            title: "AI & Data Insights",
            tagline: "Academic Research",
            description: "Extensive analysis using ML models for predictive data visualization. Focused on industry-level AI integration.",
            tech: ["PyTorch", "Data Viz", "ML"],
            color: "from-violet-500/20 to-magenta-500/20",
        }
    ];

    return (
        <section id="projects" className="py-24 px-4">
            <div className="max-w-6xl mx-auto">
                <motion.h2
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    className="text-4xl font-bold mb-16 neon-text text-magenta-400 flex items-center gap-4"
                >
                    <span className="h-px w-12 bg-magenta-400"></span> active_deployments
                </motion.h2>

                <div className="grid md:grid-cols-2 gap-8">
                    {projects.map((project, index) => (
                        <motion.div
                            key={project.title}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.2 }}
                            whileHover={{ y: -10 }}
                            className={`p-8 rounded-3xl border border-white/5 bg-gradient-to-br ${project.color} backdrop-blur-md relative overflow-hidden group`}
                        >
                            <div className="absolute top-0 right-0 p-6 opacity-20 group-hover:opacity-100 transition-opacity">
                                <Monitor className="w-12 h-12 text-white" />
                            </div>

                            <span className="text-xs font-mono text-cyan-400 tracking-widest mb-4 block uppercase underline underline-offset-4 decoration-magenta-500/50">
                                {project.tagline}
                            </span>

                            <h3 className="text-3xl font-black mb-4 text-white uppercase group-hover:text-cyan-400 transition-colors">
                                {project.title}
                            </h3>

                            <p className="text-gray-400 mb-8 leading-relaxed">
                                {project.description}
                            </p>

                            <div className="flex flex-wrap gap-2 mb-8">
                                {project.tech.map(t => (
                                    <span key={t} className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-xs font-mono text-gray-300">
                                        {t}
                                    </span>
                                ))}
                            </div>

                            <div className="flex gap-4">
                                <button className="flex items-center gap-2 text-sm font-bold text-cyan-400 hover:gap-3 transition-all">
                                    LIVE_DEMO <ExternalLink className="w-4 h-4" />
                                </button>
                                <button className="flex items-center gap-2 text-sm font-bold text-gray-500 hover:text-white transition-colors">
                                    SOURCE_CODE <Github className="w-4 h-4" />
                                </button>
                            </div>

                            {/* Scanline effect */}
                            <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[length:100%_2px,3px_100%] pointer-events-none opacity-20" />
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
