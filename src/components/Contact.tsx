"use client";

import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Send } from "lucide-react";

export default function Contact() {
    return (
        <section id="contact" className="py-24 px-4 overflow-hidden">
            <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    className="space-y-8"
                >
                    <h2 className="text-5xl font-black neon-text text-magenta-400">CONNECT_TRANSCEIVER</h2>
                    <p className="text-gray-400 text-lg max-w-md">
                        Operational node ready for collaboration. Initialize communication for intelligent system development.
                    </p>

                    <div className="space-y-6">
                        <div className="flex items-center gap-4 text-cyan-400 font-mono">
                            <div className="w-12 h-12 rounded-lg bg-cyan-400/10 flex items-center justify-center border border-cyan-400/30">
                                <Phone className="w-5 h-5" />
                            </div>
                            <span className="text-xl">8072565114</span>
                        </div>

                        <div className="flex items-center gap-4 text-violet-400 font-mono">
                            <div className="w-12 h-12 rounded-lg bg-violet-400/10 flex items-center justify-center border border-violet-400/30">
                                <Mail className="w-5 h-5" />
                            </div>
                            <span className="text-xl break-all">ravibharathikrish007k@gmail.com</span>
                        </div>

                        <div className="flex items-center gap-4 text-magenta-400 font-mono">
                            <div className="w-12 h-12 rounded-lg bg-magenta-400/10 flex items-center justify-center border border-magenta-400/30">
                                <MapPin className="w-5 h-5" />
                            </div>
                            <span className="text-xl">Salem, India</span>
                        </div>
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    className="glass-morphism p-8 rounded-3xl relative overflow-hidden group"
                >
                    <div className="absolute top-0 right-0 w-32 h-32 bg-magenta-500/10 blur-3xl pointer-events-none" />

                    <form className="space-y-6 relative z-10">
                        <div className="space-y-2">
                            <label className="text-xs font-mono text-cyan-400 uppercase">IDENTIFIER</label>
                            <input
                                type="text"
                                placeholder="Name"
                                className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-cyan-500 transition-colors"
                                id="contact-name"
                            />
                        </div>

                        <div className="space-y-2">
                            <label className="text-xs font-mono text-cyan-400 uppercase">ENCRYPTED_EMAIL</label>
                            <input
                                type="email"
                                placeholder="Email"
                                className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-cyan-500 transition-colors"
                                id="contact-email"
                            />
                        </div>

                        <div className="space-y-2">
                            <label className="text-xs font-mono text-cyan-400 uppercase">PACKET_DATA</label>
                            <textarea
                                rows={4}
                                placeholder="Your message..."
                                className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-cyan-500 transition-colors"
                                id="contact-message"
                            />
                        </div>

                        <motion.button
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            className="w-full py-4 bg-gradient-to-r from-cyan-600 to-violet-600 rounded-xl font-bold flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(0,243,255,0.2)]"
                        >
                            INITIALIZE_SEND <Send className="w-4 h-4" />
                        </motion.button>
                    </form>
                </motion.div>
            </div>
        </section>
    );
}
