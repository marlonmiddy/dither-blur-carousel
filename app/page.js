import Link from "next/link";

export const metadata = {
  title: "About — Thekiso Mokhele",
  description:
    "Raised in Sebokeng, Gauteng, now based in Cape Town. Thekiso Mokhele builds visual work at the intersection of lens craft and artificial intelligence.",
};

export default function AboutPage() {
  return (
    <main className="page-scroll bg-black text-white min-h-screen">
      <nav className="fixed top-6 left-6 right-6 z-20 flex justify-between items-start">
        <Link href="/" className="block">
          <h1 className="text-2xl font-bold tracking-tight leading-none main-font">THEKISO</h1>
          <p className="text-white/50 text-xs mt-1 tracking-widest uppercase main-font">
            Mokhele — Visual Artist
          </p>
        </Link>
        <div className="flex gap-6">
          <Link href="/about" className="text-white text-sm tracking-widest uppercase main-font">
            About
          </Link>
          <Link href="/contact" className="text-white/70 hover:text-white text-sm tracking-widest uppercase transition-colors main-font">
            Contact
          </Link>
        </div>
      </nav>

      <div className="max-w-4xl mx-auto px-6 pt-32 pb-24">
        <div className="w-full aspect-[4/5] bg-neutral-900 mb-16 flex items-center justify-center">
          <div className="text-center">
            <div className="w-32 h-32 rounded-full bg-neutral-800 mx-auto mb-4 flex items-center justify-center text-4xl main-font">
              TM
            </div>
            <p className="text-white/30 text-sm">Portrait placeholder</p>
          </div>
        </div>

        <h2 className="text-4xl font-bold mb-8 leading-tight main-font">
          Raised in Sebokeng.
          <br />
          Based in Cape Town.
          <br />
          Building at the intersection
          <br />
          of lens craft and AI.
        </h2>

        <div className="space-y-6 text-lg text-white/80 leading-relaxed max-w-2xl main-font">
          <p>
            Thekiso Mokhele builds visual work at the intersection of lens craft
            and artificial intelligence. Starting out in fashion, portraiture,
            and documentary photography, he treats generative AI not as a
            shortcut, but as a darkroom and lighting studio — shooting,
            directing, and framing his own photographs first, then shaping
            texture, atmosphere, and motion into Afrofuturist and distinctly
            South African narratives.
          </p>
          <p>
            His work has reached broad audiences — including a widely shared AI
            fashion editorial responding to the Bree Street gas explosion in
            Johannesburg — while also holding space in physical galleries, with
            limited-edition AI-enhanced prints shown at WORLDART Gallery on
            Long Street in Cape Town, including <em>Guluva 1</em>, <em>Ancestral Identity</em>, and <em>Transcendence</em>.
          </p>
          <p>
            As an AI Director at Eyeris Media Productions, he creates still
            series, moving image pieces, and visual worlds designed to feel
            tactile, intentional, and culturally grounded.
          </p>
        </div>

        <h3 className="text-2xl font-bold mt-20 mb-8 main-font">Practice Areas</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[
            { title: "Hybrid Photography", desc: "Original photographs directed and shot by Thekiso, transformed through AI lighting, texture, and world-building." },
            { title: "AI Cinema & Motion", desc: "Moving-image direction, experimental visual loops, and directorial AI film work including Eyeris Media Productions." },
            { title: "Editorial & Cultural Narratives", desc: "Concept-driven visual essays and fashion/cultural series rooted in South African spaces, memory, and Afrofuturism." },
            { title: "Gallery & Editions", desc: "Fine-art and limited-edition works exhibited in physical spaces such as WORLDART Gallery in Cape Town." },
            { title: "Commercial & Direction", desc: "Campaign visuals, brand art direction, and commission work built for cultural and commercial partners." },
          ].map((cat) => (
            <div key={cat.title} className="border border-white/10 p-6 hover:border-white/30 transition-colors">
              <h4 className="font-bold text-lg mb-2 main-font">{cat.title}</h4>
              <p className="text-white/60 text-sm leading-relaxed main-font">{cat.desc}</p>
            </div>
          ))}
        </div>

        <div className="mt-20 pt-10 border-t border-white/10">
          <Link href="/contact" className="inline-block bg-white text-black px-8 py-3 font-bold tracking-widest uppercase hover:bg-white/90 transition-colors main-font">
            Commission Work
          </Link>
        </div>
      </div>
    </main>
  );
}
import Link from "next/link";

export const metadata = {
  title: "Contact — Thekiso Mokhele",
  description: "Commission work, brand partnerships, gallery enquiries, and press.",
};

