"use client";
import { useState } from "react";

export default function ContactForm() {
  const [status, setStatus] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(formData: FormData) {
    setBusy(true);
    setStatus("");
    const payload = {
      name: String(formData.get("name") || ""),
      email: String(formData.get("email") || ""),
      message: String(formData.get("message") || "")
    };
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Dërgimi dështoi.");
      setStatus("Mesazhi u dërgua me sukses. Faleminderit!");
      (document.getElementById("contact-form") as HTMLFormElement)?.reset();
    } catch (error) {
      setStatus(error instanceof Error ? error.message : "Ndodhi një gabim.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <form id="contact-form" action={submit} className="contact-form">
      <label>Emri<input name="name" required minLength={2} placeholder="Emri juaj" /></label>
      <label>Email<input name="email" type="email" required placeholder="email@example.com" /></label>
      <label>Mesazhi<textarea name="message" required minLength={5} rows={5} placeholder="Shkruani mesazhin..." /></label>
      <button className="button primary" disabled={busy}>{busy ? "Duke dërguar..." : "Dërgo mesazhin"}</button>
      {status && <p className="form-status" role="status">{status}</p>}
    </form>
  );
}
