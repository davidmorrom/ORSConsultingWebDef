import Link from "next/link";
import Image from "next/image";

export function Navbar() {
    return (
        <nav className="fixed top-0 w-full z-50 bg-white/95 backdrop-blur-md border-b border-gray-100 shadow-sm transition-all duration-300">
            <div className="container mx-auto px-4 h-20 flex items-center justify-between">
                {/* Logo */}
                <Link href="/" className="flex items-center gap-2 p-1 transition-transform hover:scale-105">
                    <Image
                        src="/ORS_IMAGOTIPO_Deg.Def.osc.png"
                        alt="ORS Consulting - Soluciones de conectividad y ERP"
                        width={140}
                        height={38}
                        className="object-contain"
                        priority
                    />
                </Link>

                {/* Desktop Menu - New Information Architecture */}
                <div className="hidden md:flex items-center gap-8">
                    <Link href="#soluciones-sage" className="text-sm font-semibold text-gray-700 hover:text-brand-blue-600 transition-colors">Sage</Link>
                    <Link href="#integracion-edi" className="text-sm font-semibold text-gray-700 hover:text-brand-blue-600 transition-colors">EDI</Link>
                    <Link href="#sga-logistica" className="text-sm font-semibold text-gray-700 hover:text-brand-blue-600 transition-colors">SGA</Link>
                    <Link href="#sectores" className="text-sm font-semibold text-gray-700 hover:text-brand-blue-600 transition-colors">Sectores</Link>
                    <Link href="/consultar-solucion" className="text-sm font-semibold text-gray-700 hover:text-brand-blue-600 transition-colors">Contacto</Link>
                </div>

                {/* CTA */}
                <Link
                    href="/consultar-solucion"
                    className="hidden sm:inline-flex items-center justify-center rounded-md bg-brand-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-blue-700 transition-colors shadow-[0_4px_14px_0_rgba(37,99,235,0.39)] hover:shadow-[0_6px_20px_rgba(37,99,235,0.23)]"
                >
                    Hablemos
                </Link>
            </div>
        </nav>
    );
}
