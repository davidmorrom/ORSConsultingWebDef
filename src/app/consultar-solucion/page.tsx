import { Footer } from "@/components/Footer";
import { ContactForm } from "@/components/ContactForm";
import { MapPin, Clock, Phone, Mail, ArrowLeft, Building2 } from "lucide-react";
import Link from "next/link";

export default function ConsultarSolucion() {
    return (
        <div className="flex min-h-screen flex-col bg-gray-50">
            <main className="flex-1 relative mt-20">
                {/* Background Gradients */}
                <div className="absolute top-0 right-0 -mr-20 -mt-20 h-[500px] w-[500px] rounded-full bg-brand-blue-100/50 blur-3xl opacity-50 mix-blend-multiply pointer-events-none" />
                <div className="absolute bottom-0 left-0 -ml-20 -mb-20 h-[500px] w-[500px] rounded-full bg-gray-200/50 blur-3xl opacity-50 mix-blend-multiply pointer-events-none" />

                <div className="container mx-auto px-4 md:px-6 py-16 md:py-24 relative z-10">
                    <div className="text-center max-w-3xl mx-auto mb-16">
                        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-gray-900 mb-6">
                            Hablemos de tu <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-blue-500 to-brand-blue-700">futuro tecnológico</span>
                        </h1>
                        <p className="text-lg text-gray-600 font-medium leading-relaxed">
                            Ya sea que necesites implementar Sage 200, conectar tus sistemas mediante EDI o escalar tu logística E-commerce, nuestro equipo de consultores expertos está listo para guiarte.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 max-w-6xl mx-auto">
                        {/* Contact Information Column */}
                        <div className="lg:col-span-2 space-y-8">
                            <div className="bg-white border border-gray-200 shadow-sm rounded-2xl p-8">
                                <h3 className="text-xl font-bold text-gray-900 mb-6">Información de Contacto</h3>

                                <ul className="space-y-6 text-gray-600">
                                    <li className="flex items-start gap-4 group">
                                        <div className="bg-gray-50 p-3 rounded-lg group-hover:bg-brand-blue-50 group-hover:text-brand-blue-600 transition-colors border border-gray-100 group-hover:border-brand-blue-100">
                                            <MapPin className="h-6 w-6 text-gray-500 group-hover:text-brand-blue-600" />
                                        </div>
                                        <div className="pt-1">
                                            <strong className="block text-gray-900 mb-1">Nuestra Oficina</strong>
                                            <span>C/ Estrella Polar 18<br />28007 Madrid</span>
                                        </div>
                                    </li>

                                    <li className="flex items-start gap-4 group">
                                        <div className="bg-gray-50 p-3 rounded-lg group-hover:bg-brand-blue-50 group-hover:text-brand-blue-600 transition-colors border border-gray-100 group-hover:border-brand-blue-100">
                                            <Clock className="h-6 w-6 text-gray-500 group-hover:text-brand-blue-600" />
                                        </div>
                                        <div className="pt-1">
                                            <strong className="block text-gray-900 mb-1">Horario de Atención</strong>
                                            <span>Lunes a Viernes<br />de 9:00 a 17:00h</span>
                                        </div>
                                    </li>

                                    <li className="flex items-start gap-4 group">
                                        <div className="bg-gray-50 p-3 rounded-lg group-hover:bg-brand-blue-50 group-hover:text-brand-blue-600 transition-colors border border-gray-100 group-hover:border-brand-blue-100">
                                            <Phone className="h-6 w-6 text-gray-500 group-hover:text-brand-blue-600" />
                                        </div>
                                        <div className="pt-1">
                                            <strong className="block text-gray-900 mb-1">Llámanos</strong>
                                            <span>91 221 67 43<br />605 482 183</span>
                                        </div>
                                    </li>

                                    <li className="flex items-start gap-4 group">
                                        <div className="bg-gray-50 p-3 rounded-lg group-hover:bg-brand-blue-50 group-hover:text-brand-blue-600 transition-colors border border-gray-100 group-hover:border-brand-blue-100">
                                            <Mail className="h-6 w-6 text-gray-500 group-hover:text-brand-blue-600" />
                                        </div>
                                        <div className="pt-1">
                                            <strong className="block text-gray-900 mb-1">Escríbenos</strong>
                                            <a href="mailto:comercial@orsconsulting.com" className="block mt-1 hover:text-brand-blue-600 font-medium transition-colors">
                                                comercial@orsconsulting.com
                                            </a>
                                        </div>
                                    </li>
                                </ul>
                            </div>
                        </div>

                        {/* Form Column */}
                        <div className="lg:col-span-3">
                            <ContactForm />
                        </div>
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    );
}
