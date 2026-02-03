"use client";

import { motion } from "framer-motion";
import { GraduationCap, Briefcase, Award } from "lucide-react";

export default function Timeline() {
    const experiences = [
        {
            type: "internship",
            title: "AI Internship",
            org: "Staque",
            date: "4 Weeks",
            details: ["Evolution of Artificial Intelligence", "Industry-level AI insights"],
            icon: <Briefcase className="w-5 h-5" />,
            color: "border-cyan-500",
        },
        {
            type: "education",
            title: "B.Tech – AI & Data Science",
            org: "Knowledge Institute of Technology",
            date: "Ongoing (CGPA: 7.08)",
            details: ["Specializing in Machine Learning and Data Science architectures."],
            icon: <GraduationCap className="w-5 h-5" />,
            color: "border-violet-500",
        },
        {
            type: "certification",
            title: "GUVI Certifications",
            org: "GUVI Geek Network",
            date: "2023-2024",
            details: ["Data Viz (Python)", "Machine Learning", "PyTorch Deep Learning", "Python Zero to Hero"],
            icon: <Award className="w-5 h-5" />,
            color: "border-magenta-500",
        },
    ];

    return (
        <section id="timeline" className="py-24 px-4 bg-black/30">
            <div className="max-w-4xl mx-auto">
                <motion.h2
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    className="text-4xl font-bold mb-16 neon-text text-violet-400 flex items-center gap-4"
                >
                    <span className="h-px w-12 bg-violet-400"></span> neural_growth_log
                </motion.h2>

                <div className="relative border-l-2 border-white/5 ml-4 pl-8 space-y-12">
                    {experiences.map((exp, index) => (
                        <motion.div
                            key={exp.title}
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ delay: index * 0.2 }}
                            className="relative"
                        >
                            {/* Dot */}
                            <div className={`absolute -left-12 top-0 w-8 h-8 rounded-full bg-black border-2 ${exp.color} flex items-center justify-center text-white scale-110 shadow-[0_0_15px_rgba(255,255,255,0.1)]`}>
                                {exp.icon}
                            </div>

                            <div className="glass-morphism p-6 rounded-2xl border-white/5 hover:border-white/20 transition-all">
                                <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 mb-4">
                                    <div>
                                        <h3 className="text-2xl font-bold text-white uppercase tracking-tight">{exp.title}</h3>
                                        <p className="text-cyan-400 font-mono text-sm">{exp.org}</p>
                                    </div>
                                    <span className="px-4 py-1 rounded-full bg-white/5 text-xs text-gray-400 font-mono border border-white/10 w-fit">
                                        {exp.date}
                                    </span>
                                </div>

                                <ul className="space-y-2">
                                    {exp.details.map((detail, i) => (
                                        <li key={i} className="text-gray-400 text-sm flex items-start gap-2">
                                            <span className="text-cyan-500 mt-1">▹</span>
                                            {detail}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
