"use client";

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, CalendarDays } from 'lucide-react';

type CardProps = {
    carrera: string;
    university: string;
    description: string;
    icon: React.ReactNode
};

export default function FlipCardHorizontal({ icon, carrera, university, description }: CardProps) {
    const [isFlipped, setIsFlipped] = useState(false);

    return (
        <div
            // Ajustamos la altura móvil a 380px para dar espacio vertical cómodo
            className="group w-full h-[280px] xs:h-[180px] md:h-[400px] md:w-[500px] [perspective:1000px]"
            onMouseEnter={() => setIsFlipped(true)}
            onMouseLeave={() => setIsFlipped(false)}
        >
            <motion.div
                className="w-full h-full relative"
                initial={{ rotateX: 0 }}
                animate={{ rotateX: isFlipped ? 180 : 0 }}
                transition={{ duration: 0.4, type: "spring", stiffness: 260, damping: 60 }}
                style={{ transformStyle: "preserve-3d" }}
            >

                {/* --- CARA FRONTAL (FRONT) --- */}
                <div
                    // CAMBIO CLAVE 1: p-4 en móvil (antes era p-6).
                    // Esto regala espacio a los costados para que el texto se estire más.
                    className="absolute inset-0 w-full h-full bg-primary-light/30 rounded-2xl shadow-lg shadow-primary hover:shadow-md p-4 md:p-6 flex flex-col md:flex-row items-start justify-between"
                    style={{ backfaceVisibility: "hidden" }}
                >
                    <div className="flex flex-col md:flex-row items-start md:items-center gap-3 w-full h-full">

                        {/* Icono */}
                        <div className="xs:hidden bg-primary-light p-3 mt-1 md:mt-0 rounded-xl text-[var(--color-primary)] shrink-0">
                            {icon}
                        </div>

                        {/* Contenedor de Textos */}
                        <div className="w-full relative flex flex-col h-full md:block md:h-auto">

                            {/* CAMBIO CLAVE 2:
                                - text-base: Fuente un poco más chica en móvil para que entre más texto por línea.
                                - pr-8: Margen solo a la derecha para no chocar con la flecha, pero usando todo el ancho disponible.
                            */}
                            <h3 className="text-sm sm:text-lg md:text-xl font-bold text-[var(--color-primary)] leading-tight pt-3 md:pt-4 pr-8">
                                {carrera}
                            </h3>

                            <p className="text-primary text-xs md:text-sm pt-3 md:pt-2 font-medium leading-snug">
                                {university}
                            </p>

                            <div className="flex flex-row items-center pt-2 md:pt-4">
                                <CalendarDays className="w-4 h-4 text-[var(--color-primary)] shrink-0" />
                                <p className="text-xs font-normal pl-1 text-[var(--color-primary)]">
                                    2023 - 2026
                                </p>
                            </div>

                            {/* Descripción: Se expande verticalmente en móvil */}
                            <p className="text-sm md:text-sm pt-3 text-primary-dark line-clamp-4 md:line-clamp-2">
                                {description}
                            </p>
                        </div>
                    </div>

                    {/* Flecha: Posicionada absoluta arriba a la derecha */}
                    <ArrowUpRight className="absolute top-4 right-4 md:static text-primary-light w-5 h-5 group-hover:text-[var(--color-primary)] transition-colors shrink-0" />
                </div>

                {/* --- CARA TRASERA (BACK) --- */}
                <div
                    className="absolute inset-0 w-full h-full bg-[var(--color-primary)] text-white rounded-2xl shadow-xl p-6 flex flex-col justify-center items-center text-center"
                    style={{
                        backfaceVisibility: "hidden",
                        transform: "rotateX(180deg)"
                    }}
                >
                    <div className="flex flex-col gap-3">
                        <h3 className="text-sm font-bold uppercase tracking-wider text-violet-200">
                            Stack Tecnológico
                        </h3>
                        <div className="flex flex-wrap justify-center gap-2">
                            {["React", "Node.js", "Java", "Scrum", "Git"].map((skill) => (
                                <span key={skill} className="bg-white/10 border border-white/20 px-3 py-1 rounded-full text-xs font-medium">
                                    {skill}
                                </span>
                            ))}
                        </div>
                    </div>
                </div>

            </motion.div>
        </div>
    );
}