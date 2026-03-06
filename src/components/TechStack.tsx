"use client";

import { motion } from "framer-motion";

const partners = [
    { name: "Sage 200", color: "text-brand-blue-600" },
    { name: "Edicom", color: "text-emerald-600" },
    { name: "Seres", color: "text-blue-500" },
    { name: "Ediversa", color: "text-teal-600" },
    { name: "Magento", color: "text-orange-600" },
    { name: "PrestaShop", color: "text-purple-600" },
];

export function TrustPartners() {
    // Duplicate array for infinite scroll effect
    const marqueePartners = [...partners, ...partners, ...partners];

    return (
        <section className="py-20 relative overflow-hidden bg-white border-y border-gray-100">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,var(--color-brand-blue-100)_0%,transparent_70%)] opacity-20" />

            <div className="container mx-auto px-4 sm:px-6 relative z-10 mb-12">
                <h2 className="text-center text-xl md:text-2xl font-bold tracking-tight text-gray-900 mb-2">
                    Nuestras Soluciones en Acción
                </h2>
                <p className="text-center text-gray-500 max-w-2xl mx-auto font-medium">
                    Trabajamos e integramos tecnología líder en el mercado para garantizar el éxito de tus operaciones.
                </p>
            </div>

            <div className="relative flex overflow-hidden w-full group">
                {/* Gradient Masks for smooth fade out on edges */}
                <div className="absolute top-0 left-0 bottom-0 w-32 bg-gradient-to-r from-white to-transparent z-10" />
                <div className="absolute top-0 right-0 bottom-0 w-32 bg-gradient-to-l from-white to-transparent z-10" />

                <motion.div
                    className="flex whitespace-nowrap gap-16 py-4 items-center"
                    animate={{ x: ["0%", "-33.333333%"] }}
                    transition={{
                        repeat: Infinity,
                        ease: "linear",
                        duration: 25,
                    }}
                >
                    {marqueePartners.map((partner, index) => (
                        <div
                            key={`${partner.name}-${index}`}
                            className="flex items-center justify-center shrink-0 grayscale opacity-40 transition-all duration-300 hover:grayscale-0 hover:opacity-100 cursor-default"
                        >
                            <span className={`text-2xl md:text-4xl font-black tracking-tighter ${partner.color} drop-shadow-sm`}>
                                {partner.name}
                            </span>
                        </div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
