"use client";

import { motion } from "framer-motion";
import { CheckCircle2, ShieldCheck, TrendingUp, Presentation } from "lucide-react";
import { SOLUCIONES_SAGE } from "@/constants/content";

export function SolucionesSage() {
    return (
        <section className="py-24 relative overflow-hidden bg-white border-t border-gray-100" id="soluciones-sage">
            <div className="absolute top-0 left-0 w-full h-1/2 bg-gradient-to-b from-brand-blue-50/50 to-transparent" />

            <div className="container mx-auto px-4 md:px-6 relative z-10 max-w-6xl">
                <div className="flex flex-col lg:flex-row gap-16 lg:items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.6 }}
                        className="flex-1 lg:pr-8"
                    >
                        <div className="inline-block rounded-full bg-brand-blue-50 px-3 py-1 text-sm font-semibold text-brand-blue-600 mb-6 border border-brand-blue-100">
                            Core ERP
                        </div>
                        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-gray-900 mb-6 font-heading">
                            {SOLUCIONES_SAGE.product}
                        </h2>
                        <h3 className="text-xl text-brand-blue-600 font-bold mb-6">
                            &quot;{SOLUCIONES_SAGE.focus}&quot;
                        </h3>
                        <p className="text-gray-600 font-medium text-lg leading-relaxed bg-white border border-gray-100 p-6 rounded-2xl shadow-sm mb-8">
                            {SOLUCIONES_SAGE.valueProp}
                        </p>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="flex-1 w-full"
                    >
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            {SOLUCIONES_SAGE.keyModules.map((module, idx) => (
                                <div key={idx} className="bg-white border border-gray-200 shadow-sm p-6 rounded-2xl hover:border-brand-blue-200 transition-colors group">
                                    <CheckCircle2 className="h-8 w-8 text-brand-blue-500 mb-4 group-hover:scale-110 transition-transform" />
                                    <h4 className="font-bold text-gray-900 leading-tight">{module}</h4>
                                </div>
                            ))}
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
