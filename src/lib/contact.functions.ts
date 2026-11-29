import { createServerFn } from "@tanstack/react-start";
import { contactSchema } from "./contact-schema";

async function signingKey() {
  const secret = process.env["SUPABASE_SERVICE_ROLE_KEY"];
  if (!secret) throw new Error("Le service de contact est temporairement indisponible.");
  return crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign", "verify"],
  );
}
export const getContactChallenge = createServerFn({ method: "GET" }).handler(async () => {
  const random = crypto.getRandomValues(new Uint8Array(2));
  const a = ((random[0] ?? 0) % 8) + 1,
    b = ((random[1] ?? 0) % 8) + 1;
  const payload = `${a + b}:${Date.now()}:${crypto.randomUUID()}`;
  const signature = await crypto.subtle.sign(
    "HMAC",
    await signingKey(),
    new TextEncoder().encode(payload),
  );
  const hex = Array.from(new Uint8Array(signature), (value) =>
    value.toString(16).padStart(2, "0"),
  ).join("");
  return { question: `${a} + ${b}`, token: `${payload}.${hex}` };
});
export const submitContact = createServerFn({ method: "POST" })
  .inputValidator((input) => contactSchema.parse(input))
  .handler(async ({ data }) => {
    const [payload, hex] = data.token.split(".");
    if (!payload || !hex || !/^[a-f0-9]{64}$/.test(hex))
      throw new Error("Vérification invalide. Rechargez la question.");
    const signature = Uint8Array.from(hex.match(/.{2}/g) ?? [], (part) =>
      Number.parseInt(part, 16),
    );
    const valid = await crypto.subtle.verify(
      "HMAC",
      await signingKey(),
      signature,
      new TextEncoder().encode(payload),
    );
    const [answer, timestamp] = payload.split(":");
    const age = Date.now() - Number(timestamp);
    if (
      !valid ||
      !Number.isFinite(age) ||
      age < 1500 ||
      age > 15 * 60 * 1000 ||
      answer !== data.answer
    )
      throw new Error("Vérification incorrecte ou expirée. Réessayez avec la nouvelle question.");
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin
      .from("contact_requests")
      .insert({
        name: data.name,
        phone: data.phone,
        email: data.email,
        request_type: data.request_type,
        availability: data.availability,
        message: data.message,
        consent: data.consent,
      });
    if (error) {
      console.error("Contact intake failed", error.code);
      throw new Error(
        "Votre demande n’a pas été enregistrée. Réessayez ou contactez le centre par téléphone.",
      );
    }
    return { received: true };
  });
