"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-white pt-24 pb-32 sm:pt-32 sm:pb-40 lg:pb-48">
      {/* Abstract Background Effects */}
      <div className="absolute top-0 left-1/2 -ml-[30rem] md:-ml-[40rem] lg:-ml-[50rem] w-[60rem] md:w-[80rem] lg:w-[100rem] h-[40rem] rounded-full bg-gradient-to-r from-brand-blue-100/40 to-gray-100/50 blur-3xl opacity-80 mix-blend-multiply -z-10" />
      <div className="absolute top-40 right-0 w-[30rem] md:w-[40rem] h-[30rem] rounded-full bg-brand-blue-200/30 blur-[100px] -z-10" />

      <div className="container mx-auto px-4 md:px-6 relative z-10 text-center">
        <div className="mx-auto max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-8 hidden sm:flex sm:justify-center"
          >
            <div className="relative rounded-full px-4 py-1.5 text-sm leading-6 text-gray-600 ring-1 ring-gray-200 hover:ring-gray-300 transition-colors bg-white/80 backdrop-blur-sm cursor-pointer shadow-sm">
              Descubre nuestras soluciones certificadas por fabricantes.{" "}
              <a href="#servicios" className="font-semibold text-brand-blue-600">
                <span className="absolute inset-0" aria-hidden="true" />
                Ver Servicios <span aria-hidden="true">&rarr;</span>
              </a>
            </div>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl font-heading font-extrabold tracking-tight text-gray-900 sm:text-6xl lg:text-7xl"
          >
            Expertos en <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-blue-500 to-[#0056B3]">Sage 200</span> y Conectividad Empresarial de Alto Nivel.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mx-auto mt-6 max-w-2xl text-lg text-gray-600 font-medium sm:text-xl leading-relaxed"
          >
            Más de 20 años transformando la gestión de PYMES a través de soluciones ERP, integración EDI avanzada y desarrollo de software propio.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-10 flex flex-col gap-4 sm:flex-row sm:justify-center w-full sm:w-auto"
          >
            <Link
              href="/consultar-solucion"
              className="group relative inline-flex h-12 items-center justify-center overflow-hidden rounded-md bg-brand-blue-600 px-8 font-medium text-white transition-all duration-300 hover:bg-brand-blue-900 hover:scale-105 shadow-md hover:shadow-lg"
            >
              <span>Explorar Soluciones</span>
              <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <a
              href="#contacto"
              className="inline-flex h-12 items-center justify-center rounded-md border border-gray-200 bg-white px-8 font-medium text-gray-700 transition-colors hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-gray-200 focus:ring-offset-2 focus:ring-offset-white shadow-sm"
            >
              Contactar con un Consultor
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
