"use client";

import { motion } from "framer-motion";
import { Truck, ShoppingBag, Factory, Briefcase } from "lucide-react";
import { SECTORES } from "@/constants/content";

const IC0NS = [Truck, ShoppingBag, Factory, Briefcase];

export function Sectores() {
    return (
        <section className="py-24 relative overflow-hidden bg-white w-full border-t border-gray-100" id="sectores">
            <div className="absolute top-1/2 right-0 -translate-y-1/2 translate-x-1/2 h-96 w-96 rounded-full bg-emerald-100/30 blur-3xl -z-10" />

            <div className="container mx-auto px-4 md:px-6 relative z-10 max-w-6xl">
                <div className="text-center mb-16">
                    <div className="inline-block rounded-full bg-emerald-50 px-3 py-1 text-sm font-semibold text-emerald-600 mb-6 border border-emerald-100">
                        Sectores de Especialización
                    </div>
                    <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-gray-900 mb-6 font-heading">
                        Adaptamos la tecnología a tu realidad
                    </h2>
                    <p className="text-gray-600 font-medium text-xl max-w-3xl mx-auto leading-relaxed">
                        Entendemos la casuística de cada industria para aportar un valor diferencial.
                    </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {SECTORES.map((sector, index) => {
                        const Icon = IC0NS[index];
                        return (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, margin: "-100px" }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                className="group relative overflow-hidden rounded-2xl border border-gray-200 p-8 hover:border-emerald-200 hover:shadow-lg bg-white flex flex-col transition-all"
                            >
                                <div className="absolute inset-0 bg-gradient-to-br from-emerald-50/50 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                                <div className="relative z-10 flex flex-col h-full">
                                    <div className="mb-6 inline-flex rounded-xl bg-gray-50 p-4 ring-1 ring-inset ring-gray-100 shadow-sm self-start group-hover:scale-110 group-hover:bg-emerald-50 group-hover:text-emerald-600 group-hover:ring-emerald-100 transition-all duration-300 text-gray-500">
                                        <Icon className="h-8 w-8" />
                                    </div>
                                    <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-emerald-700 transition-colors">
                                        {sector.name}
                                    </h3>
                                    <p className="text-gray-600 leading-relaxed text-base flex-1">
                                        {sector.description}
                                    </p>
                                </div>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
