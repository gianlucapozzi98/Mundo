import { NextRequest, NextResponse } from "next/server";
import { createMailTransport, SITE_INBOX } from "@/lib/mailer";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { name, email, phone, message } = body as {
      name?: string;
      email?: string;
      phone?: string;
      message?: string;
    };

    if (!name || !email || !message) {
      return NextResponse.json(
        { ok: false, error: "Dati mancanti." },
        { status: 400 }
      );
    }

    const transporter = createMailTransport();

    if (!transporter) {
      return NextResponse.json(
        { ok: false, error: "SMTP non configurato (manca password)." },
        { status: 500 }
      );
    }

    await transporter.sendMail({
      from: `"Mundo Gin" <${SITE_INBOX}>`,
      to: SITE_INBOX,
      replyTo: email,
      subject: "Nuova richiesta dal form contatti",
      text: `
Nuova richiesta dal sito Mundo Gin

Nome: ${name}
Email: ${email}
Telefono: ${phone || "-"}

Messaggio:
${message}
      `.trim(),
    });

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Errore invio email contatti:", error);
    return NextResponse.json(
      { ok: false, error: "Errore invio email." },
      { status: 500 }
    );
  }
}
