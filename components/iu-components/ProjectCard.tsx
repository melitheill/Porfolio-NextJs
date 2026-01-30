"use client";
import { motion } from 'framer-motion';
// Asegúrate de importar Image si vas a usar una imagen real
// import Image from 'next/image';
// Importa un icono si tienes (ej. de react-icons) o usa texto por ahora

export default function ProjectCard() {
    return (

        <motion.div
            className=" /* --- COMPORTAMIENTO MÓVIL --- */
                        group
                        shrink-0           /* Vital: evita que se aplasten */
                        snap-center        /* Efecto imán */
                        w-[70vw]           /* <--- ESTO ES LO QUE TE FALTA */
                                           /* 85vw significa: Ocupa el 85% del ancho de la pantalla.
                                              Ese 15% restante deja ver la tarjeta siguiente. */

                        /* --- COMPORTAMIENTO DESKTOP (RESET) --- */
                        md:w-full          /* En PC, olvida los 85vw y llena tu columna de la grilla */

                        /* --- ESTILOS GENERALES --- */
                        h-full
                        flex flex-col bg-primary-light/60 rounded-3xl overflow-hidden shadow-lg
                        backdrop-blur-2xl
                        "
        >

            {/* 1. SECCIÓN IMAGEN + OVERLAY */}
            <div className="relative h-48 w-full bg-gray-200 shrink-0">
                {/* Aquí iría tu componente <Image /> real */}
                {/* <Image src="..." alt="..." fill className="object-cover" /> */}

                {/* --- EL OVERLAY (Capa Fantasma) --- */}
                {/* absolute: se pega encima de la imagen */}
                {/* inset-0: ocupa todo el espacio */}
                {/* opacity-0: invisible por defecto */}
                {/* group-hover:opacity-100: ¡MAGIA! Se ve al pasar el mouse (versión CSS simple) */}
                <div className="absolute inset-0 bg-primary-dark flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <a href="https://github.com/tu-usuario" target="_blank" className="text-primary-light font-bold border border-primary-light px-4 py-2 rounded-full hover:bg-primary-light hover:text-primary-dark transition-colors">
                        Ver en GitHub
                    </a>
                </div>
            </div>

            {/* 2. SECCIÓN CONTENIDO (Texto) */}
            <div className="flex-1 p-5 flex flex-col gap-2">
                <h3 className="text-xl font-bold  text-primary">Travelgram</h3>
                <p className="text-primary-dark text-sm">
                    Red social donde las personas muestran los registros de sus viajes.
                </p>
            </div>

            {/* 3. BOTÓN MÓVIL (Solo visible en pantallas chicas) */}
            {/* lg:hidden hace que desaparezca en pantallas grandes donde ya tienes el hover */}
            <div className="px-3 pb-5  lg:hidden">
                <button className="bg-primary-light text-white px-3 py-2  rounded-lg w-auto text-sm">
                    Ver Código
                </button>
            </div>

        </motion.div>
    )
}