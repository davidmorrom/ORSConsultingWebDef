import { Hero } from "@/components/Hero";
import { ServicesShowcase } from "@/components/BentoGrid";
import { TrustPartners } from "@/components/TechStack";
import { SolucionesSage } from "@/components/SolucionesSage";
import { SoftwareFactory } from "@/components/SoftwareFactory";
import { Sectores } from "@/components/Sectores";
import { AboutUs } from "@/components/AboutUs";
import { Footer } from "@/components/Footer";
import { ContactForm } from "@/components/ContactForm";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-between">
      <Hero />
      <TrustPartners />
      <ServicesShowcase />
      <SolucionesSage />
      <SoftwareFactory />
      <Sectores />
      <AboutUs />

      {/* Contact Section */}
      <section id="contacto" className="w-full py-24 bg-gray-50 border-t border-gray-200">
        <div className="container mx-auto px-4 sm:px-6 max-w-4xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight text-gray-900 mb-4">
              Comienza tu transformación hoy
            </h2>
            <p className="text-xl text-gray-600 font-medium max-w-2xl mx-auto">
              Contacta con nuestros especialistas y diseñaremos la hoja de ruta tecnológica que tu empresa necesita para escalar.
            </p>
          </div>
          <ContactForm />
        </div>
      </section>

      <Footer />
    </main>
  );
}
