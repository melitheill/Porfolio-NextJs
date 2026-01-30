// src/components/ContactForm.tsx
import { useState } from "react";
import { contactSchema } from "@/schemas/contactSchema";
import { z } from "zod";

type FormData = z.infer<typeof contactSchema>;

const ContactForm: React.FC = () => {
    const [formData, setFormData] = useState<FormData>({
        name: "",
        email: "",
        subject: "",
        message: "",
    });
    const [errors, setErrors] = useState<Record<string, string>>({});

    const handleChange = (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData({ ...formData, [event.target.name]: event.target.value });
    };

    const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        try {
            const parsedData = contactSchema.safeParse(formData);
            if (!parsedData.success) {
                const erroresDeZod = parsedData.error.flatten().fieldErrors;
                const erroresParaEstado: Record<string, string> = {};
                Object.keys(erroresDeZod).forEach((key) => {
                    const campo = key as keyof typeof erroresDeZod;
                    if (erroresDeZod[campo] && erroresDeZod[campo]!.length > 0) {
                        erroresParaEstado[campo] = erroresDeZod[campo]![0];
                    }
                });
                setErrors(erroresParaEstado);
                return;
            }
            console.log("Exito:", parsedData.data);
            // Aquí limpiarías el form
        } catch (error) {
            console.error(error);
        }
    };

    return (
        <section id="Contact" className="flex w-full justify-center bg-white

        /* 1. ALINEACIÓN: Usamos 'items-start' en lugar de 'center'.
           Esto pega todo al techo, eliminando el hueco gigante. */
        items-start

        /* 2. ALTURA: Usamos h-fit.
           Así la sección mide solo lo que mide el formulario.
           Evita espacios vacíos abajo también. */
        h-fit

        /* 3. SEPARACIÓN SUPERIOR (Padding Top):
           Ahora controlamos la distancia exacta desde el navbar. */
        pt-24          /* En móvil */
        md:pt-36       /* En Tablet/PC (ajusta este número si quieres más/menos aire) */
        /* 4. SEPARACIÓN INFERIOR: */
        pb-12          /* Móvil */
        md:pb-32       /* Tablet/PC */
        md:mb-20



        ">
            {/* CONTENEDOR PRINCIPAL */}
            <div className="max-w-6xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-start md:items-center px-8 md:px-2 lg:p-9">

                {/* COLUMNA IZQUIERDA (Texto)
                   CAMBIO: Agregado 'hidden md:flex'
                   - hidden: Oculto por defecto (móviles/xs)
                   - md:flex: Se muestra (como columna flex) en tablets y escritorio
                */}
                <div className="hidden md:flex flex-row lg:flex-col text-center justify-center lg:text-left font-bold select-none cursor-default">
                    <span className="text-6xl lg:text-8xl text-primary pb-2 md:pr-4 lg:pb-5">LET'S</span>
                    <span className="text-6xl lg:text-8xl text-primary-light pb-2 md:pr-4 lg:pb-5">WORK</span>
                    <span className="text-6xl lg:text-8xl text-primary ">TOGETHER</span>
                </div>

                {/* COLUMNA DERECHA (Formulario) */}
                {/* CAMBIO: Eliminado h-[400px] fijo para evitar cortes si hay errores de validación */}
                <div className="w-full h-auto">
                    <form onSubmit={handleSubmit} className="bg-primary/15 rounded-3xl pt-3 pb-4 px-8  shadow-primary-dark shadow-md">

                        <p className="text-center text-primary-light text-2xl font-bold mb-2">Contacto</p>

                        {/* Nombre */}
                        <div className="form-group flex flex-col gap-2 mb-2">
                            <label className="text-md font-bold text-heading text-primary" htmlFor="name">Nombre:</label>
                            <input
                                type="text"
                                id="name"
                                name="name"
                                placeholder="Tu nombre completo"
                                value={formData.name}
                                onChange={handleChange}
                                className={`w-full bg-white p-2 border rounded-lg outline-none transition-colors ${
                                    errors.name
                                        ? "border-primary-light bg-red-50"
                                        : "border-gray-300 focus:border-primary"
                                }`}
                            />
                            {errors.name && <span className="text-primary-light text-sm font-medium">{errors.name}</span>}
                        </div>

                        {/* Email */}
                        <div className="form-group flex flex-col gap-2 mb-2">
                            <label className="text-md text-primary font-bold text-heading" htmlFor="email">Email:</label>
                            <input
                                type="email"
                                id="email"
                                name="email"
                                placeholder="ejemplo@correo.com"
                                value={formData.email}
                                onChange={handleChange}
                                className={`w-full bg-white p-2 border rounded-lg outline-none transition-colors ${
                                    errors.email
                                        ? "border-primary-light bg-red-50"
                                        : "border-gray-300 focus:border-primary"
                                }`}
                            />
                            {errors.email && <span className="text-primary-light text-sm font-medium">{errors.email}</span>}
                        </div>

                        {/* Mensaje */}
                        <div className="form-group flex flex-col gap-2">
                            <label className="text-md font-bold text-primary text-heading" htmlFor="message">Mensaje:</label>
                            <textarea
                                id="message"
                                name="message"
                                rows={3}
                                placeholder="Cuéntame sobre tu proyecto..."
                                value={formData.message}
                                onChange={handleChange}
                                className={`w-full p-2 bg-white border rounded-lg outline-none resize-none transition-colors ${
                                    errors.message
                                        ? "border-primary-light bg-red-50"
                                        : "border-gray-300 focus:border-primary"
                                }`}
                            />
                            {errors.message && <span className="text-primary-light text-sm font-medium">{errors.message}</span>}
                        </div>

                        {/* BOTÓN CENTRADO
                           - Contenedor con 'flex justify-center'
                           - Botón con un ancho fijo mínimo (min-w-[200px]) o padding lateral (px-10) para estética
                        */}
                        <div className="flex justify-center mt-3">
                            <button
                                type="submit"
                                className="bg-primary-light/70 text-primary-dark px-10 py-2 text-[16px] font-bold rounded-full shadow-primary-dark shadow-md hover:bg-primary-light hover:text-white hover:scale-105 transition-all duration-300"
                            >
                                Enviar Mensaje
                            </button>
                        </div>

                    </form>
                </div>
            </div>
        </section>
    );
};

export default ContactForm;