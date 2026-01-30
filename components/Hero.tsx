"use client";

import {Github, Linkedin, Mail} from "lucide-react";

export default function Hero(){
    return (
        <section id="inicio"
                 className="h-auto lg:min-h-screen flex flex-col items-center justify-center xs:py-28 md:py-40 lg:py-20 p-9 md:p-12 overflow-hidden relative">
            <div className="w-full max-w-7xl">
                {/* Redes Sociales */}
                <div id="redesSociales" className="flex lg:mt-14">
                    <a
                        href="https://github.com/melitheill"
                        target="_blank"
                        rel="noopener noreferrer"
                        className=" w-11 h-11 rounded-full bg-[var(--color-primary)] text-white flex items-center justify-center transition-colors transition-transform duration-200 ease-out  hover:bg-[var(--color-primary-light)]
                                    hover:scale-110 focus-visible:scale-105 focus-visible:outline-none focus-visible:ring-2
                                    focus-visible:ring-[var(--color-primary-light)] focus-visible:ring-offset-2 "
                        aria-label="GitHub"
                    >
                        <Github />
                    </a>
                    <a
                        href="https://linkedin.com/in/melina-theill-cabral/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="  w-11 h-11 rounded-full bg-[var(--color-primary)] text-white flex items-center justify-center ml-3 transition-colors transition-transform duration-200 ease-out  hover:bg-[var(--color-primary-light)]
                                    hover:scale-110 focus-visible:scale-105 focus-visible:outline-none focus-visible:ring-2
                                    focus-visible:ring-[var(--color-primary-light)] focus-visible:ring-offset-2 "
                        aria-label="LinkedIn"
                    >
                        <Linkedin className="w-5 h-5"/>
                    </a>
                    <a
                        href="mailto:meli.theill@gmail.com"
                        aria-label="Email"
                        className="  w-11 h-11 rounded-full bg-[var(--color-primary)] text-white flex items-center justify-center ml-3 transition-colors transition-transform duration-200 ease-out  hover:bg-[var(--color-primary-light)]
                                    hover:scale-110 focus-visible:scale-105 focus-visible:outline-none focus-visible:ring-2
                                    focus-visible:ring-[var(--color-primary-light)] focus-visible:ring-offset-2 "
                    >
                        <Mail className="w-5 h-5" />
                    </a>

                </div>
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
                    {/* TEXTO: Columna de la izquierda (Ocupa 7/12 de la pantalla en LG) */}
                    <div className="lg:col-span-7 space-y-6 order-1 lg:order-1 mt-3">
                        <div className="space-y-2">
                            {/* Eliminamos el <br /> y usamos flex o inline-block para control total */}
                            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-[var(--color-primary-light)] leading-tight tracking-tight">
                                <span className="inline-block mr-3">Hola, soy</span>
                                <span className="text-[var(--color-primary)] relative inline-block">
                                     Melina
                                    {/* El subrayado decorativo */}
                                    <span className="absolute bottom-1 lg:bottom-2 left-0 w-full h-2 lg:h-3 bg-[var(--color-primary-light)]/20 -z-10"></span>
                          </span>
                            </h1>

                            <h2 className="text-2xl md:text-3xl font-medium text-[var(--color-primary)] opacity-90">
                                Soy Software Developer
                            </h2>
                        </div>

                        <p className="text-base md:text-lg lg:text-md text-[var(--color-dark)] leading-relaxed max-w-xl text-justify">
                            Desarrollo software con una <span className="font-bold border-b-2 border-[var(--color-primary-light)]">mirada analítica</span> y procesos detallados.
                            Mi objetivo es crear soluciones claras, mantenibles y eficientes,
                            especialmente en <span className="italic font-medium text-[var(--color-primary)]">backend y automatización.</span>
                        </p>

                        <div className="flex flex-wrap gap-4 pt-4">


                        </div>
                    </div>

                    {/* ANIMACIÓN: Columna de la derecha (Ocupa 5/12) */}
                    <div className="lg:col-span-5 flex justify-center items-center order-2 lg:order-2 ">
                        <div className="relative w-full aspect-square max-w-[300px] md:max-w-[350px]">
                            {/* Círculo decorativo de fondo con Blur */}
                            <div className="absolute inset-0 bg-[var(--color-primary-light)] rounded-full blur-[80px] opacity-20 animate-pulse"></div>

                            {/* Espacio para el DotLottie */}
                            <div className="relative z-10 w-full h-full flex items-center justify-center border-2 border-dashed border-[var(--color-primary-light)]/30 rounded-3xl">
                                {/* <DotLottieReact src="..." loop autoplay /> */}
                                <span className="text-[var(--color-primary-light)] italic text-sm">3D Animation Content</span>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </section>

    )
}