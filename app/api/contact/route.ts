import { NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const name = String(body.name || "").trim();
    const email = String(body.email || "").trim();
    const message = String(body.message || "").trim();

    if (name.length < 2 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || message.length < 5) {
      return NextResponse.json({ error: "Ju lutem plotësoni saktë të gjitha fushat." }, { status: 400 });
    }

    if (!supabase) {
      return NextResponse.json({
        error: "Formulari është gati, por databaza nuk është lidhur ende. Konfiguroni Supabase sipas README."
      }, { status: 503 });
    }

    const { error } = await supabase.from("contact_messages").insert([{ name, email, message }]);
    if (error) {
      console.error("Supabase insert error:", error.message);
      return NextResponse.json({ error: "Mesazhi nuk u ruajt. Provoni përsëri më vonë." }, { status: 500 });
    }
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Kërkesë e pavlefshme." }, { status: 400 });
  }
}
