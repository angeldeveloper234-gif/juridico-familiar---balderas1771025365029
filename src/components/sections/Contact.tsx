import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { MapPin, Phone, Mail } from "lucide-react";

const schema = z.object({
    name: z.string().min(2, "El nombre es requerido"),
    email: z.string().email("Email inválido"),
    message: z.string().min(10, "Detalla brevemente tu caso"),
});

type FormData = z.infer<typeof schema>;

export function Contact() {
    const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<FormData>({
        resolver: zodResolver(schema)
    });

    const onSubmit = async (data: FormData) => {
        await new Promise(resolve => setTimeout(resolve, 1000));
        alert("Mensaje enviado. Nos pondremos en contacto pronto.");
    };

    return (
        <section id="contact" className="py-0 bg-[#030303] text-white">
            <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[800px]">
                {/* Map Side */}
                <div className="relative h-[400px] lg:h-auto overflow-hidden">
                    <iframe 
                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3721.432616467645!2d-101.68565692496356!3d21.13521098053995!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8428876767676767%3A0x123456789abcdef!2sBlvr.%20Mariano%20Escobedo%20Pte.%201804%2C%20Le%C3%B3n%20Moderno%2C%2037480%20Le%C3%B3n%20de%20los%20Aldama%2C%20Gto.!5e0!3m2!1ses!2smx!4v1700000000000!5m2!1ses!2smx" 
                        width="100%" 
                        height="100%" 
                        style={{ border: 0 }} 
                        allowFullScreen 
                        loading="lazy" 
                        className="grayscale invert contrast-125 brightness-75"
                    />
                    <div className="absolute inset-0 bg-[#030303]/20 pointer-events-none" />
                </div>

                {/* Form Side */}
                <div className="p-12 lg:p-24 flex flex-col justify-center">
                    <div className="mb-12">
                        <h2 className="text-4xl font-display mb-2">Contacto Directo</h2>
                        <div className="w-20 h-1 bg-[#C6A87C]" />
                    </div>

                    <div className="space-y-6 mb-12 text-zinc-400">
                        <div className="flex items-start gap-4">
                            <MapPin className="w-5 h-5 text-[#C6A87C] mt-1 shrink-0" />
                            <p>Blvr. Mariano Escobedo Pte. 1804, León Moderno, 37480 León de los Aldama, Gto.</p>
                        </div>
                        <div className="flex items-center gap-4">
                            <Phone className="w-5 h-5 text-[#C6A87C] shrink-0" />
                            <p>+52 477 202 7014</p>
                        </div>
                        <div className="flex items-center gap-4">
                            <Mail className="w-5 h-5 text-[#C6A87C] shrink-0" />
                            <p>contacto@juridicobalderas.com</p>
                        </div>
                    </div>

                    <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
                        <div className="space-y-1">
                            <input
                                {...register("name")}
                                className="w-full bg-transparent border-b border-zinc-800 py-3 text-lg focus:outline-none focus:border-[#C6A87C] transition-colors placeholder:text-zinc-700"
                                placeholder="NOMBRE COMPLETO"
                            />
                            {errors.name && <span className="text-xs text-red-500">{errors.name.message}</span>}
                        </div>

                        <div className="space-y-1">
                            <input
                                {...register("email")}
                                className="w-full bg-transparent border-b border-zinc-800 py-3 text-lg focus:outline-none focus:border-[#C6A87C] transition-colors placeholder:text-zinc-700"
                                placeholder="CORREO ELECTRÓNICO"
                            />
                            {errors.email && <span className="text-xs text-red-500">{errors.email.message}</span>}
                        </div>

                        <div className="space-y-1">
                            <textarea
                                {...register("message")}
                                rows={3}
                                className="w-full bg-transparent border-b border-zinc-800 py-3 text-lg focus:outline-none focus:border-[#C6A87C] transition-colors resize-none placeholder:text-zinc-700"
                                placeholder="BREVE DESCRIPCIÓN DEL CASO"
                            />
                            {errors.message && <span className="text-xs text-red-500">{errors.message.message}</span>}
                        </div>

                        <Button
                            type="submit"
                            className="w-full bg-white text-black hover:bg-zinc-200 rounded-none h-14 font-bold tracking-widest"
                            disabled={isSubmitting}
                        >
                            {isSubmitting ? "ENVIANDO..." : "ENVIAR MENSAJE"}
                        </Button>
                    </form>
                </div>
            </div>
        </section>
    );
}