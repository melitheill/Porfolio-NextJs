"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';
// Importamos Variants para que TypeScript no se queje
import { AnimatePresence, motion, Variants } from "framer-motion";
import { Download, Menu, X } from "lucide-react";

const navLinks = [
    { name: 'Home', href: '/' },
    { name: "About Me", href: "#aboutMe" },
    { name: "Background", href: "#University" },
    { name: "Projects", href: "#projects" },
    { name: "Contact", href: "#Contact" },
];

// --- 1. VARIANTES DE ANIMACIÓN ---
const menuVariants: Variants = {
    closed: {
        opacity: 0,
        x: "100%",
        transition: {
            duration: 0.4,
            ease: [0.33, 1, 0.68, 1],
            when: "afterChildren"
        }
    },
    open: {
        opacity: 1,
        x: 0,
        transition: {
            duration: 0.4,
            ease: [0.33, 1, 0.68, 1],
            when: "beforeChildren",
            staggerChildren: 0.1
        }
    }
};

const linkVariants = {
    closed: { opacity: 0, y: 20 },
    open: { opacity: 1, y: 0 }
};

export default function Navbar() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    // Mantenemos tu lógica de scroll si la quieres usar en el futuro,
    // aunque ahora el diseño se basa en el estado isMenuOpen.
    const [scrolled, setScrolled] = useState(false);
    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen);
    };

    return (
        <>
            <motion.header
                initial={{ y: -100 }}
                animate={{ y: 0 }}
                transition={{ duration: 0.5 }}
                className="fixed top-0 w-full z-50 flex justify-center pt-6 px-4"
            >
                <nav
                    // --- 2. ESTRUCTURA GLASS (DEL CÓDIGO QUE ME PASASTE) ---
                    className={`
                        relative
                        flex items-center justify-between
                        px-6 h-[65px]
                        w-full md:w-[680px] lg:w-[700px]
                        rounded-full
                        transition-all duration-300 
                        shadow-lg shadow-primary-dark/20
                        backdrop-blur-xl
                        
                        ${isMenuOpen
                        ? "bg-primary-light  z-50" // Usé fondo sólido al abrir para mejor lectura del menú
                        : "bg-primary-light backdrop-blur-xl "
                    }
                    `}
                >
                    {/* --- 3. LOGO ORIGINAL RESTAURADO --- */}
                    {/* Sin spans de colores, solo texto blanco y limpio */}
                    <div className="text-white font-bold text-lg tracking-tight">
                        <Link href="/">Melina<span className="text-primary">.dev</span></Link>
                    </div>

                    {/* --- 4. LINKS CON TU HOVER ORIGINAL --- */}
                    <div className="hidden md:flex items-center gap-6">
                        {navLinks.map((link) => (

                            <Link
                                key={link.name}
                                href={link.href}
                                className="text-sm font-medium text-white hover:text-white transition-colors relative group"
                            >
                                {link.name}
                                {/* Pequeña línea animada al hacer hover */}
                                <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-violet-400 transition-all group-hover:w-full"></span>
                            </Link>

                        ))}

                    </div>

                    {/* --- ACCIONES --- */}
                    <div className="flex items-center gap-3">

                        {/* Botón CV */}
                        <a
                            href="/cv.pdf"
                            className="hidden md:flex bg-white text-[#331c52] px-5 py-2 rounded-full text-xs font-bold hover:bg-violet-200 transition-colors"
                        >
                            CV
                        </a>

                        {/* Botón Hamburguesa */}
                        <button
                            onClick={toggleMenu}
                            className="md:hidden text-white p-1 focus:outline-none z-50"
                            aria-label="Toggle Menu"
                        >
                            <AnimatePresence mode="wait">
                                {isMenuOpen ? (
                                    <motion.div
                                        key="close"
                                        initial={{ rotate: -90, opacity: 0 }}
                                        animate={{ rotate: 0, opacity: 1 }}
                                        exit={{ rotate: 90, opacity: 0 }}
                                        transition={{ duration: 0.2 }}
                                    >
                                        <X size={24} />
                                    </motion.div>
                                ) : (
                                    <motion.div
                                        key="menu"
                                        initial={{ rotate: 90, opacity: 0 }}
                                        animate={{ rotate: 0, opacity: 1 }}
                                        exit={{ rotate: -90, opacity: 0 }}
                                        transition={{ duration: 0.2 }}
                                    >
                                        <Menu size={24} />
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </button>
                    </div>
                </nav>
            </motion.header>

            {/* --- OVERLAY MOVIL --- */}
            <AnimatePresence>
                {isMenuOpen && (
                    <motion.div
                        key="mobile-menu"
                        initial="closed"
                        animate="open"
                        exit="closed"
                        variants={menuVariants}
                        className="fixed inset-0 z-40 bg-[#331c52] md:hidden flex flex-col justify-center items-center"
                    >
                        {/* Decoración de fondo */}
                        <div className="absolute top-0 right-0 w-64 h-64 bg-violet-500/20 rounded-full blur-3xl pointer-events-none -translate-y-1/2 translate-x-1/2"></div>
                        <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl pointer-events-none translate-y-1/2 -translate-x-1/2"></div>

                        <motion.ul className="flex flex-col items-center gap-8 relative z-10">
                            {navLinks.map((link) => (
                                <motion.li key={link.name} variants={linkVariants}>
                                    <Link
                                        href={link.href}
                                        onClick={toggleMenu}
                                        className="text-3xl font-bold text-white hover:text-violet-300 transition-colors"
                                    >
                                        {link.name}
                                    </Link>
                                </motion.li>
                            ))}

                            <motion.li variants={linkVariants} className="pt-8">
                                <a
                                    href="/cv.pdf"
                                    onClick={toggleMenu}
                                    className="flex items-center gap-3 px-8 py-3 rounded-full bg-white text-[#331c52] font-bold text-lg shadow-lg shadow-violet-500/20 active:scale-95 transition-transform"
                                >
                                    Descargar CV <Download size={20} />
                                </a>
                            </motion.li>
                        </motion.ul>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}