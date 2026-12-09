"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { PROJECTS, CATEGORIES } from "../gl/config";

export default function Carousel() {
  const canvasRef = useRef(null);
  const [active, setActive] = useState(0);
  const router = useRouter();

  useEffect(() => {
    let dispose;
    let cancelled = false;

    import("../gl/scene.js").then(({ createCarousel }) => {
      if (cancelled) return;
      dispose = createCarousel(canvasRef.current, {
        onActiveChange: (index) => setActive(index % PROJECTS.length),
        onCardClick: (index) => {
          const work = PROJECTS[index];
          if (work) {
            setTimeout(() => {
              router.push(`/work/${work.slug}`);
            }, 350);
          }
        },
      });
    });

    return () => {
      cancelled = true;
      dispose?.();
    };
  }, [router]);

  const activeWork = PROJECTS[active];
  const activeCategory = activeWork
    ? CATEGORIES.find((c) => c.slug === activeWork.category)
    : null;

  return (
    <div>
      <canvas ref={canvasRef} className="fixed inset-0 h-full w-full" />

      <div className="fixed top-6 left-6 z-10">
        <Link href="/" className="block">
          <h1 className="text-white text-2xl font-bold tracking-tight leading-none main-font">
            THEKISO
          </h1>
          <p className="text-white/50 text-xs mt-1 tracking-widest uppercase main-font">
            Mokhele — Visual Artist
          </p>
        </Link>
      </div>

      <nav className="fixed top-6 right-6 z-10 flex gap-6">
        {[
          { href: "/about", label: "About" },
          { href: "/contact", label: "Contact" },
        ].map(({ href, label }) => (
          <Link
            key={href}
            href={href}
            className="text-white/70 hover:text-white text-sm tracking-widest uppercase transition-colors main-font"
          >
            {label}
          </Link>
        ))}
      </nav>

      {activeWork && (
        <div className="fixed bottom-8 left-6 z-10 max-w-xs">
          <p className="text-white/40 text-xs tracking-widest uppercase mb-1 main-font">
            {activeCategory?.title}
          </p>
          <Link
            href={`/work/${activeWork.slug}`}
            className="text-white text-xl font-bold hover:underline main-font"
          >
            {activeWork.title}
          </Link>
          <p className="text-white/40 text-xs mt-1">Click to view project</p>
        </div>
      )}

      <div className="fixed bottom-2 right-0 w-72 font-medium z-10 main-font">
        {PROJECTS.map((work, index) => (
          <Link
            key={work.slug}
            href={`/work/${work.slug}`}
            className={`block px-2 py-0.5 text-sm/[1] transition-colors ${
              index === active
                ? "bg-white text-black"
                : "text-white/50 hover:text-white"
            }`}
          >
            {work.title}
          </Link>
        ))}
      </div>
    </div>
  );
}
