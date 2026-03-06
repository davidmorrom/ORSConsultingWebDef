import { NextResponse } from 'next/server';
import { Resend } from 'resend';
import { z } from 'zod';

const resend = new Resend(process.env.RESEND_API_KEY);

const contactSchema = z.object({
    name: z.string().min(1, "El nombre es requerido"),
    phone: z.string().min(1, "El teléfono es requerido"),
    email: z.string().email("Formato de email inválido"),
    company: z.string().optional(),
    service: z.string().min(1, "El servicio es requerido"),
    message: z.string().optional(),
});

export async function POST(request: Request) {
    try {
        const formData = await request.formData();

        // Honeypot check
        const botField = formData.get('bot_field');
        if (botField) {
            // Return 200 OK to trick the bot without doing actions
            return NextResponse.json({ success: true }, { status: 200 });
        }

        const turnstileToken = formData.get('turnstileToken');
        if (!turnstileToken) {
            return NextResponse.json({ error: "Falta el token de verificación (Captcha)" }, { status: 400 });
        }

        // Turnstile Verify against Cloudflare API
        const verifyFormData = new FormData();
        verifyFormData.append('secret', process.env.TURNSTILE_SECRET_KEY || '');
        verifyFormData.append('response', turnstileToken.toString());

        const turnstileResponse = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
            method: 'POST',
            body: verifyFormData,
        });

        const turnstileData = await turnstileResponse.json();

        if (!turnstileData.success) {
            return NextResponse.json({ error: "Verificación de Captcha fallida" }, { status: 403 });
        }

        // Parse and validate form fields
        const parsedData = contactSchema.safeParse({
            name: formData.get('name'),
            phone: formData.get('phone'),
            email: formData.get('email'),
            company: formData.get('company'),
            service: formData.get('service'),
            message: formData.get('message'),
        });

        if (!parsedData.success) {
            return NextResponse.json({ error: "Datos de formulario inválidos" }, { status: 400 });
        }

        const { name, phone, email, company, service, message } = parsedData.data;

        // Optional: map service value to a readable label
        const servicesMap: Record<string, string> = {
            'sage': 'Ecosistema Sage 200 (Implantación/Migración)',
            'edi': 'Integración EDI (Edicom, Seres...)',
            'logistics': 'Gestión de Almacén (SGA) y Logística',
            'ecommerce': 'E-commerce y Conectividad Web',
            'other': 'Otro tipo de consultoría o desarrollo'
        };
        const serviceLabel = servicesMap[service] || service;

        // Send email using Resend
        // Important: In a production App with Resend, you generally need to verify the sending domain or use the testing 'onboarding@resend.dev' address (which comes with restrictions).
        const { data: emailData, error: emailError } = await resend.emails.send({
            from: 'ORS Consulting Web <onboarding@resend.dev>', // Change to your verified domain (e.g. no-reply@orsconsulting.com)
            to: 'comercial@orsconsulting.com',
            replyTo: email,
            subject: `Nuevo Lead Web: ${name} - ${serviceLabel}`,
            html: `
        <h2>Nuevo Contacto desde la Web</h2>
        <p><strong>Nombre:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Teléfono:</strong> ${phone}</p>
        <p><strong>Empresa:</strong> ${company || '-'}</p>
        <p><strong>Servicio de interés:</strong> ${serviceLabel}</p>
        <p><strong>Mensaje:</strong></p>
        <p>${message || '-'}</p>
      `,
        });

        if (emailError) {
            console.error('Resend API error:', emailError);
            return NextResponse.json({ error: "Error al enviar el correo" }, { status: 500 });
        }

        return NextResponse.json({ success: true, data: emailData }, { status: 200 });

    } catch (error) {
        console.error('Contact API Internal Error:', error);
        return NextResponse.json({ error: "Error interno del servidor" }, { status: 500 });
    }
}
