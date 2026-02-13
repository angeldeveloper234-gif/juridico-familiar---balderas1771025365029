import { motion } from "framer-motion";
import { ArrowRight, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { TextReveal } from "@/components/ui/TextReveal";

export function Hero() {
    return (
        <section className="relative min-h-screen flex flex-col justify-center overflow-hidden bg-[#030303] text-white">
            {/* Background Image */}
            <div 
                className="absolute inset-0 z-0 opacity-40"
                style={{ 
                    backgroundImage: "url('https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2000&auto=format&fit=crop')",
                    backgroundSize: "cover",
                    backgroundPosition: "center"
                }}
            />
            
            {/* Gradient Overlay */}
            <div className="absolute inset-0 z-0 bg-gradient-to-t from-[#030303] via-[#030303]/80 to-transparent" />

            <div className="container px-4 md:px-6 relative z-10 grid grid-cols-1 md:grid-cols-12 gap-12 items-center">
                <div className="md:col-span-8">
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 1 }}
                        className="mb-8"
                        dangerouslySetInnerHTML={{ 
                            __html: "<h1><span class='block text-white/40 italic text-4xl mb-4 font-display'>Justicia para tu</span> <span class='block text-white text-7xl md:text-9xl font-display font-bold tracking-tighter'>FAMILIA</span> <span class='block text-[#C6A87C] ml-20 text-6xl md:text-8xl font-display italic'>BALDERAS</span></h1>" 
                        }}
                    />

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.5 }}
                        className="flex flex-col sm:flex-row gap-6"
                    >
                        <Button 
                            size="lg" 
                            className="bg-[#C6A87C] hover:bg-[#b09265] text-black rounded-none px-8 py-6 text-lg tracking-widest font-bold"
                            onClick={() => window.location.href = "#contact"}
                        >
                            CONSULTA INICIAL
                            <ArrowRight className="ml-2 w-5 h-5" />
                        </Button>
                    </motion.div>
                </div>

                {/* Floating Card */}
                <motion.div 
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.8 }}
                    className="md:col-span-4 flex justify-end"
                >
                    <div className="bg-[#1a1a1a]/90 backdrop-blur-xl p-6 border-l-4 border-[#C6A87C] max-w-xs">
                        <div className="flex gap-1 text-[#C6A87C] mb-2">
                            <Star className="fill-current w-4 h-4" />
                            <Star className="fill-current w-4 h-4" />
                            <Star className="fill-current w-4 h-4" />
                            <Star className="fill-current w-4 h-4" />
                            <Star className="fill-current w-4 h-4" />
                        </div>
                        <TextReveal className="text-white font-medium text-lg leading-tight">
                            Est. 5.0 Estrellas | Casos Exitosos
                        </TextReveal>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}