
"use client";

import { useState } from "react";
import { BookOpen, PlayCircle, Video, FileText } from "lucide-react";

export default function DetyratTIK() {
  const [selectedVideo, setSelectedVideo] = useState<string | null>(null);

  const materials = [
    {
      title: "Menaxhimi i ankesave të prindërve",
      description:
        "Ligjëratë mbi komunikimin profesional me prindërit dhe menaxhimin konstruktiv të ankesave.",
      category: "Video-ligjëratë",
      video: "",
    },
  ];

  return (
    <main className="min-h-screen bg-[#071426] px-6 py-16 text-white">
      <div className="mx-auto max-w-6xl">

        <p className="mb-4 text-sm uppercase tracking-widest text-blue-400">
          Portfolio / TIK
        </p>

        <h1 className="mb-5 text-4xl font-bold md:text-5xl">
          Detyrat dhe <span className="text-blue-400">ligjëratat</span>
        </h1>

        <p className="mb-12 max-w-2xl leading-7 text-gray-300">
          Në këtë hapësirë prezantohen materialet, videot,
          prezantimet dhe detyrat e realizuara gjatë lëndës TIK.
        </p>

        <div className="grid gap-7 md:grid-cols-2">
          {materials.map((item, index) => (
            <article
              key={index}
              className="rounded-2xl border border-blue-900 bg-[#0d2038] p-6"
            >
              <div className="mb-5 flex items-center gap-3 text-blue-400">
                <Video size={28} />
                <span>{item.category}</span>
              </div>

              <h2 className="mb-3 text-2xl font-semibold">
                {item.title}
              </h2>

              <p className="mb-6 leading-7 text-gray-300">
                {item.description}
              </p>

              <button
                onClick={() => setSelectedVideo(item.title)}
                className="flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 font-semibold hover:bg-blue-500"
              >
                <PlayCircle size={20} />
                Shiko ligjëratën
              </button>

              {selectedVideo === item.title && (
                <div className="mt-5 rounded-xl border border-blue-800 p-4">
                  <p className="text-sm text-blue-300">
                    Videoja do të shfaqet këtu pasi ta ngarkojmë.
                  </p>
                </div>
              )}
            </article>
          ))}
        </div>

        <div className="mt-14 rounded-2xl border border-blue-900 p-7">
          <BookOpen size={35} className="mb-4 text-blue-400" />
          <h2 className="mb-3 text-2xl font-bold">
            Materialet e mia akademike
          </h2>
          <p className="text-gray-300">
            Kjo hapësirë do të pasurohet vazhdimisht me
            punime, prezantime dhe materiale të reja.
          </p>
        </div>

      </div>
    </main>
  );
}
