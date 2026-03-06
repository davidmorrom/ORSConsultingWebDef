"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

import { Settings, BarChart, ArrowRight, X, Briefcase, Zap, CheckCircle2 } from "lucide-react";

// Data source comes from the V2.0 Implementation Content Constants
import { CASOS_DE_EXITO } from "@/constants/content";

const CASOS_DATA = [
    {
        id: 1,
        title: CASOS_DE_EXITO[0].result,
        clienteSector: CASOS_DE_EXITO[0].client,
        tecnologia: CASOS_DE_EXITO[0].solution,
        categoria: CASOS_DE_EXITO[0].category,
        reto: CASOS_DE_EXITO[0].challenge,
        solucion: CASOS_DE_EXITO[0].solution,
        resultado: CASOS_DE_EXITO[0].result,
        icono: Settings
    },
    {
        id: 2,
        title: CASOS_DE_EXITO[1].result,
        clienteSector: CASOS_DE_EXITO[1].client,
        tecnologia: CASOS_DE_EXITO[1].solution,
        categoria: CASOS_DE_EXITO[1].category,
        reto: CASOS_DE_EXITO[1].challenge,
        solucion: CASOS_DE_EXITO[1].solution,
        resultado: CASOS_DE_EXITO[1].result,
        icono: Zap
    },
    {
        id: 3,
        title: CASOS_DE_EXITO[2].result,
        clienteSector: CASOS_DE_EXITO[2].client,
        tecnologia: CASOS_DE_EXITO[2].solution,
        categoria: CASOS_DE_EXITO[2].category,
        reto: CASOS_DE_EXITO[2].challenge,
        solucion: CASOS_DE_EXITO[2].solution,
        resultado: CASOS_DE_EXITO[2].result,
        icono: BarChart
    }
];

const CATEGORIES = ["Todos", "SGA", "EDI", "E-Commerce"];

