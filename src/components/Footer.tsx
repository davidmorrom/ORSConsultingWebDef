import { Mail, Phone, MapPin, Linkedin, Clock } from "lucide-react";
import Image from "next/image";

export function Footer() {
    return (
        <footer className="bg-[#F8FAFC] border-t border-gray-200 pt-16 pb-8">
            <div className="container mx-auto px-4 md:px-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">

                    {/* Brand Column */}
                    <div className="lg:col-span-1">
                        <div className="flex items-center gap-2 mb-6 p-2">
                            <Image
                                src="/ORS_IMAGOTIPO_Deg.Def.osc.png"
                                alt="ORS Consulting"
                                width={180}
                                height={48}
                                className="object-contain"
                            />
                        </div>
                        <p className="text-gray-600 mb-6 leading-relaxed">
                            Consultora de software especializada en la optimización de procesos de negocio mediante el ecosistema Sage 200, EDI y logística avanzada.
                        </p>
                        <div className="flex gap-4">
                            <a href="https://www.linkedin.com/company/orsconsultingsl/" className="h-10 w-10 flex items-center justify-center rounded-full bg-white border border-gray-200 text-gray-500 hover:text-white hover:bg-brand-blue-600 hover:border-brand-blue-600 transition-colors shadow-sm">
                                <Linkedin className="h-5 w-5" />
                            </a>
                        </div>
                    </div>

                    {/* Solutions Column */}
                    <div>
                        <h3 className="text-gray-900 font-bold mb-6">Soluciones</h3>
                        <ul className="space-y-4 text-gray-600 mb-8">
                            <li><a href="#ecosistema-sage" className="hover:text-brand-blue-600 font-medium transition-colors">Ecosistema Sage</a></li>
                            <li><a href="#integracion-edi" className="hover:text-brand-blue-600 font-medium transition-colors">Integración EDI</a></li>
                            <li><a href="#desarrollo" className="hover:text-brand-blue-600 font-medium transition-colors">Desarrollo E-commerce</a></li>
                            <li><a href="#sga-logistica" className="hover:text-brand-blue-600 font-medium transition-colors">SGA y Logística</a></li>
                        </ul>

                        <div className="inline-flex bg-white rounded-lg p-3 shadow-sm border border-gray-100">
                            <Image
                                src="/Sage-Tech-Partner-GenericRGBSage_Partner-Badge_Tech-Partner_Black_RGB.png"
                                alt="ORS Consulting - Partner oficial de Sage"
                                width={120}
                                height={45}
                                className="object-contain"
                            />
                        </div>
                    </div>

                    {/* Company Column */}
                    <div>
                        <h3 className="text-gray-900 font-bold mb-6">Empresa y Soporte</h3>
                        <ul className="space-y-4 text-gray-600 font-medium">
                            <li><a href="#sobre-nosotros" className="hover:text-brand-blue-600 transition-colors">Sobre Nosotros</a></li>
                            <li><a href="/casos-de-exito" className="hover:text-brand-blue-600 transition-colors">Casos de Éxito</a></li>
                            <li><a href="https://get.teamviewer.com/orsconsulting" target="_blank" rel="noopener noreferrer" className="hover:text-brand-blue-600 transition-colors">Conexión Remota (QuickSupport)</a></li>
                            <li><a href="/consultar-solucion" className="hover:text-brand-blue-600 transition-colors">Contacto</a></li>
                            <li><a href="#" className="hover:text-brand-blue-600 transition-colors">Aviso Legal</a></li>
                        </ul>
                    </div>

                    {/* Contact Column */}
                    <div className="lg:col-span-1">
                        <h3 className="text-gray-900 font-bold mb-6">Tu Partner Tecnológico en Madrid.</h3>
                        <ul className="space-y-4 text-gray-600">
                            <li className="flex items-start gap-3">
                                <MapPin className="h-5 w-5 text-brand-blue-600 shrink-0 mt-0.5" />
                                <span className="font-medium">C/ Estrella Polar 18<br />28007 Madrid</span>
                            </li>
                            <li className="flex items-start gap-3">
                                <Clock className="h-5 w-5 text-brand-blue-600 shrink-0 mt-0.5" />
                                <span className="font-medium">Lunes a Viernes<br />de 9:00 a 17:00h</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <Phone className="h-5 w-5 text-brand-blue-600 shrink-0" />
                                <span className="font-medium">91 221 67 43 / 605 482 183</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <Mail className="h-5 w-5 text-brand-blue-600 shrink-0" />
                                <a href="mailto:comercial@orsconsulting.com" className="hover:text-brand-blue-600 font-medium transition-colors">comercial@orsconsulting.com</a>
                            </li>
                        </ul>
                    </div>

                </div>

                <div className="pt-8 border-t border-gray-200 text-center text-sm text-gray-500 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="font-medium">© {new Date().getFullYear()} ORS Consulting.</p>
                    <p>Expertos en conectividad y gestión empresarial</p>
                </div>
            </div>
        </footer>
    );
}
