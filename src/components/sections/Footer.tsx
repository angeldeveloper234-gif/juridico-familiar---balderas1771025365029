export function Footer() {
    return (
        <footer className="bg-[#030303] text-white py-24 border-t border-white/5">
            <div className="container mx-auto px-4 text-center">
                <h2 className="text-[12vw] leading-none font-display font-bold text-[#1a1a1a] select-none">
                    BALDERAS
                </h2>
                <div className="mt-12 flex flex-col md:flex-row justify-between items-center text-xs text-zinc-600 uppercase tracking-widest">
                    <p>© 2024 Jurídico Familiar Balderas. Todos los derechos reservados.</p>
                    <div className="flex gap-8 mt-4 md:mt-0">
                        <a href="#" className="hover:text-[#C6A87C] transition-colors">Aviso de Privacidad</a>
                        <a href="#" className="hover:text-[#C6A87C] transition-colors">Términos Legales</a>
                    </div>
                </div>
            </div>
        </footer>
    );
}