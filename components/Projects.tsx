"use client";
import ProjectCard from "@/components/iu-components/ProjectCard";

export default function Projects(){
    return (
        <section id="projects" className="h-auto md:h-fit lg:min-h-screen text-center items-start pt-28 md:pt-36 ">
            <h1 className="justify-start text-4xl md:text-7xl font-bold text-primary pb-10">Proyectos</h1>
            <div className="lg:max-w-6xl mx-auto w-full items-center md:px-6">

                <div className="
                        flex justify-start
                        /* Scroll y Snap */
                        overflow-x-auto snap-x snap-mandatory
                        /* Espaciado */
                        gap-6 px-4 pb-8

                        /* Configuración Desktop (Grid) */
                        md:grid md:grid-cols-3  md:overflow-visible md:justify-center">
                    <ProjectCard/>
                    <ProjectCard/>
                    <ProjectCard/>
                </div>


            </div>

        </section>
    )
}