"use client";

import { motion } from "framer-motion";
import { Network, Box, ShoppingCart } from "lucide-react";
import { SOFTWARE_FACTORY } from "@/constants/content";

const IC0NS = [Network, Box, ShoppingCart];

export function SoftwareFactory() {
    return (
        <section className="py-24 relative overflow-hidden bg-gray-50 border-t border-gray-200" id="software-factory">
            <div className="container mx-auto px-4 md:px-6 relative z-10 max-w-6xl">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-gray-900 mb-4 font-heading">
                        Software Factory (The ORS Differential)
                    </h2>
                    <p className="text-xl text-gray-600 font-medium max-w-2xl mx-auto">
                        Más allá del ERP implantamos nuestras propias soluciones de conectividad de alto rendimiento.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {SOFTWARE_FACTORY.map((item, idx) => {
                        const Icon = IC0NS[idx];
                        return (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, margin: "-100px" }}
                                transition={{ duration: 0.5, delay: idx * 0.1 }}
                                className="bg-white border border-gray-200 shadow-sm rounded-2xl p-8 hover:shadow-lg transition-all"
                            >
                                <div className="mb-6 inline-flex rounded-xl bg-brand-blue-50 p-4 ring-1 ring-inset ring-brand-blue-100 text-brand-blue-600">
                                    <Icon className="h-8 w-8" />
                                </div>
                                <h3 className="text-sm font-bold tracking-wide text-brand-blue-600 uppercase mb-2">
                                    {item.section}
                                </h3>
                                <h4 className="text-xl font-bold text-gray-900 mb-4 font-heading">
                                    {item.title}
                                </h4>
                                <p className="text-gray-600 leading-relaxed text-base">
                                    {item.description}
                                </p>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
