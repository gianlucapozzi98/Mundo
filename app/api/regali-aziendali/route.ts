import { NextRequest, NextResponse } from "next/server";
import { createMailTransport, SITE_INBOX } from "@/lib/mailer";
import { GIFT_PACKAGE_OPTIONS } from "@/lib/regali-aziendali";

type GiftRequestBody = {
  name?: string;
  company?: string;
  email?: string;
  phone?: string;
  customerType?: string;
  packages?: string[];
  quantity?: string;
  deliveryDate?: string;
  message?: string;
  /** Honeypot anti-spam: deve restare vuoto. */
  website?: string;
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function clean(value: unknown, max = 200) {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as GiftRequestBody;

    // I bot compilano il campo nascosto: rispondiamo ok senza inviare nulla.
    if (clean(body.website)) {
      return NextResponse.json({ ok: true });
    }

    const name = clean(body.name);
    const company = clean(body.company);
    const email = clean(body.email);
    const phone = clean(body.phone, 50);
    const customerType = clean(body.customerType);
    const quantity = clean(body.quantity);
    const deliveryDate = clean(body.deliveryDate, 50);
    const message = clean(body.message, 5000);

    const packageLabels = Array.isArray(body.packages)
      ? GIFT_PACKAGE_OPTIONS.filter((option) =>
          body.packages?.includes(option.id)
        ).map((option) => option.label)
      : [];

    if (!name || !email || !EMAIL_RE.test(email)) {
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

    const subjectWho = company || name;

    await transporter.sendMail({
      from: `"Mundo Gin" <${SITE_INBOX}>`,
      to: SITE_INBOX,
      replyTo: email,
      subject: `Richiesta confezioni regalo — ${subjectWho}`,
      text: `
Nuova richiesta di preventivo confezioni regalo dal sito Mundo Gin

Nome: ${name}
Azienda / negozio: ${company || "-"}
Email: ${email}
Telefono: ${phone || "-"}
Tipo di cliente: ${customerType || "-"}

Confezioni di interesse:
${packageLabels.length ? packageLabels.map((label) => `- ${label}`).join("\n") : "-"}

Quantità indicativa: ${quantity || "-"}
Consegna desiderata entro: ${deliveryDate || "-"}

Messaggio:
${message || "-"}
      `.trim(),
    });

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Errore invio email regali aziendali:", error);
    return NextResponse.json(
      { ok: false, error: "Errore invio email." },
      { status: 500 }
    );
  }
}
