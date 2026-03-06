"use client";

import { motion } from "framer-motion";
import { Database, Network, Box, ShoppingCart, ArrowRight } from "lucide-react";
import Image from "next/image";
import { HOME_CONTENT } from "@/constants/content";

const services = [
    {
        id: "sage",
        title: HOME_CONTENT.bentoGrid[0].title,
        description: HOME_CONTENT.bentoGrid[0].description,
        icon: Database,
        className: "md:col-span-1 md:row-span-1 bg-gradient-to-br from-white to-gray-50 border-brand-blue-100 shadow-sm",
        iconColor: "text-brand-blue-600",
    },
    {
        id: "edi",
        title: HOME_CONTENT.bentoGrid[1].title,
        description: HOME_CONTENT.bentoGrid[1].description,
        icon: Network,
        className: "md:col-span-1 md:row-span-1 bg-white border-emerald-100 shadow-sm",
        iconColor: "text-emerald-500",
    },
    {
        id: "sga",
        title: HOME_CONTENT.bentoGrid[2].title,
        description: HOME_CONTENT.bentoGrid[2].description,
        icon: Box,
        className: "md:col-span-1 md:row-span-1 bg-white border-orange-100 shadow-sm",
        iconColor: "text-orange-500",
    },
    {
        id: "ecommerce",
        title: HOME_CONTENT.bentoGrid[3].title,
        description: HOME_CONTENT.bentoGrid[3].description,
        icon: ShoppingCart,
        className: "md:col-span-1 md:row-span-1 bg-gradient-to-r from-gray-50 to-white border-purple-100 shadow-sm",
        iconColor: "text-purple-500",
    },
];

export function ServicesShowcase() {
    return (
        <section className="py-24 relative z-10 w-full bg-white/50 backdrop-blur-3xl border-t border-gray-100" id="servicios">
            <div className="container mx-auto px-4 md:px-6">
                <div className="mb-16 md:text-center">
                    <h2 className="text-3xl font-bold tracking-tight sm:text-4xl text-gray-900 font-heading">
                        Nuestros Pilares de Servicio
                    </h2>
                    <p className="mt-4 text-gray-600 font-medium text-lg max-w-2xl mx-auto">
                        Transformamos la complejidad técnica en ventaja competitiva mediante soluciones escalables, integradas y completamente adaptadas a tu modelo de negocio.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-6xl mx-auto">
                    {services.map((service, index) => {
                        const Icon = service.icon;
                        return (
                            <motion.div
                                key={service.id}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, margin: "-100px" }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                whileHover={{ y: -5, transition: { duration: 0.2 } }}
                                className={`group relative overflow-hidden rounded-2xl border border-gray-200 p-8 lg:p-10 transition-all hover:border-brand-blue-200 hover:shadow-lg bg-white flex flex-col ${service.className}`}
                            >
                                {/* Decoration gradient effect on hover */}
                                <div className="absolute inset-0 bg-gradient-to-br from-brand-blue-50/50 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:from-brand-blue-100/30 group-hover:opacity-100" />

                                <div className="relative z-10 flex h-full flex-col">
                                    <div className={`mb-6 inline-flex rounded-xl bg-white p-4 ring-1 ring-inset ring-gray-100 shadow-sm self-start group-hover:scale-110 group-hover:bg-gray-50 transition-all duration-300 ${service.iconColor}`}>
                                        <Icon className="h-8 w-8" />
                                    </div>

                                    <div className="mt-auto flex-1 flex flex-col">
                                        <h3 className="text-2xl font-bold text-gray-900 mb-4 font-heading">
                                            {service.title}
                                        </h3>
                                        <p className="text-gray-600 leading-relaxed text-base lg:text-lg mb-8 flex-1">
                                            {service.description}
                                        </p>

                                        <div className="flex items-center justify-between mt-auto">
                                            <button className="inline-flex items-center gap-2 text-brand-blue-600 font-medium hover:text-brand-blue-700 transition-colors group/btn">
                                                Saber más
                                                <ArrowRight className="h-4 w-4 transition-transform group-hover/btn:translate-x-1" />
                                            </button>

                                            {service.id === "sage" && (
                                                <div className="bg-white rounded-lg p-2 flex items-center shadow-sm border border-gray-100 transform group-hover:scale-105 transition-transform">
                                                    <Image
                                                        src="/Sage-Tech-Partner-GenericRGBSage_Partner-Badge_Tech-Partner_Black_RGB.png"
                                                        alt="ORS Consulting - Partner oficial de Sage"
                                                        width={110}
                                                        height={40}
                                                        className="object-contain"
                                                    />
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
