 "use client";

import React from "react";
import { Code2, Scale } from "lucide-react";
import FlipCardHorizontal from "@/components/iu-components/FlipCardHorizontal";

export default function University() {
    return (
        <section
            id="University"
            className="h-fit flex flex-col lg:items-center lg:justify-center overflow-hidden py-64 xs:py-28
             md:py-24 px-4"
        >
            <div className="w-full max-w-7xl mx-auto">
                <div className="flex flex-col justify-center w-full">

                    <div className="w-full" data-aos="fade-down">
                        <h1 className="text-center mb-10 text-4xl md:text-5xl lg:text-5xl font-bold text-[var(--color-primary-light)] leading-tight tracking-tight">
                            Formación Académica
                        </h1>

                        {/* --- CORRECCIÓN --- */}
                        {/* 1. justify-center: Esto es lo que centra las tarjetas horizontalmente.
                            2. w-full: Asegura que el contenedor ocupe todo el ancho para poder centrar.
                            3. flex-wrap: Por seguridad, si la pantalla es muy chica, permite que bajen.
                        */}
                        <div className="flex flex-col md:flex-row gap-8 items-center justify-center w-full">

                            <FlipCardHorizontal
                                carrera={"Tecnicatura Universitaria en Desarrollo de Aplicaciones Informáticas (TUDAI)"}
                                university={"UNICEN-Facultad de Ciencias Exactas"}
                                description={"Carrera de tres años donde adquirí las bases del desarrollo de software"}
                                icon={<Code2 className="text-white w-6 h-6" />}
                            />

                            <FlipCardHorizontal
                                carrera={"Abogacía"}
                                university={"UNLP - Facultad de ciencias sociales y jurídicas"}
                                description={"Carrera de grado de 5 años. Formación en lógica y argumentación jurídica."}
                                icon={<Scale className="text-white w-6 h-6"/>}
                            />

                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
}