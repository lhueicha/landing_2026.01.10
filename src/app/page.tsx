"use client";

import { motion } from "framer-motion";
import {
    HardHat,
    Map,
    Building2,
    Calculator,
    GraduationCap,
    Award,
    Mail,
    Linkedin,
    FileText,
    ChevronDown
} from "lucide-react";

export default function Home() {
    return (
        <main className="min-h-screen relative overflow-hidden selection:bg-engineering-yellow selection:text-black">
            {/* Decorative Blur and Grid Elements */}
            <div className="absolute top-0 left-0 w-full h-full pointer-events-none overflow-hidden -z-10">
                <div className="absolute top-[10%] left-[5%] w-[40rem] h-[40rem] bg-engineering-blue/20 rounded-full blur-[120px]" />
                <div className="absolute bottom-[10%] right-[5%] w-[30rem] h-[30rem] bg-blue-900/10 rounded-full blur-[100px]" />
            </div>

            {/* Navigation */}
            <nav className="fixed top-0 w-full z-50 px-6 py-8 flex justify-between items-center backdrop-blur-sm bg-black/20 border-b border-white/5">
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="text-xl font-heading font-extrabold tracking-tighter"
                >
                    LUIS<span className="text-engineering-blue">HUEICHA</span>
                </motion.div>
                <div className="hidden md:flex gap-8 text-sm font-medium tracking-wide text-zinc-400">
                    <a href="#about" className="hover:text-white transition-colors">EXPERTISE</a>
                    <a href="#projects" className="hover:text-white transition-colors">PROJECTS</a>
                    <a href="#education" className="hover:text-white transition-colors">EDUCATION</a>
                    <a href="#contact" className="hover:text-white transition-colors">CONTACT</a>
                </div>
            </nav>

            {/* Hero Section */}
            <section className="relative h-screen flex flex-col justify-center items-center px-6 text-center">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="max-w-5xl"
                >
                    <span className="inline-block px-4 py-1.5 mb-6 text-xs font-bold tracking-[0.2em] bg-engineering-blue/20 text-engineering-blue border border-engineering-blue/30 rounded-full">
                        EST. 2009 | CIVIL ENGINEER
                    </span>
                    <h1 className="text-6xl md:text-8xl font-heading font-black tracking-tighter mb-8 leading-[0.9]">
                        LUIS ALEJANDRO <br />
                        <span className="text-stroke">HUEICHA RAIMAPO</span>
                    </h1>
                    <p className="text-xl md:text-2xl text-zinc-400 max-w-2xl mx-auto font-light leading-relaxed">
                        M.Sc. in Soil Mechanics & Geotechnics. Pioneering structural precision and geotechnical resilience in Southern Chile.
                    </p>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1, duration: 2 }}
                    className="absolute bottom-10 animate-bounce cursor-pointer"
                    onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
                >
                    <ChevronDown className="w-8 h-8 text-zinc-600" />
                </motion.div>
            </section>

            {/* Expertise & Stats */}
            <section id="about" className="py-32 px-6 max-w-7xl mx-auto">
                <div className="grid md:grid-cols-2 gap-16 items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                    >
                        <h2 className="text-4xl font-heading font-black mb-8">CORE EXPERTISE</h2>
                        <div className="space-y-6">
                            <div className="flex gap-4">
                                <div className="p-3 glass-card bg-engineering-blue/10 h-fit">
                                    <Map className="w-6 h-6 text-engineering-blue" />
                                </div>
                                <div>
                                    <h3 className="text-lg font-bold mb-1">Geotechnical Engineering</h3>
                                    <p className="text-zinc-400 text-sm">Advanced soil mechanics, foundation design, and site characterization for complex terrains.</p>
                                </div>
                            </div>
                            <div className="flex gap-4">
                                <div className="p-3 glass-card bg-engineering-blue/10 h-fit">
                                    <Building2 className="w-6 h-6 text-engineering-blue" />
                                </div>
                                <div>
                                    <h3 className="text-lg font-bold mb-1">Structural Design</h3>
                                    <p className="text-zinc-400 text-sm">Large-scale commercial and public infrastructure calculations including arenas and transit hubs.</p>
                                </div>
                            </div>
                            <div className="flex gap-4">
                                <div className="p-3 glass-card bg-engineering-blue/10 h-fit">
                                    <HardHat className="w-6 h-6 text-engineering-blue" />
                                </div>
                                <div>
                                    <h3 className="text-lg font-bold mb-1">Project Supervision</h3>
                                    <p className="text-zinc-400 text-sm">Technical auditing and environmental management oversight for government infrastructure.</p>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    <div className="grid grid-cols-2 gap-4">
                        <div className="glass-card p-10 flex flex-col justify-center items-center text-center">
                            <span className="text-5xl font-heading font-black text-engineering-blue mb-2">15+</span>
                            <span className="text-xs font-bold tracking-widest text-zinc-500">YEARS EXP.</span>
                        </div>
                        <div className="glass-card p-10 flex flex-col justify-center items-center text-center bg-white/5 border-engineering-blue/20">
                            <span className="text-5xl font-heading font-black text-white mb-2">100+</span>
                            <span className="text-xs font-bold tracking-widest text-zinc-500">PROJECTS</span>
                        </div>
                    </div>
                </div>
            </section>

            {/* Highlight Projects */}
            <section id="projects" className="py-32 px-6 bg-zinc-950/50">
                <div className="max-w-7xl mx-auto">
                    <div className="flex justify-between items-end mb-16">
                        <div>
                            <h2 className="text-4xl font-heading font-black">MAJOR INFRASTRUCTURE</h2>
                            <p className="text-zinc-500 mt-2 tracking-wide">A selection of engineering milestones across the Aysén region.</p>
                        </div>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8">
                        {[
                            {
                                title: "Coyhaique Stadium",
                                role: "Structural Calculation",
                                desc: "Grandstand reinforcement and structural safety analysis.",
                                icon: <Building2 className="w-5 h-5" />
                            },
                            {
                                title: "El Arriero Market",
                                role: "Base Foundations",
                                desc: "Complete soil mechanics study for foundational stability.",
                                icon: <Calculator className="w-5 h-5" />
                            },
                            {
                                title: "GOP Aysén Projects",
                                role: "Civil Oversight",
                                desc: "Supervision of kindergartens, fire stations, and regional gyms.",
                                icon: <Map className="w-5 h-5" />
                            }
                        ].map((p, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1 }}
                                className="glass-card p-8 group hover:border-engineering-blue/40"
                            >
                                <div className="text-engineering-blue mb-4 group-hover:scale-110 transition-transform">
                                    {p.icon}
                                </div>
                                <h3 className="text-xl font-bold mb-2">{p.title}</h3>
                                <span className="text-[10px] font-black uppercase tracking-widest text-engineering-blue opacity-80">{p.role}</span>
                                <p className="text-zinc-400 text-sm mt-4 leading-relaxed">{p.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Education & Software Stack */}
            <section id="education" className="py-32 px-6 max-w-7xl mx-auto">
                <div className="grid md:grid-cols-3 gap-16">
                    <div className="md:col-span-2">
                        <h2 className="text-3xl font-heading font-black mb-12">ACADEMIC EXCELLENCE</h2>
                        <div className="space-y-12">
                            <div className="relative pl-8 border-l-2 border-engineering-blue/30">
                                <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-engineering-blue" />
                                <h3 className="text-xl font-bold">M.Sc. Soil Mechanics & Geotechnics</h3>
                                <p className="text-sm text-zinc-500 mt-2 uppercase tracking-tighter">Full Graduate Specialization</p>
                            </div>
                            <div className="relative pl-8 border-l-2 border-white/10">
                                <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-white/20" />
                                <h3 className="text-xl font-bold">Postgraduate Diploma in Project Evaluation</h3>
                                <p className="text-sm text-zinc-500 mt-2 uppercase tracking-tighter">University of Chile - Dept. Industrial Engineering</p>
                            </div>
                            <div className="relative pl-8 border-l-2 border-white/10">
                                <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-white/20" />
                                <h3 className="text-xl font-bold">Postgraduate Diploma in Environmental Management</h3>
                                <p className="text-sm text-zinc-500 mt-2 uppercase tracking-tighter">University of Concepción</p>
                            </div>
                        </div>
                    </div>

                    <div>
                        <h2 className="text-3xl font-heading font-black mb-12">TOOLSTACK</h2>
                        <div className="space-y-4">
                            {["SAP2000", "ETABS", "FLAC 3D", "Plaxis", "AutoCAD Civil 3D"].map((s, i) => (
                                <div key={i} className="flex justify-between items-center p-4 glass-card">
                                    <span className="text-sm font-bold">{s}</span>
                                    <div className="flex gap-1">
                                        {[1, 2, 3, 4, 5].map(dot => (
                                            <div key={dot} className={`w-1.5 h-1.5 rounded-full ${dot <= 4 ? 'bg-engineering-blue' : 'bg-white/10'}`} />
                                        ))}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Footer / Contact */}
            <footer id="contact" className="pt-32 pb-16 px-6 bg-black">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-24">
                        <h2 className="text-5xl md:text-7xl font-heading font-black mb-8 block">LET'S CONNECT</h2>
                        <p className="text-zinc-500 max-w-xl mx-auto mb-12">Available for structural consulting, geotechnical assessments, and infrastructure leadership.</p>
                        <div className="flex flex-wrap justify-center gap-6">
                            <a href="mailto:lhueicha@tallercivil.cl" className="flex items-center gap-3 px-8 py-4 glass-card bg-engineering-blue text-white font-bold hover:brightness-125 transition-all">
                                <Mail className="w-5 h-5" /> SEND MESSAGE
                            </a>
                            <a href="#" className="flex items-center gap-3 px-8 py-4 glass-card hover:bg-white hover:text-black transition-all">
                                <Linkedin className="w-5 h-5" /> LINKEDIN
                            </a>
                        </div>
                    </div>

                    <div className="flex flex-col md:flex-row justify-between items-center pt-16 border-t border-white/5 text-[10px] font-black tracking-[0.3em] text-zinc-600 uppercase">
                        <span>© 2026 LUIS ALEJANDRO HUEICHA RAIMAPO</span>
                        <div className="flex gap-8 mt-4 md:mt-0">
                            <span>SOUTH CHILE OFFICE</span>
                            <span className="text-white">TALLERCIVIL SPA</span>
                        </div>
                    </div>
                </div>
            </footer>
        </main>
    );
}
