import Link from "next/link";

export default function AdminPage() {
  return (
    <main className="container section">
      <Link href="/" className="back-link">← Kthehu në portfolio</Link>
      <span className="eyebrow">ADMIN AREA</span>
      <h1>Paneli administrativ</h1>
      <p className="lead">Kjo është faqe demonstrative për strukturën e panelit. Para publikimit, aktivizo autentikimin Supabase dhe mbroje këtë rrugë me role administratori.</p>
      <div className="grid two">
        <article className="card"><h3>Projektet</h3><p>Menaxhimi i projekteve do të lidhet me tabelën <code>projects</code>.</p></article>
        <article className="card"><h3>Mesazhet</h3><p>Mesazhet e formularit ruhen në tabelën <code>contact_messages</code> pasi të konfigurohet Supabase.</p></article>
      </div>
      <div className="notice"><strong>Siguria:</strong> Mos publiko këtë panel si zonë private pa autentikim dhe rregulla RLS. Udhëzimet janë në README.</div>
    </main>
  );
}
