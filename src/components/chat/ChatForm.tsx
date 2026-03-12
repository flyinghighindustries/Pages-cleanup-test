// src/components/ChatForm.tsx

import * as React from "react";

type Status = "idle" | "sending" | "success" | "error";

interface ChatFormProps {
  messagePrefill?: string;
  onSuccess?: () => void;
}

const ChatForm: React.FC<ChatFormProps> = ({
  messagePrefill,
  onSuccess,
}) => {
  const [fullName, setFullName] = React.useState("");
  const [phone, setPhone] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [message, setMessage] = React.useState(messagePrefill ?? "");
  const [gdpr, setGdpr] = React.useState(false);

  const [status, setStatus] = React.useState<Status>("idle");
  const [error, setError] = React.useState("");

  React.useEffect(() => {
    if (messagePrefill) {
      setMessage(messagePrefill);
    }
  }, [messagePrefill]);

  const isValid = React.useMemo(() => {
    const emailOk = /\S+@\S+\.\S+/.test(email.trim());
    return (
      fullName.trim().length >= 2 &&
      emailOk &&
      message.trim().length >= 5 &&
      gdpr
    );
  }, [fullName, email, message, gdpr]);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    e.stopPropagation();

    setError("");
    setStatus("sending");

    try {
      const formData = new FormData();
      formData.append("fullName", fullName);
      formData.append("phone", phone);
      formData.append("email", email);
      formData.append("message", message);
      formData.append("gdprConsent", gdpr ? "yes" : "no");

      const res = await fetch("https://formcarry.com/s/IQqPB53J_5h", {
        method: "POST",
        headers: { Accept: "application/json" },
        body: formData,
      });

      const json = await res.json();

      if (json?.code === 200) {
        setStatus("success");
        setFullName("");
        setPhone("");
        setEmail("");
        setMessage("");
        setGdpr(false);
        onSuccess?.();
      } else if (json?.code === 422) {
        setStatus("error");
        setError("Palun täitke kõik nõutud väljad õigesti.");
      } else {
        setStatus("error");
        setError("Tekkis viga. Palun proovige uuesti.");
      }
    } catch {
      setStatus("error");
      setError("Tekkis viga. Palun proovige hiljem uuesti.");
    }
  }

  const inputClass =
    "w-full rounded-md border border-white/30 bg-white px-4 py-3 text-hall placeholder:text-hall focus:outline-none focus:ring-2 focus:ring-white/60";

  return (
    <form onSubmit={onSubmit} className="w-full">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <input
          value={fullName}
          onChange={(e) => setFullName(e.target.value)}
          placeholder="Nimi *"
          autoComplete="name"
          className={inputClass}
        />

        <input
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          placeholder="Telefon"
          autoComplete="tel"
          className={inputClass}
        />

        <div className="md:col-span-2">
          <input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email *"
            autoComplete="email"
            className={inputClass}
          />
        </div>

        <div className="md:col-span-2">
          <textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Päringu sisu *"
            rows={6}
            className={inputClass}
          />
        </div>
      </div>

      {/* GDPR */}
      <div className="mt-4 text-hall">
        <label className="flex items-start gap-3 text-sm">
          <input
            type="checkbox"
            checked={gdpr}
            onChange={(e) => setGdpr(e.target.checked)}
            className="mt-1 h-5 w-5"
          />
          <span>
            Olen teadlik ja nõustun, et veebileht talletab sisestatud andmed
            minuga ühenduse võtmiseks. *
          </span>
        </label>
      </div>

      {/* Status */}
      <div className="mt-4">
        {status === "success" && (
          <div className="rounded-md bg-white px-4 py-3 text-sm text-green-700 font-semibold">
            Aitäh! Teie kiri on saadetud.
          </div>
        )}

        {status === "error" && error && (
          <div className="rounded-md bg-white px-4 py-3 text-sm text-red-700 font-semibold">
            {error}
          </div>
        )}
      </div>

      <div className="mt-5 flex items-center justify-between">
        <div className="text-xs text-hall">* Kohustuslik väli</div>

        <button
          type="submit"
          disabled={!isValid || status === "sending"}
          className={`rounded-md px-6 py-3 text-sm font-semibold transition ${
            !isValid || status === "sending"
              ? "bg-pruun/30 text-hall/70 cursor-not-allowed"
              : "bg-pruun text-hall hover:opacity-90"
          }`}
        >
          {status === "sending" ? "Saadan..." : "Saada"}
        </button>
      </div>
    </form>
  );
};

export default ChatForm;
