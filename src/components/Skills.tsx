"use client";

import { motion } from "framer-motion";
import { Cpu, Database, Code, ShieldCheck } from "lucide-react";

const skills = [
    { name: "Python", category: "Technical", level: 90, icon: <Code className="w-5 h-5 text-cyan-400" /> },
    { name: "Java", category: "Technical", level: 80, icon: <Code className="w-5 h-5 text-cyan-400" /> },
    { name: "C (Basic)", category: "Technical", level: 60, icon: <Code className="w-5 h-5 text-cyan-400" /> },
    { name: "Machine Learning", category: "AI & Data", level: 85, icon: <Cpu className="w-5 h-5 text-violet-400" /> },
    { name: "Deep Learning", category: "AI & Data", level: 80, icon: <Cpu className="w-5 h-5 text-violet-400" /> },
    { name: "Data Viz", category: "AI & Data", level: 85, icon: <Database className="w-5 h-5 text-violet-400" /> },
    { name: "OOP", category: "Concepts", level: 90, icon: <ShieldCheck className="w-5 h-5 text-magenta-400" /> },
    { name: "Optimization", category: "Concepts", level: 85, icon: <ShieldCheck className="w-5 h-5 text-magenta-400" /> },
];

export default function Skills() {
    return (
        <section id="skills" className="py-24 px-4 relative">
            <div className="max-w-6xl mx-auto">
                <motion.h2
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                    className="text-4xl font-bold mb-16 neon-text text-cyan-400 flex items-center gap-4"
                >
                    <span className="h-px w-12 bg-cyan-400"></span> core_sub_routines
                </motion.h2>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {skills.map((skill, index) => (
                        <motion.div
                            key={skill.name}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                            whileHover={{ scale: 1.05, borderColor: "rgba(0, 243, 255, 0.5)" }}
                            className="glass-morphism p-6 rounded-xl border border-white/5 relative group cursor-pointer overflow-hidden"
                        >
                            <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

                            <div className="flex items-center gap-3 mb-4">
                                {skill.icon}
                                <span className="font-mono text-xs text-gray-400 uppercase tracking-tighter">{skill.category}</span>
                            </div>

                            <h3 className="text-xl font-bold mb-4">{skill.name}</h3>

                            <div className="w-full h-1.5 bg-black/50 rounded-full overflow-hidden">
                                <motion.div
                                    initial={{ width: 0 }}
                                    whileInView={{ width: `${skill.level}%` }}
                                    transition={{ duration: 1.5, delay: 0.2 }}
                                    className="h-full bg-gradient-to-r from-cyan-500 to-violet-500"
                                />
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
