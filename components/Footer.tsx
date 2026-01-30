import {CodeXml, Computer, Github, Linkedin, Mail, MapPin} from "lucide-react";
import Link from "next/link";

export default function Footer() {
    return (
        <section id="footer" className=" w-full py-12 md:py-8 bg-primary-light/30 text-primary-dark">

            {/* Contenedor Principal: Flex en móvil (columna), Grid o Flex row en PC */}
            <div className="container mx-auto px-8 md:px-16 flex flex-col md:flex-row justify-between gap-10">

                {/* COLUMNA 1: IDENTIDAD (NUEVO) */}
                <div className="max-w-sm">
                    <h2 className="text-2xl font-bold mb-2">Melina Theill</h2>
                    <div className="flex flex-row items-center gap-2 text-sm text-primary-dark">
                        <CodeXml className="w-4 h-4" />
                        <span>Desarrolladora Software</span>

                    </div>

                    {/* Info de Ubicación */}
                    <div className="flex items-center gap-2 text-sm mt-2 text-primary-dark">
                        <MapPin className="w-4 h-4" />
                        <span>Buenos Aires, Argentina</span>
                    </div>
                </div>

                {/* COLUMNA 2: LINKS (Ya lo tenías) */}
                <div className="flex flex-col">
                    <h3 className="text-xl font-bold mb-4 text-primary-dark">Navegación</h3>
                    <ul className="space-y-2 text-primary-dark text-sm">
                        <li className="hover:text-white cursor-pointer transition-colors" > <Link
                            href='/'
                            className="hover:underline"
                        > Home</Link></li>
                        <li className="hover:text-white cursor-pointer transition-colors">About Me</li>
                        <li className="hover:text-white cursor-pointer transition-colors">Proyectos</li>
                        <li className="hover:text-white cursor-pointer transition-colors">Contacto</li>
                    </ul>
                </div>

                {/* COLUMNA 3: REDES Y CTA (Mejorado) */}
                <div>
                    <h3 className="text-xl font-bold mb-4 text-white">Conectemos</h3>

                    {/* Tus iconos actuales */}
                    <div className="flex gap-4 mb-6">
                        <a href="#" className="p-2 bg-white rounded-full hover:scale-125 transition-all">
                            <Github className="w-5 h-5 text-primary-light" />
                        </a>
                        <a href="#" className="p-2 bg-white rounded-full hover:scale-125 transition-all">
                            <Linkedin className="w-5 h-5 text-primary-light" />
                        </a>
                        <a href="#" className="p-2 bg-white rounded-full hover:scale-125 transition-all">
                            <Mail className="w-5 h-5 text-primary-light" />
                        </a>
                    </div>

                </div>

            </div>


            <div className=" items-baseline border-t border-white/10 mt-18 pt-4 text-center text-xs text-gray-500">
                <p>Diseñado y construido con Next.js, Tailwind CSS y Framer Motion</p>
            </div>
        </section>
    )
}