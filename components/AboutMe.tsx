"use client";

import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

export default function AboutMe() {
    useEffect(() => {
        AOS.init({
            duration: 1000,
            once: true,
            easing: "ease-out",
        });
    }, []);

    return (
        <section
            id="aboutMe"
            className="
                w-full
                bg-white

                /* --- COMPORTAMIENTO DE ALTURA Y ALINEACIÓN --- */
                h-auto             /* Móvil/Tablet: Altura automática según el texto */
                lg:min-h-screen    /* iPad Pro/Desktop: Ocupa toda la pantalla */

                flex flex-col
                items-center
                justify-start      /* Móvil: Alineado arriba (evita huecos) */
                lg:justify-center  /* Desktop: Centrado vertical perfecto */

                /* --- TUS ESPACIADOS --- */
                p-9                /* Padding lateral base */

                pt-28              /* Móvil base: Separación inicial */
                xs:py-28           /* XS: TU REGLA SAGRADA (Intacta) */
                md:pt-40           /* Tablet: Mucho aire arriba */

                /* --- EL FIX PARA IPAD PRO Y PC --- */
                /* Cuando pasamos a modo pantalla completa (lg),
                   eliminamos el padding superior gigante (pt-0)
                   para que el justify-center haga su trabajo matemático. */
                lg:pt-0
                lg:pb-0
            "
        >
            <div className="max-w-3xl mx-auto text-center md:text-left">

                {/* TÍTULO CON ANIMACIÓN */}
                <h2
                    data-aos="fade-up"
                    className="text-sm md:text-base uppercase tracking-widest text-primary font-bold mb-6 md:mb-8 border-b-2 border-primary/20 inline-block pb-1"
                >
                    Acerca de mí
                </h2>

                {/* CONTENIDO CON ANIMACIÓN ESCALONADA */}
                <div className="space-y-6 text-base md:text-lg text-gray-600 leading-relaxed md:leading-loose">
                    <p data-aos="fade-up" data-aos-delay="100">
                        Recientemente finalicé las cursadas de la{" "}
                        <span className="font-semibold text-primary-dark">
                            Tecnicatura Universitaria en Desarrollo de Aplicaciones Informáticas (TUDAI – UNICEN)
                        </span>{" "}
                        y soy abogada graduada por la Universidad Nacional de La Plata (UNLP).
                    </p>

                    <p data-aos="fade-up" data-aos-delay="200">
                        Me interesa especialmente el{" "}
                        <span className="font-semibold text-primary-dark">
                            desarrollo back end y la automatización de procesos
                        </span>
                        , y busco sumarme a proyectos donde pueda aplicar lo aprendido en programación y seguir creciendo en el
                        sector IT.
                    </p>

                    <p data-aos="fade-up" data-aos-delay="300">
                        Mi formación en Derecho me dio una base sólida de{" "}
                        <span className="font-semibold text-primary-dark">análisis crítico</span>, criterio para trabajar con marcos
                        y procesos complejos y una gran <span className="font-semibold text-primary-dark">atención al detalle</span>
                        , habilidades que hoy aplico al desarrollo y documentación de código, contribuyendo a soluciones claras,
                        mantenibles y eficientes.
                    </p>
                </div>
            </div>
        </section>
    );
}