export function CasosDeExitoGallery() {
    const [activeCategory, setActiveCategory] = useState("Todos");
    const [selectedCaso, setSelectedCaso] = useState<typeof CASOS_DATA[0] | null>(null);

    const filteredCasos = activeCategory === "Todos"
        ? CASOS_DATA
        : CASOS_DATA.filter(c => c.categoria === activeCategory);

    return (
        <div className="w-full relative min-h-screen py-10 md:py-20 bg-[#F8FAFC]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                {/* Header Section */}
                <div className="text-center mb-16 space-y-4">
                    <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight text-gray-900">
                        Casos de <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-blue-600 to-emerald-500">Éxito Reales</span>
                    </h2>
                    <p className="max-w-2xl mx-auto text-xl text-gray-600 font-medium">
                        Descubre cómo nuestras resoluciones tecnológicas transforman obstáculos empresariales en historias de crecimiento.
                    </p>
                </div>

                {/* Smart Filters */}
                <div className="flex flex-wrap justify-center gap-3 mb-12">
                    {CATEGORIES.map((cat) => (
                        <button
                            key={cat}
                            onClick={() => setActiveCategory(cat)}
                            className={`px-6 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 ease-out border ${activeCategory === cat
                                ? "bg-brand-blue-600 border-brand-blue-600 text-white shadow-md shadow-brand-blue-600/30"
                                : "bg-white border-gray-200 text-gray-600 hover:border-brand-blue-400 hover:text-brand-blue-600 shadow-sm"
                                }`}
                        >
                            {cat}
                        </button>
                    ))}
                </div>

                {/* Grid of Cards */}
                <motion.div
                    layout
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
                >
                    <AnimatePresence>
                        {filteredCasos.map((caso) => (
                            <motion.div
                                layout
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.9 }}
                                key={caso.id}
                                className="group relative cursor-pointer"
                                onClick={() => setSelectedCaso(caso)}
                            >
                                <div className="relative h-full flex flex-col p-8 rounded-[2rem] bg-white border border-gray-100 shadow-sm hover:shadow-xl hover:border-brand-blue-200 overflow-hidden transition-all duration-300">
                                    {/* Subtle hover gradient background */}
                                    <div className="absolute inset-0 bg-gradient-to-br from-brand-blue-50/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                                    {/* Top: Sector & Tech Badge */}
                                    <div className="relative z-10 flex justify-between items-start mb-8">
                                        <span className="text-sm font-bold tracking-wide text-brand-blue-600 uppercase">
                                            {caso.clienteSector}
                                        </span>
                                        <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-gray-100 text-gray-700 border border-gray-200">
                                            {caso.tecnologia}
                                        </span>
                                    </div>

                                    {/* Icon & Headline */}
                                    <div className="relative z-10 mt-auto">
                                        <div className="w-14 h-14 rounded-2xl bg-brand-blue-50 border border-brand-blue-100 flex items-center justify-center mb-6 text-brand-blue-600 group-hover:scale-110 group-hover:bg-brand-blue-600 group-hover:text-white transition-all duration-300 shadow-sm">
                                            <caso.icono strokeWidth={2} size={28} />
                                        </div>
                                        <h3 className="text-2xl font-bold leading-tight text-gray-900 group-hover:text-brand-blue-700 transition-colors">
                                            {caso.title}
                                        </h3>
                                    </div>

                                    {/* Call to detail visual clue */}
                                    <div className="relative z-10 mt-8 flex items-center text-sm font-bold text-brand-blue-600 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
                                        Ver método de solución <ArrowRight className="ml-1.5 w-4 h-4" />
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </motion.div>

                {/* Modal/Expand View for Problem-Solution */}
                <AnimatePresence>
                    {selectedCaso && (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-gray-900/60 backdrop-blur-sm"
                            onClick={() => setSelectedCaso(null)}
                        >
                            <motion.div
                                initial={{ y: 50, opacity: 0, scale: 0.95 }}
                                animate={{ y: 0, opacity: 1, scale: 1 }}
                                exit={{ y: 20, opacity: 0, scale: 0.95 }}
                                onClick={(e) => e.stopPropagation()}
                                className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-white border border-gray-200 rounded-[2rem] shadow-2xl p-8 md:p-12"
                            >
                                {/* Close Button */}
                                <button
                                    onClick={() => setSelectedCaso(null)}
                                    className="absolute top-6 right-6 p-2.5 rounded-full bg-gray-100 text-gray-500 hover:text-gray-900 hover:bg-gray-200 transition-colors"
                                >
                                    <X size={24} />
                                </button>

                                {/* Modal Header */}
                                <div className="mb-12 pr-12">
                                    <div className="flex flex-wrap items-center gap-3 mb-6">
                                        <span className="text-sm font-bold text-brand-blue-600 uppercase tracking-widest">{selectedCaso.clienteSector}</span>
                                        <span className="h-4 w-px bg-gray-300 hidden sm:block"></span>
                                        <span className="inline-flex items-center px-4 py-1.5 rounded-full text-xs font-bold bg-brand-blue-50 text-brand-blue-700 border border-brand-blue-100">
                                            {selectedCaso.tecnologia}
                                        </span>
                                    </div>
                                    <h3 className="text-3xl md:text-5xl font-extrabold text-gray-900 leading-tight">
                                        {selectedCaso.title}
                                    </h3>
                                </div>

                                {/* The Method: Challenge -> Solution -> Result */}
                                <div className="space-y-10 relative before:absolute before:inset-0 before:ml-6 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-1 before:bg-gradient-to-b before:from-transparent before:via-gray-200 before:to-transparent">

                                    {/* Item: Challenge */}
                                    <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group select-none">
                                        <div className="flex items-center justify-center w-12 h-12 rounded-full border-4 border-white bg-red-50 text-red-600 shrink-0 md:order-1 md:group-odd:-ml-6 md:group-even:-mr-6 shadow-[0_0_0_2px_rgba(220,38,38,0.2)] z-10">
                                            <Settings size={20} />
                                        </div>
                                        <div className="w-[calc(100%-4rem)] md:w-1/2 p-4 md:px-10">
                                            <h4 className="text-xl font-bold text-gray-900 mb-3 flex items-center gap-2"><span className="text-red-500">01.</span> El Reto Operativo</h4>
                                            <p className="text-gray-600 text-lg leading-relaxed">{selectedCaso.reto}</p>
                                        </div>
                                    </div>

                                    {/* Item: Solution */}
                                    <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group select-none">
                                        <div className="flex items-center justify-center w-12 h-12 rounded-full border-4 border-white bg-brand-blue-50 text-brand-blue-600 shrink-0 md:order-1 md:group-odd:-ml-6 md:group-even:-mr-6 shadow-[0_0_0_2px_rgba(37,99,235,0.2)] z-10">
                                            <Zap size={20} />
                                        </div>
                                        <div className="w-[calc(100%-4rem)] md:w-1/2 p-4 md:px-10">
                                            <h4 className="text-xl font-bold text-gray-900 mb-3 flex items-center gap-2"><span className="text-brand-blue-500">02.</span> Nuestra Solución</h4>
                                            <p className="text-gray-600 text-lg leading-relaxed">{selectedCaso.solucion}</p>
                                        </div>
                                    </div>

                                    {/* Item: Result */}
                                    <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group select-none">
                                        <div className="flex items-center justify-center w-12 h-12 rounded-full border-4 border-white bg-emerald-50 text-emerald-600 shrink-0 md:order-1 md:group-odd:-ml-6 md:group-even:-mr-6 shadow-[0_0_0_2px_rgba(16,185,129,0.2)] z-10">
                                            <CheckCircle2 size={20} />
                                        </div>
                                        <div className="w-[calc(100%-4rem)] md:w-1/2 p-4 md:px-10">
                                            <h4 className="text-xl font-bold text-gray-900 mb-3 flex items-center gap-2"><span className="text-emerald-500">03.</span> Resultados</h4>
                                            <p className="text-gray-900 text-lg leading-relaxed font-semibold">{selectedCaso.resultado}</p>
                                        </div>
                                    </div>

                                </div>

                            </motion.div>
                        </motion.div>
                    )}
                </AnimatePresence>

            </div>
        </div>
    );
}
