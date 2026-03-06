"use client";

import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";

export function AboutUs() {
    return (
        <section className="py-24 relative overflow-hidden bg-white w-full border-t border-gray-100" id="sobre-nosotros">
            {/* Background blur effects */}
            <div className="absolute top-1/2 left-0 -translate-y-1/2 -ml-20 h-96 w-96 rounded-full bg-brand-blue-100/50 blur-3xl" />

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
                            Sobre Nosotros
                        </div>
                        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-gray-900 mb-6">
                            El motor tecnológico de tu crecimiento
                        </h2>
                        <p className="text-gray-600 font-medium text-lg mb-8 leading-relaxed">
                            En ORS Consulting no solo instalamos software; nos convertimos en tu socio tecnológico estratégico. Como consultora integral, analizamos a fondo tus procesos operativos para diseñar e implementar soluciones que aporten agilidad, seguridad y rentabilidad a tu negocio.
                        </p>

                        <div className="space-y-4 text-gray-600 mb-8">
                            <div className="flex items-start gap-4">
                                <CheckCircle2 className="h-6 w-6 text-brand-blue-600 shrink-0 mt-0.5" />
                                <div>
                                    <strong className="text-gray-900 block mb-1">Visión Integral</strong>
                                    <span>Entendemos que el ERP, el SGA y el EDI deben funcionar como un único organismo sincronizado.</span>
                                </div>
                            </div>
                            <div className="flex items-start gap-4">
                                <CheckCircle2 className="h-6 w-6 text-brand-blue-600 shrink-0 mt-0.5" />
                                <div>
                                    <strong className="text-gray-900 block mb-1">Acompañamiento Continuo</strong>
                                    <span>Desde la consultoría inicial hasta el soporte post-implantación y la evolución de negocio.</span>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="flex-1 w-full"
                    >
                        <div className="relative rounded-2xl overflow-hidden border border-gray-200 bg-white p-8 backdrop-blur-sm shadow-lg">
                            <div className="absolute inset-0 bg-gradient-to-br from-brand-blue-50/50 to-transparent" />

                            <div className="relative z-10 grid grid-cols-2 gap-8">
                                <div>
                                    <div className="text-4xl font-black text-gray-900 mb-2">+20</div>
                                    <div className="text-brand-blue-600 font-medium mb-1">Años de experiencia</div>
                                    <p className="text-sm text-gray-500">Optimizando procesos en el tejido empresarial.</p>
                                </div>
                                <div>
                                    <div className="text-4xl font-black text-gray-900 mb-2">360º</div>
                                    <div className="text-brand-blue-600 font-medium mb-1">Soluciones Nativas</div>
                                    <p className="text-sm text-gray-500">Desarrollos que nacen para integrarse perfectamente.</p>
                                </div>
                                <div className="col-span-2 pt-6 border-t border-gray-100">
                                    <blockquote className="text-gray-600 italic">
                                        &quot;La verdadera transformación digital no es tener más herramientas, sino hacer que las herramientas trabajen de forma inteligente para tu equipo.&quot;
                                    </blockquote>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                </div>
            </div>
        </section>
    );
}
