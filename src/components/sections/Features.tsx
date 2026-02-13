import { motion } from "framer-motion";
import { Scale, HeartHandshake, Users, FileText } from "lucide-react";

const items = [
    {
        id: "01",
        title: "Divorcios Exprés",
        description: "Disolución matrimonial ágil y sin complicaciones innecesarias.",
        icon: Scale
    },
    {
        id: "02",
        title: "Pensiones Alimenticias",
        description: "Garantizamos el sustento justo para tus hijos.",
        icon: HeartHandshake
    },
    {
        id: "03",
        title: "Custodia y Patria Potestad",
        description: "Protegiendo el bienestar y futuro de los menores.",
        icon: Users
    },
    {
        id: "04",
        title: "Trámites Familiares",
        description: "Corrección de actas, reconocimientos y sucesiones.",
        icon: FileText
    }
];

export function Features() {
    return (
        <section id="features" className="py-32 bg-[#030303] text-white relative">
            <div className="container mx-auto px-4">
                <div className="flex flex-col md:flex-row justify-between items-end mb-20 border-b border-white/10 pb-8">
                    <motion.h2 
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="text-5xl md:text-7xl font-display text-white"
                    >
                        Áreas de <span className="text-[#C6A87C] italic">Práctica</span>
                    </motion.h2>
                    <p className="text-zinc-400 max-w-sm text-right mt-6 md:mt-0 font-light">
                        Especialistas en resolver casos complejos con empatía y agilidad.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-white/10 border border-white/10">
                    {items.map((item, index) => (
                        <motion.div
                            key={item.id}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="bg-[#030303] p-12 hover:bg-[#0a0a0a] transition-colors group"
                        >
                            <div className="flex justify-between items-start mb-8">
                                <span className="text-[#C6A87C] font-mono text-sm tracking-widest">{item.id}</span>
                                <item.icon className="w-8 h-8 text-zinc-700 group-hover:text-[#C6A87C] transition-colors" />
                            </div>
                            <h3 className="text-3xl font-display mb-4 group-hover:translate-x-2 transition-transform duration-300">{item.title}</h3>
                            <p className="text-zinc-500 leading-relaxed max-w-xs">
                                {item.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}