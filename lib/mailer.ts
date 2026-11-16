import nodemailer from "nodemailer";

/** Casella che riceve le richieste dai form del sito. */
export const SITE_INBOX = "info@mundogin.com";

/**
 * Transporter SMTP condiviso dai form del sito (contatti, regali aziendali).
 * Ritorna null se manca la password, così la route può rispondere 500.
 */
export function createMailTransport() {
  const host = process.env.SMTP_HOST || "mail.mundogin.com";
  const port = Number(process.env.SMTP_PORT || 587);
  const user = process.env.SMTP_USER || SITE_INBOX;
  const pass = process.env.SMTP_PASS;

  if (!pass) return null;

  return nodemailer.createTransport({
    host,
    port,
    secure: port === 465, // 465 SSL, 587 STARTTLS
    auth: { user, pass },
  });
}
