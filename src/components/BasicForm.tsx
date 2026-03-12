import React, { useMemo, useState } from "react";

type Status = "idle" | "sending" | "success" | "error";

export default function BasicForm() {
  const [fullName, setFullName] = useState("");
  const [company, setCompany] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  const isValid = useMemo(() => {
    // Minimal validation, keeps form simple but avoids empty submits
    const emailOk = /\S+@\S+\.\S+/.test(email.trim());
    return (
      fullName.trim().length >= 2 &&
      emailOk &&
      message.trim().length >= 5
    );
  }, [fullName, email, message]);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    e.stopPropagation();

    setError("");
    setStatus("sending");

    try {
      const formData = new FormData();
      formData.append("fullName", fullName);
      formData.append("company", company);
      formData.append("phone", phone);
      formData.append("email", email);
      formData.append("message", message);

      const res = await fetch("https://formcarry.com/s/IQqPB53J_5h", {
        method: "POST",
        headers: { Accept: "application/json" },
        body: formData,
      });

      const json = await res.json();

      if (json?.code === 200) {
        setStatus("success");
        setFullName("");
        setCompany("");
        setPhone("");
        setEmail("");
        setMessage("");
        setError("");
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

  return (
    <form
      onSubmit={onSubmit}
      className="w-full max-w-2xl mx-auto bg-hall rounded-lg border border-slate-200 p-6 md:p-8"
    >
      <div className="mb-6">
        <h3 className="text-2xl font-bold text-dgreen">VÕTA ÜHENDUST</h3>
        <p className="mt-1 text-sm text-pruun">
          Kirjuta meile ja vastame esimesel võimalusel.
        </p>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Full name */}
        <div>
          <label htmlFor="fullName" className="block text-sm font-medium text-dgreen mb-2">
            Ees- ja perekonnanimi <span className="text-slate-500">*</span>
          </label>
          <input
            id="fullName"
            type="text"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="Nt. Mari Maasikas"
            autoComplete="name"
            className="w-full rounded-md border border-slate-300 bg-white px-4 py-3 text-slate-900 placeholder:text-slate-400
                       focus:outline-none focus:ring-2 focus:ring-dpruun focus:border-dpruun"
          />
        </div>

        {/* Company */}
        <div>
          <label htmlFor="company" className="block text-sm font-medium text-dgreen mb-2">
            Firma nimi
          </label>
          <input
            id="company"
            type="text"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            placeholder="Ettevõte OÜ"
            autoComplete="organization"
            className="w-full rounded-md border border-slate-300 bg-white px-4 py-3 text-slate-900 placeholder:text-slate-400
                       focus:outline-none focus:ring-2 focus:ring-dpruun focus:border-dpruun"
          />
        </div>

        {/* Email */}
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-dgreen mb-2">
            E-posti aadress <span className="text-slate-500">*</span>
          </label>
          <input
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="nimi@ettevotenimi.ee"
            autoComplete="email"
            className="w-full rounded-md border border-slate-300 bg-white px-4 py-3 text-slate-900 placeholder:text-slate-400
                       focus:outline-none focus:ring-2 focus:ring-dpruun focus:border-dpruun"
          />
        </div>

        {/* Phone */}
        <div>
          <label htmlFor="phone" className="block text-sm font-medium text-dgreen mb-2">
            Telefon
          </label>
          <input
            id="phone"
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+372 ..."
            autoComplete="tel"
            className="w-full rounded-md border border-slate-300 bg-white px-4 py-3 text-slate-900 placeholder:text-slate-400
                       focus:outline-none focus:ring-2 focus:ring-dpruun focus:border-dpruun"
          />
        </div>

        {/* Message full width */}
        <div className="md:col-span-2">
          <label htmlFor="message" className="block text-sm font-medium text-dgreen mb-2">
            Sõnum <span className="text-slate-500">*</span>
          </label>
          <textarea
            id="message"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Kirjelda lühidalt, mida vajad (kogus, mõõdud, tarne, jne)."
            rows={6}
            className="w-full rounded-md border border-slate-300 bg-white px-4 py-3 text-slate-900 placeholder:text-slate-400
                       focus:outline-none focus:ring-2 focus:ring-dpruun focus:border-dpruun"
          />
        </div>
      </div>

      {/* Status messages */}
      <div className="mt-4">
        {status === "success" && (
          <div className="rounded-md border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-800">
            Aitäh! Teie kiri on saadetud.
          </div>
        )}
        {status === "error" && error && (
          <div className="rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            {error}
          </div>
        )}
      </div>

      {/* Actions */}
      <div className="mt-6 flex items-center justify-between gap-4">
        <p className="text-xs text-slate-600">
          <span className="text-slate-500">*</span> Kohustuslik väli
        </p>

        <button
          type="submit"
          disabled={!isValid || status === "sending"}
          className={`inline-flex items-center justify-center rounded-md px-6 py-3 text-sm font-semibold transition-all
            ${!isValid || status === "sending"
              ? "bg-pruun text-hall cursor-not-allowed"
              : "bg-pruun text-hall hover:bg-dpruun"}
          `}
        >
          {status === "sending" ? "Saadan..." : "Saada"}
        </button>
      </div>
    </form>
  );
}
