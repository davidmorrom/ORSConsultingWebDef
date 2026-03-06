import { CasosDeExitoGallery } from "@/components/CasosDeExito";
import { TrustPartners } from "@/components/TechStack";
import { Footer } from "@/components/Footer";
import { ArrowRight } from "lucide-react";
import Image from "next/image";

export default function CasosDeExitoPage() {
    return (
        <main className="flex min-h-screen flex-col items-center justify-between">

            {/* Top spacing for navbar */}
            <div className="pt-24 w-full">
                <CasosDeExitoGallery />
            </div>

            {/* Trust Component integration specifically for this page */}
            <div className="w-full py-20 bg-gray-50 relative border-y border-gray-100 overflow-hidden">
                {/* Decorative background glow */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-brand-blue-50/50 blur-[120px] rounded-full pointer-events-none" />

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
                    <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">
                        Soluciones avaladas por el fabricante
                    </h3>
                    <p className="text-gray-600 max-w-2xl mx-auto mb-12 font-medium">
                        Nuestra condición como Sage Tech Partner garantiza que cada implementación sigue los estándares oficiales más exigentes de calidad e integración.
                    </p>
                    <div className="flex justify-center">
                        <div className="bg-white border border-gray-200 rounded-2xl p-8 hover:border-brand-blue-200 hover:shadow-lg transition-all shadow-sm">
                            <Image
                                className="object-contain max-w-[200px]"
                                src="/Sage-Tech-Partner-GenericRGBSage_Partner-Badge_Tech-Partner_Black_RGB.png"
                                alt="Sage Tech Partner Badge"
                                width={300}
                                height={100}
                            />
                        </div>
                    </div>
                </div>
            </div>

            {/* Specific CTA Container */}
            <div className="w-full py-24 relative overflow-hidden bg-white">
                {/* Background elements */}
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_center,_var(--tw-gradient-stops))] from-gray-100 via-white to-white"></div>

                <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 tracking-tight mb-6">
                        ¿Tu empresa tiene un <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-500 to-brand-blue-600">reto similar?</span>
                    </h2>
                    <p className="text-xl text-gray-600 mb-10 max-w-2xl mx-auto font-medium">
                        No dejes que los límites de tu software actual frenen tu crecimiento. Analicemos juntos cómo optimizar tus procesos empresariales críticos.
                    </p>

                    <button className="group relative inline-flex items-center justify-center px-8 py-4 text-base font-bold text-white transition-all duration-300 bg-brand-blue-600 rounded-full hover:bg-brand-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-blue-600 overflow-hidden shadow-md hover:shadow-lg">
                        <span className="relative z-10 flex items-center">
                            Solicitar Análisis Gratuito
                            <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                        </span>
                        {/* Button shine effect */}
                        <div className="absolute inset-0 h-full w-full bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-[100%] group-hover:animate-[shine_1.5s_ease-in-out_infinite]" />
                    </button>
                </div>
            </div>

            <Footer />
        </main>
    );
}
