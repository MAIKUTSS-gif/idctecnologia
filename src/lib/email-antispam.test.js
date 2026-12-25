import { afterEach, beforeEach, describe, expect, mock, spyOn, test } from "bun:test";

const sendMail = mock(async () => ({}));
mock.module("nodemailer", () => ({ default: { createTransport: () => ({ sendMail }) } }));
mock.module("@tanstack/react-router", () => ({ createFileRoute: () => (options) => options }));
const maybeSingle = mock(async () => ({ data: { title: "Oferta interna de prueba" } }));
const query = { select: () => query, eq: () => query, maybeSingle };
const createClient = mock(() => ({ from: () => query }));
mock.module("@supabase/supabase-js", () => ({ createClient }));
const { isSpamContent } = await import("./email.server");
const { Route: contact } = await import("../routes/api/public/contact");
const { Route: application } = await import("../routes/api/public/application-email");

const contactData = { name: "Ana Prueba", company: "Empresa Prueba", email: "persona@example.com", phone: "123456789", service: "Otro", message: "Solicito información industrial.", website: "", elapsed: 3000 };
const applicationData = { jobOfferId: 12, first_name: "Ana Prueba", last_name: "Apellido Prueba", email: "persona@example.com", phone: "123456789", city: "Ciudad Prueba", linkedin: "https://www.linkedin.com/in/prueba", message: "Me interesa esta oferta.", website: "" };
let info;
const envKeys = ["SMTP_HOST", "SMTP_PORT", "SMTP_USER", "SMTP_PASSWORD", "EMAIL_FROM", "EMAIL_NOTIFICATIONS", "EMAIL_TO_CONSULTAS", "EMAIL_TO_PRESUPUESTOS", "EMAIL_TO_CANDIDATURAS", "VITE_SUPABASE_URL", "VITE_SUPABASE_PUBLISHABLE_KEY"];
let previous;
beforeEach(() => {
  sendMail.mockClear(); createClient.mockClear(); maybeSingle.mockClear();
  info = spyOn(console, "info").mockImplementation(() => {});
  previous = Object.fromEntries(envKeys.map((key) => [key, process.env[key]]));
  Object.assign(process.env, { SMTP_HOST: "smtp.example.com", SMTP_PORT: "587", SMTP_USER: "test", SMTP_PASSWORD: "test-only-not-a-real-secret", EMAIL_FROM: "noreply@example.com", EMAIL_NOTIFICATIONS: "fallback@example.com", EMAIL_TO_CONSULTAS: "consultas@example.com", EMAIL_TO_PRESUPUESTOS: "presupuestos@example.com", EMAIL_TO_CANDIDATURAS: "candidaturas@example.com", VITE_SUPABASE_URL: "https://example.com", VITE_SUPABASE_PUBLISHABLE_KEY: "test-only" });
});
afterEach(() => {
  info.mockRestore();
  for (const key of envKeys) { if (previous[key] === undefined) delete process.env[key]; else process.env[key] = previous[key]; }
});
async function post(route, data) {
  return route.server.handlers.POST({ request: new Request("https://example.com/api/test", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) }) });
}
async function expectDiscard(route, data, kind) {
  const response = await post(route, data);
  expect(response.status).toBe(200);
  expect(await response.json()).toEqual({ ok: true });
  expect(sendMail).not.toHaveBeenCalled();
  expect(createClient).not.toHaveBeenCalled();
  expect(info.mock.calls).toEqual([[`Envío descartado por filtro antispam: ${kind}`]]);
}

describe("filtros antispam del servidor", () => {
  for (const indicator of ["http", "HTTP", "www.", "WWW.", "://", "@"]) {
    for (const field of ["name", "company"]) {
      test(`contacto descarta ${indicator} en ${field}`, async () => {
        await expectDiscard(contact, { ...contactData, [field]: `Prueba ${indicator} spam` }, "contacto");
      });
    }
    for (const field of ["first_name", "last_name"]) {
      test(`candidatura descarta ${indicator} en ${field}`, async () => {
        await expectDiscard(application, { ...applicationData, [field]: `Prueba ${indicator} spam` }, "candidatura");
      });
    }
  }
  for (const [label, route, data, kind] of [["contacto", contact, contactData, "contacto"], ["candidatura", application, applicationData, "candidatura"]]) {
    test(`${label} descarta dos enlaces`, async () => {
      await expectDiscard(route, { ...data, message: "https://share.google/uno y www.example.com/dos" }, kind);
    });
    test(`${label} descarta campo oculto`, async () => {
      await expectDiscard(route, { ...data, website: "trampa" }, kind);
    });
  }
  test("contacto descarta tiempo ausente", async () => {
    const { elapsed, ...data } = contactData;
    await expectDiscard(contact, data, "contacto");
  });
  test("contacto descarta menos de tres segundos", async () => {
    await expectDiscard(contact, { ...contactData, elapsed: 2999 }, "contacto");
  });
  for (const message of [undefined, "Mensaje sin enlaces", "https://www.example.com/proyecto", "WWW.example.com/proyecto", "ftp://example.com/proyecto"]) {
    test(`permite cero o un enlace: ${message}`, () => {
      expect(isSpamContent(["Ana", "Empresa"], message)).toBe(false);
    });
  }
  test("cuenta enlaces de distintos esquemas", () => {
    expect(isSpamContent(["Ana"], "ftp://example.com/a https://example.com/b")).toBe(true);
  });
});

describe("envíos admitidos y confirmaciones genéricas", () => {
  for (const service of ["Otro", "Automatización industrial"]) {
    test(`contacto conserva el aviso interno y destinatarios: ${service}`, async () => {
      const data = { ...contactData, service, message: "Proyecto de prueba https://www.example.com/proyecto" };
      const response = await post(contact, data);
      expect(response.status).toBe(200);
      expect(await response.json()).toEqual({ ok: true });
      expect(sendMail).toHaveBeenCalledTimes(2);
      const [internal, confirmation] = sendMail.mock.calls.map((call) => call[0]);
      expect(internal.to).toEqual([service === "Otro" ? "consultas@example.com" : "presupuestos@example.com"]);
      expect(internal.replyTo).toBe(data.email);
      for (const value of [data.name, data.company, data.message, data.phone, data.email, service]) {
        expect(internal.text).toContain(value);
        expect(internal.html).toContain(value);
        expect(confirmation.text).not.toContain(value);
        expect(confirmation.html).not.toContain(value);
      }
      expect(confirmation.to).toBe(data.email);
      expect(confirmation.html).toContain("Información recibida correctamente");
      expect(info).not.toHaveBeenCalled();
    });
  }
  test("candidatura admite LinkedIn y mantiene datos solo en aviso interno", async () => {
    const response = await post(application, applicationData);
    expect(response.status).toBe(200);
    expect(await response.json()).toEqual({ ok: true });
    expect(sendMail).toHaveBeenCalledTimes(2);
    const [internal, confirmation] = sendMail.mock.calls.map((call) => call[0]);
    expect(internal.to).toEqual(["candidaturas@example.com"]);
    expect(internal.replyTo).toBe(applicationData.email);
    for (const value of [applicationData.first_name, applicationData.last_name, applicationData.email, applicationData.phone, applicationData.city, applicationData.linkedin, applicationData.message, "Oferta interna de prueba"]) {
      expect(internal.text).toContain(value);
      expect(internal.html).toContain(value);
      expect(confirmation.text).not.toContain(value);
      expect(confirmation.html).not.toContain(value);
    }
    expect(confirmation.to).toBe(applicationData.email);
    expect(info).not.toHaveBeenCalled();
  });
});
