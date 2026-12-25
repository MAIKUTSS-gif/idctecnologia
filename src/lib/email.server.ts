import nodemailer from "nodemailer";
import { z } from "zod";

/**
 * Envío de correo SMTP exclusivamente server-side.
 * Nunca registra credenciales: solo tipo de correo y código SMTP.
 */

type Field = [label: string, value: string | null | undefined];

function getTransport() {
  const host = process.env["SMTP_HOST"];
  const port = Number(process.env["SMTP_PORT"]);
  const user = process.env["SMTP_USER"];
  const pass = process.env["SMTP_PASSWORD"];
  const from = process.env["EMAIL_FROM"];
  const notifications = process.env["EMAIL_NOTIFICATIONS"];
  if (!host || !port || !user || !pass || !from || !notifications) {
    throw new Error("SMTP_CONFIG_MISSING");
  }
  const transporter = nodemailer.createTransport({
    host,
    port,
    secure: false,
    requireTLS: true,
    auth: { user, pass },
  });
  return { transporter, from: `"IDC Tecnología" <${from}>`, notifications };
}

const clean = (s: string) => s.replace(/[\r\n]+/g, " ").trim();

const escapeHtml = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

function toHtml(text: string) {
  return `<div style="font-family:Arial,sans-serif;font-size:14px;line-height:1.6;color:#1a1a1a">${escapeHtml(text).replace(/\n/g, "<br>")}</div>`;
}

/** Construye un bloque "Etiqueta: valor" omitiendo los vacíos. */
export function formatFields(fields: Field[]): string {
  return fields
    .filter(([, v]) => v != null && String(v).trim() !== "")
    .map(([l, v]) => `${l}: ${String(v).trim()}`)
    .join("\n");
}

export function logEmailError(kind: string, error: unknown) {
  const code =
    error && typeof error === "object" && "code" in error
      ? String((error as { code: unknown }).code)
      : error instanceof Error
        ? error.message
        : "unknown";
  console.error(`[email] fallo al enviar "${kind}" (code: ${code})`);
}

/** Filtro de contenido previo a cualquier envío de correo. */
export function isSpamContent(names: string[], message?: string): boolean {
  if (names.some((name) => /http|www\.|:\/\/|@/i.test(name))) return true;
  const links = (message ?? "").match(/(?:[a-z][a-z0-9+.-]*:\/\/|https?:\/\/|www\.)[^\s<>"']*/gi) ?? [];
  return links.length > 1;
}

type InternalNoticeKind = "consulta" | "presupuesto" | "candidatura";

const INTERNAL_NOTICE_ENV = {
  consulta: "EMAIL_TO_CONSULTAS",
  presupuesto: "EMAIL_TO_PRESUPUESTOS",
  candidatura: "EMAIL_TO_CANDIDATURAS",
} as const;

const emailSchema = z.string().trim().email().max(255);

function parseRecipients(value: string | undefined): string[] {
  return (value ?? "")
    .split(",")
    .map((address) => address.trim())
    .filter((address) => emailSchema.safeParse(address).success);
}

function getInternalRecipients(kind: InternalNoticeKind, fallback: string): string[] {
  const configured = parseRecipients(process.env[INTERNAL_NOTICE_ENV[kind]]);
  const recipients = configured.length > 0 ? configured : parseRecipients(fallback);
  if (recipients.length === 0) throw new Error("SMTP_CONFIG_MISSING");
  return recipients;
}

/** Aviso interno: destinatario elegido en servidor según su tipo. */
export async function sendInternalNotice(opts: {
  kind: InternalNoticeKind;
  subject: string;
  text: string;
  replyTo?: string;
  html?: string;
}) {
  const { transporter, from, notifications } = getTransport();
  await transporter.sendMail({
    from,
    to: getInternalRecipients(opts.kind, notifications),
    subject: clean(opts.subject),
    text: opts.text,
    html: opts.html ?? toHtml(opts.text),
    replyTo: opts.replyTo ? clean(opts.replyTo) : undefined,
  });
}

/** Confirmación automática al usuario. */
export async function sendUserConfirmation(opts: { to: string; subject: string; text: string; html?: string }) {
  const { transporter, from } = getTransport();
  await transporter.sendMail({
    from,
    to: clean(opts.to),
    subject: clean(opts.subject),
    text: opts.text,
    html: opts.html ?? toHtml(opts.text),
  });
}
