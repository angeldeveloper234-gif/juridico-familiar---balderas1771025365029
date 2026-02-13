import { motion } from "framer-motion";
import { Quote } from "lucide-react";

const testimonials = [
    {
        quote: "Hizo que una situación imposible pareciera un trámite. Acabó una demanda extremadamente difícil en solo 3 meses.",
        author: "Ricardo M.",
        role: "Cliente Verificado"
    },
    {
        quote: "Cuando llegué triste porque me demandaban por más de 100,000 pesos, el abogado Balderas me ayudó a resolverlo.",
        author: "Alberto Ruiz",
        role: "Caso de Pensión"
    },
    {
        quote: "Excelente trabajo, siempre me asesoró desde el inicio hasta obtener mi documentación. Resolvió todas mis dudas.",
        author: "Ahtziri Arzate",
        role: "Trámite Familiar"
    }
];

export function Testimonials() {
    return (
        <section id="testimonials" className="py-32 bg-[#050505] text-white overflow-hidden">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        className="relative aspect-[3/4] lg:aspect-square"
                    >
                        <img 
                            src="https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=400&auto=format&fit=crop"
                            alt="Legal Office"
                            className="w-full h-full object-cover grayscale contrast-125"
                        />
                        <div className="absolute inset-0 border border-[#C6A87C]/30 m-4" />
                    </motion.div>

                    <div className="space-y-16">
                        {testimonials.map((t, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, x: 50 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.2 }}
                                className="relative pl-8 border-l border-white/10"
                            >
                                <Quote className="absolute -top-2 -left-3 w-6 h-6 text-[#C6A87C] bg-[#050505]" />
                                <p className="text-xl md:text-2xl font-display italic text-zinc-300 mb-6 leading-relaxed">
                                    "{t.quote}"
                                </p>
                                <div>
                                    <div className="text-[#C6A87C] font-bold tracking-widest uppercase text-sm">{t.author}</div>
                                    <div className="text-zinc-600 text-xs mt-1">{t.role}</div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}