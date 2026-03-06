"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Send, CheckCircle2 } from "lucide-react";
import { Turnstile } from "@marsidev/react-turnstile";

export function ContactForm() {
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [turnstileToken, setTurnstileToken] = useState<string | null>(null);
    const [error, setError] = useState<string | null>(null);

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setIsSubmitting(true);
        setError(null);

        if (!turnstileToken) {
            setError("Por favor, completa el captcha de seguridad.");
            setIsSubmitting(false);
            return;
        }

        const formData = new FormData(e.currentTarget);
        formData.append("turnstileToken", turnstileToken);

        try {
            const response = await fetch('/api/contact', {
                method: 'POST',
                body: formData,
            });

            if (response.ok) {
                setIsSubmitted(true);
            } else {
                const data = await response.json();
                setError(data.error || "Ocurrió un error al enviar el mensaje. Por favor, inténtalo de nuevo.");
            }
        } catch {
            setError("Ocurrió un error al enviar el mensaje. Por favor, inténtalo de nuevo.");
        } finally {
            setIsSubmitting(false);
        }
    };

    if (isSubmitted) {
        return (
            <div className="bg-white p-8 rounded-2xl border border-gray-200 shadow-sm relative h-full flex flex-col items-center justify-center min-h-[500px]">
                <div className="absolute inset-0 bg-gradient-to-br from-brand-blue-50/50 to-transparent rounded-2xl" />
                <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="relative z-10 mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-emerald-100 mb-6"
                >
                    <CheckCircle2 className="h-10 w-10 text-emerald-500" />
                </motion.div>
                <h3 className="relative z-10 text-3xl font-bold text-gray-900 mb-4">¡Mensaje Enviado!</h3>
                <p className="relative z-10 text-gray-600 text-center max-w-sm mb-8">
                    Gracias por contactar con ORS Consulting. Un consultor especializado analizará tu solicitud y te contactará en las próximas 24 horas.
                </p>
                <button
                    onClick={() => setIsSubmitted(false)}
                    className="relative z-10 text-brand-blue-600 hover:text-brand-blue-700 transition-colors font-medium border border-brand-blue-200 rounded-lg px-6 py-2 hover:bg-brand-blue-50"
                >
                    Enviar otro mensaje
                </button>
            </div>
        );
    }

    return (
        <div className="bg-white p-8 rounded-2xl border border-gray-200 shadow-sm relative">
            <div className="absolute inset-0 bg-gradient-to-br from-brand-blue-50/50 to-transparent rounded-2xl" />

            <form onSubmit={handleSubmit} className="relative z-10 space-y-6">
                {/* Honeypot field */}
                <input type="text" name="bot_field" className="opacity-0 absolute -z-10" tabIndex={-1} autoComplete="off" />

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <label htmlFor="name" className="block text-sm font-semibold text-gray-700 mb-1.5">Nombre completo *</label>
                        <input
                            type="text"
                            id="name"
                            name="name"
                            required
                            className="w-full rounded-lg bg-gray-50 border border-gray-300 focus:border-brand-blue-500 focus:ring-1 focus:ring-brand-blue-500 px-4 py-3 text-gray-900 placeholder-gray-400 transition-colors outline-none"
                            placeholder="Ej: Laura García"
                        />
                    </div>
                    <div>
                        <label htmlFor="phone" className="block text-sm font-semibold text-gray-700 mb-1.5">Teléfono *</label>
                        <input
                            type="tel"
                            id="phone"
                            name="phone"
                            required
                            className="w-full rounded-lg bg-gray-50 border border-gray-300 focus:border-brand-blue-500 focus:ring-1 focus:ring-brand-blue-500 px-4 py-3 text-gray-900 placeholder-gray-400 transition-colors outline-none"
                            placeholder="+34 600 000 000"
                        />
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-1.5">Correo corporativo *</label>
                        <input
                            type="email"
                            id="email"
                            name="email"
                            required
                            className="w-full rounded-lg bg-gray-50 border border-gray-300 focus:border-brand-blue-500 focus:ring-1 focus:ring-brand-blue-500 px-4 py-3 text-gray-900 placeholder-gray-400 transition-colors outline-none"
                            placeholder="laura@empresa.com"
                        />
                    </div>
                    <div>
                        <label htmlFor="company" className="block text-sm font-semibold text-gray-700 mb-1.5">Empresa</label>
                        <input
                            type="text"
                            id="company"
                            name="company"
                            className="w-full rounded-lg bg-gray-50 border border-gray-300 focus:border-brand-blue-500 focus:ring-1 focus:ring-brand-blue-500 px-4 py-3 text-gray-900 placeholder-gray-400 transition-colors outline-none"
                            placeholder="Nombre de tu empresa"
                        />
                    </div>
                </div>

                <div>
                    <label htmlFor="service" className="block text-sm font-semibold text-gray-700 mb-1.5">Servicio de interés *</label>
                    <select
                        id="service"
                        name="service"
                        required
                        className="w-full rounded-lg bg-gray-50 border border-gray-300 focus:border-brand-blue-500 focus:ring-1 focus:ring-brand-blue-500 px-4 py-3 text-gray-900 transition-colors outline-none appearance-none"
                        defaultValue=""
                    >
                        <option value="" disabled>Selecciona un área</option>
                        <option value="sage">Ecosistema Sage 200 (Implantación/Migración)</option>
                        <option value="edi">Integración EDI (Edicom, Seres...)</option>
                        <option value="logistics">Gestión de Almacén (SGA) y Logística</option>
                        <option value="ecommerce">E-commerce y Conectividad Web</option>
                        <option value="other">Otro tipo de consultoría o desarrollo</option>
                    </select>
                </div>

                <div>
                    <label htmlFor="message" className="block text-sm font-semibold text-gray-700 mb-1.5">¿En qué podemos ayudarte?</label>
                    <textarea
                        id="message"
                        name="message"
                        rows={4}
                        className="w-full rounded-lg bg-gray-50 border border-gray-300 focus:border-brand-blue-500 focus:ring-1 focus:ring-brand-blue-500 px-4 py-3 text-gray-900 placeholder-gray-400 transition-colors outline-none resize-y"
                        placeholder="Cuéntanos brevemente cuáles son los desafíos actuales de tus procesos operativos..."
                    ></textarea>
                </div>

                {error && <div className="text-red-500 text-sm font-medium">{error}</div>}

                <div className="flex justify-center my-4">
                    <Turnstile
                        siteKey={process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY || '1x00000000000000000000AA'} // Fallback testing key to avoid crashing if env is missing locally
                        onSuccess={(token) => setTurnstileToken(token)}
                        onError={() => setError("Error al cargar el captcha, por favor recarga la página.")}
                        options={{
                            theme: 'light'
                        }}
                    />
                </div>

                <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full flex items-center justify-center gap-2 rounded-lg bg-brand-blue-600 px-4 py-4 font-bold text-white transition-all hover:bg-brand-blue-700 focus:outline-none focus:ring-2 focus:ring-brand-blue-500 focus:ring-offset-2 focus:ring-offset-white disabled:opacity-70 disabled:cursor-not-allowed group text-lg shadow-sm"
                >
                    {isSubmitting ? (
                        <span className="flex items-center gap-2">
                            <motion.div
                                animate={{ rotate: 360 }}
                                transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
                                className="h-5 w-5 border-2 border-white/30 border-t-white rounded-full"
                            />
                            Enviando...
                        </span>
                    ) : (
                        <>
                            Solicitar información
                            <Send className="h-5 w-5 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                        </>
                    )}
                </button>
                <p className="text-xs text-brand-gray-500 text-center mt-2 font-medium">
                    Tus datos serán tratados conforme a nuestra Política de Privacidad para gestionar tu solicitud.
                </p>
            </form>
        </div>
    );
}