export default function ContactPage() {
  return (
    <main className="page-scroll bg-black text-white min-h-screen">
      <nav className="fixed top-6 left-6 right-6 z-20 flex justify-between items-start">
        <Link href="/" className="block">
          <h1 className="text-2xl font-bold tracking-tight leading-none main-font">THEKISO</h1>
          <p className="text-white/50 text-xs mt-1 tracking-widest uppercase main-font">
            Mokhele — Visual Artist
          </p>
        </Link>
        <div className="flex gap-6">
          <Link href="/about" className="text-white/70 hover:text-white text-sm tracking-widest uppercase transition-colors main-font">
            About
          </Link>
          <Link href="/contact" className="text-white text-sm tracking-widest uppercase main-font">
            Contact
          </Link>
        </div>
      </nav>

      <div className="max-w-3xl mx-auto px-6 pt-32 pb-24">
        <h2 className="text-5xl font-bold mb-4 main-font">Get in touch.</h2>
        <p className="text-white/60 text-lg mb-16 main-font">
          Commission work, brand partnerships, gallery enquiries, and press.
        </p>

        <div className="space-y-12">
          <div>
            <h3 className="text-xs tracking-widest uppercase text-white/40 mb-2 main-font">Email</h3>
            <a href="mailto:hello@thekiso.com" className="text-2xl font-bold hover:underline main-font">
              hello@thekiso.com
            </a>
          </div>

          <div>
            <h3 className="text-xs tracking-widest uppercase text-white/40 mb-4 main-font">Follow</h3>
            <div className="flex flex-col gap-3">
              {[
                { label: "Instagram", href: "https://instagram.com/thekiso" },
                { label: "Behance", href: "https://behance.net/thekiso" },
                { label: "Vimeo", href: "https://vimeo.com/thekiso" },
              ].map(({ label, href }) => (
                <a key={label} href={href} target="_blank" rel="noopener noreferrer" className="text-white/70 hover:text-white text-lg transition-colors main-font">
                  {label}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-xs tracking-widest uppercase text-white/40 mb-2 main-font">Studio</h3>
            <p className="text-white/70 text-lg main-font">
              Cape Town, South Africa
              <br />
              <span className="text-white/40">Available for commission worldwide</span>
            </p>
          </div>

          <div className="border border-white/10 p-6">
            <h3 className="text-xs tracking-widest uppercase text-white/40 mb-3 main-font">Gallery</h3>
            <p className="text-white/70 main-font">
              Limited-edition prints available through <span className="text-white font-bold">WORLDART Gallery</span>
              <br />
              Long Street, Cape Town
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
import { notFound } from "next/navigation";
import Link from "next/link";
import { PROJECTS, CATEGORIES, findWork, findCategory } from "../../../gl/config";

export function generateStaticParams() {
  return PROJECTS.map((work) => ({ slug: work.slug }));
}

export function generateMetadata({ params }) {
  const work = findWork(params.slug);
  if (!work) return { title: "Not Found" };
  return {
    title: `${work.title} — Thekiso Mokhele`,
    description: work.description,
  };
}

export default function WorkPage({ params }) {
  const work = findWork(params.slug);
  if (!work) notFound();

  const category = findCategory(work.category);
  const workIndex = PROJECTS.findIndex((p) => p.slug === params.slug);
  const nextWork = PROJECTS[(workIndex + 1) % PROJECTS.length];
  const prevWork = PROJECTS[(workIndex - 1 + PROJECTS.length) % PROJECTS.length];

  return (
    <main className="page-scroll bg-black text-white min-h-screen">
      <nav className="fixed top-6 left-6 right-6 z-20 flex justify-between items-start mix-blend-difference">
        <Link href="/" className="block">
          <h1 className="text-2xl font-bold tracking-tight leading-none main-font">THEKISO</h1>
        </Link>
        <div className="flex gap-6">
          <Link href="/about" className="text-white/70 hover:text-white text-sm tracking-widest uppercase transition-colors main-font">
            About
          </Link>
          <Link href="/contact" className="text-white/70 hover:text-white text-sm tracking-widest uppercase transition-colors main-font">
            Contact
          </Link>
        </div>
      </nav>

      <div className="fixed bottom-6 left-6 z-20">
        <Link href="/" className="text-white/50 hover:text-white text-sm tracking-widest uppercase transition-colors main-font">
          All Work
        </Link>
      </div>

      <div className="fixed bottom-6 right-6 z-20 flex gap-6">
        <Link href={`/work/${prevWork.slug}`} className="text-white/50 hover:text-white text-sm tracking-widest uppercase transition-colors main-font">
          Prev
        </Link>
        <Link href={`/work/${nextWork.slug}`} className="text-white/50 hover:text-white text-sm tracking-widest uppercase transition-colors main-font">
          Next
        </Link>
      </div>

      <div className="max-w-6xl mx-auto px-6 pt-32 pb-32">
        <p className="text-white/40 text-xs tracking-widest uppercase mb-4 main-font">
          <Link href={`/category/${category?.slug}`} className="hover:text-white transition-colors">
            {category?.title}
          </Link>
        </p>

        <h2 className="text-5xl font-bold mb-4 leading-tight main-font">{work.title}</h2>

        <div className="flex flex-wrap gap-6 mb-16 text-sm text-white/50 main-font">
          <span>{work.year}</span>
          <span>{work.medium}</span>
          {work.location && <span>{work.location}</span>}
        </div>

        <div className="w-full aspect-[16/9] bg-neutral-900 mb-4 flex items-center justify-center">
          <p className="text-white/20 text-sm main-font">Hero image placeholder</p>
        </div>
        <p className="text-white/30 text-xs mb-16 main-font">
          {work.title} — cover image. Replace with final artwork.
        </p>

        <div className="max-w-2xl mb-20">
          <p className="text-lg text-white/80 leading-relaxed main-font">{work.description}</p>
        </div>

        {work.gallery && work.gallery.length > 0 && (
          <>
            <h3 className="text-xs tracking-widest uppercase text-white/40 mb-6 main-font">Gallery</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-20">
              {work.gallery.map((item, i) => (
                <div key={item} className={`bg-neutral-900 flex items-center justify-center ${i === 0 ? "aspect-[16/9] md:col-span-2" : "aspect-square"}`}>
                  <p className="text-white/20 text-sm main-font">Image {i + 1} placeholder</p>
                </div>
              ))}
            </div>
          </>
        )}

        <div className="border-t border-white/10 pt-10">
          <p className="text-white/50 mb-4 main-font">Interested in commissioning something like this?</p>
          <Link href="/contact" className="inline-block bg-white text-black px-8 py-3 font-bold tracking-widest uppercase hover:bg-white/90 transition-colors main-font">
            Get in Touch
          </Link>
        </div>
      </div>
    </main>

  );
}
import { notFound } from "next/navigation";
import Link from "next/link";
import { CATEGORIES, findCategory } from "../../../gl/config";

export function generateStaticParams() {
  return CATEGORIES.map((cat) => ({ slug: cat.slug }));
}

export function generateMetadata({ params }) {
  const cat = findCategory(params.slug);
  if (!cat) return { title: "Not Found" };
  return {
    title: `${cat.title} — Thekiso Mokhele`,
    description: cat.description,
  };
}

export default function CategoryPage({ params }) {
  const category = findCategory(params.slug);
  if (!category) notFound();

  return (
    <main className="page-scroll bg-black text-white min-h-screen">
      <nav className="fixed top-6 left-6 right-6 z-20 flex justify-between items-start">
        <Link href="/" className="block">
          <h1 className="text-2xl font-bold tracking-tight leading-none main-font">THEKISO</h1>
          <p className="text-white/50 text-xs mt-1 tracking-widest uppercase main-font">
            Mokhele — Visual Artist
          </p>
        </Link>
        <div className="flex gap-6">
          <Link href="/about" className="text-white/70 hover:text-white text-sm tracking-widest uppercase transition-colors main-font">
            About
          </Link>
          <Link href="/contact" className="text-white/70 hover:text-white text-sm tracking-widest uppercase transition-colors main-font">
            Contact
          </Link>
        </div>
      </nav>

      <div className="max-w-6xl mx-auto px-6 pt-32 pb-24">
        <p className="text-white/40 text-xs tracking-widest uppercase mb-4 main-font">
          <Link href="/" className="hover:text-white transition-colors">All Work</Link>
        </p>

        <h2 className="text-5xl font-bold mb-4 main-font">{category.title}</h2>
        <p className="text-white/60 text-lg max-w-2xl mb-16 main-font">{category.description}</p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {category.works.map((work) => (
            <Link key={work.slug} href={`/work/${work.slug}`} className="group block">
              <div className="w-full aspect-[4/3] bg-neutral-900 mb-4 flex items-center justify-center overflow-hidden">
                <p className="text-white/20 text-sm group-hover:text-white/40 transition-colors main-font">
                  Cover placeholder
                </p>
              </div>
              <h3 className="font-bold text-lg group-hover:underline main-font">{work.title}</h3>
              <p className="text-white/40 text-sm mt-1 main-font">{work.year} — {work.medium}</p>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}

