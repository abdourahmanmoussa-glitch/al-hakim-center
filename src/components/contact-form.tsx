import { useEffect, useState, type FormEvent } from "react";
import { useServerFn } from "@tanstack/react-start";
import { ArrowRight, LoaderCircle, RotateCw, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { contactSchema, requestTypes } from "@/lib/contact-schema";
import { getContactChallenge, submitContact } from "@/lib/contact.functions";

export function ContactForm() {
  const challengeFn = useServerFn(getContactChallenge),
    send = useServerFn(submitContact);
  const [challenge, setChallenge] = useState<{ question: string; token: string } | null>(null);
  const [error, setError] = useState(""),
    [busy, setBusy] = useState(false);
  const [receipt, setReceipt] = useState<{ name: string; requestType: string } | null>(null);
  async function refresh() {
    try {
      setChallenge(await challengeFn());
    } catch {
      setError(
        "La vérification est indisponible. Vous pouvez appeler le centre ou utiliser WhatsApp.",
      );
    }
  }
  useEffect(() => {
    void refresh();
  }, []);
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!challenge || busy) return;
    const form = event.currentTarget;
    const formData = new FormData(form);
    const result = contactSchema.safeParse({
      ...Object.fromEntries(formData),
      consent: formData.get("consent") === "on",
      token: challenge.token,
    });
    if (!result.success) {
      setError(result.error.issues[0]?.message || "Vérifiez les champs du formulaire.");
      return;
    }
    setBusy(true);
    setError("");
    try {
      await send({ data: result.data });
      setReceipt({ name: result.data.name, requestType: result.data.request_type });
      form.reset();
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "L’envoi a échoué. Réessayez.");
      await refresh();
    } finally {
      setBusy(false);
    }
  }
  if (receipt)
    return (
      <div role="status" className="status-message">
        <CheckCircle2 className="mb-3 text-primary" />
        <h2>Votre demande est enregistrée.</h2>
        <p className="mt-3">
          Merci {receipt.name}. Votre demande « {receipt.requestType} » a été transmise au centre.
        </p>
        <Button
          className="mt-5"
          variant="outline"
          onClick={() => {
            setReceipt(null);
            void refresh();
          }}
        >
          Envoyer une autre demande <ArrowRight />
        </Button>
      </div>
    );
  return (
    <form onSubmit={submit} className="form-grid">
      <div className="form-field">
        <label htmlFor="name">Nom complet *</label>
        <input
          id="name"
          name="name"
          required
          minLength={2}
          maxLength={120}
          autoComplete="name"
          placeholder="Votre nom complet"
        />
      </div>
      <div className="form-field">
        <label htmlFor="phone">Téléphone *</label>
        <input
          id="phone"
          name="phone"
          required
          maxLength={30}
          autoComplete="tel"
          type="tel"
          placeholder="+253"
        />
      </div>
      <div className="form-field">
        <label htmlFor="email">Adresse e-mail *</label>
        <input
          id="email"
          name="email"
          required
          type="email"
          maxLength={254}
          autoComplete="email"
          placeholder="votre@email.com"
        />
      </div>
      <div className="form-field">
        <label htmlFor="request_type">Type de demande *</label>
        <select id="request_type" name="request_type">
          {requestTypes.map((type) => (
            <option key={type}>{type}</option>
          ))}
        </select>
      </div>
      <div className="form-field form-wide">
        <label htmlFor="availability">Votre disponibilité</label>
        <input
          id="availability"
          name="availability"
          maxLength={200}
          placeholder="À définir ensemble"
        />
      </div>
      <div className="form-field form-wide">
        <label htmlFor="message">Votre message *</label>
        <textarea
          id="message"
          name="message"
          required
          minLength={10}
          maxLength={3000}
          rows={5}
          placeholder="Parlez-nous de votre projet…"
        />
      </div>
      <div className="honey-field" aria-hidden="true">
        <label htmlFor="website">Site internet</label>
        <input id="website" name="website" tabIndex={-1} autoComplete="off" />
      </div>
      <label className="form-wide flex items-start gap-3 text-xs leading-6">
        <input
          name="consent"
          type="checkbox"
          required
          className="mt-1 size-4 shrink-0 accent-primary"
        />
        J’accepte que mes informations servent à traiter ma demande.
      </label>
      <div className="form-field form-wide">
        <label htmlFor="answer">Vérification : combien font {challenge?.question || "…"} ? *</label>
        <div className="flex gap-3">
          <input
            id="answer"
            name="answer"
            required
            inputMode="numeric"
            pattern="[0-9]{1,2}"
            maxLength={2}
            autoComplete="off"
            placeholder="Votre réponse"
          />
          <Button
            type="button"
            variant="outline"
            size="icon"
            className="h-11 w-11 shrink-0"
            onClick={() => void refresh()}
            aria-label="Nouvelle question"
          >
            <RotateCw />
          </Button>
        </div>
      </div>
      {error && (
        <p role="alert" className="form-wide status-error text-sm">
          {error}
        </p>
      )}
      <div className="form-wide flex flex-wrap items-center gap-4">
        <Button type="submit" variant="pink" size="lg" disabled={busy || !challenge}>
          {busy ? <LoaderCircle className="animate-spin" /> : <ArrowRight />}
          {busy ? "Envoi en cours…" : "Envoyer ma demande"}
        </Button>
        <span className="text-xs text-muted-foreground">* Champs obligatoires</span>
      </div>
      <p className="form-wide text-xs text-muted-foreground leading-6">
        Une demande ne confirme pas une inscription. Les dates, tarifs et conditions vous seront
        communiqués par le centre.
      </p>
    </form>
  );
}
