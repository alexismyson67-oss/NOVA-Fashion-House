import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import hero from "@/assets/hero.jpg";
import colEss from "@/assets/col-essentials.jpg";
import colOut from "@/assets/col-outerwear.jpg";
import colAct from "@/assets/col-active.jpg";
import pTee from "@/assets/p-tee.jpg";
import pCrew from "@/assets/p-crew.jpg";
import pOver from "@/assets/p-overshirt.jpg";
import pJog from "@/assets/p-jogger.jpg";
import story from "@/assets/story.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "NOVA — Premium Minimalist Clothing" },
      { name: "description", content: "Considered essentials, outerwear and performance wear from NOVA. Designed to last, made to be worn." },
      { property: "og:title", content: "NOVA — Premium Minimalist Clothing" },
      { property: "og:description", content: "Considered essentials, outerwear and performance wear from NOVA." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const collections = [
  { name: "Essentials", count: "24 pieces", img: colEss },
  { name: "Outerwear", count: "12 pieces", img: colOut },
  { name: "Performance", count: "18 pieces", img: colAct },
];

const products = [
  { name: "Heavyweight Tee", color: "Onyx", price: 48, img: pTee, tag: "Bestseller" },
  { name: "Loopback Crewneck", color: "Oatmeal", price: 110, img: pCrew, tag: "New" },
  { name: "Wool Overshirt", color: "Charcoal", price: 220, img: pOver },
  { name: "Tapered Jogger", color: "Onyx", price: 95, img: pJog, tag: "Bestseller" },
];

const nav = ["New In", "Men", "Women", "Collections", "Journal"];

function Index() {
  const [open, setOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Announcement */}
      <div className="overflow-hidden bg-ink py-2.5 text-ink-foreground">
        <div className="flex w-max animate-marquee gap-16 eyebrow">
          {Array.from({ length: 8 }).map((_, i) => (
            <span key={i} className="whitespace-nowrap">Free shipping over $150 · Winter 26 now live · Free 30-day returns</span>
          ))}
        </div>
      </div>

      {/* Nav */}
      <header className="sticky top-0 z-40 border-b border-border bg-background/85 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-5 md:px-10">
          <button className="md:hidden eyebrow" onClick={() => setOpen(!open)} aria-label="Menu">{open ? "Close" : "Menu"}</button>
          <nav className="hidden gap-8 md:flex">
            {nav.map((n) => (
              <a key={n} href="#" className="group relative text-sm text-foreground/80 transition-colors hover:text-foreground">
                {n}
                <span className="absolute -bottom-1 left-0 h-px w-0 bg-foreground transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </nav>
          <a href="/" className="absolute left-1/2 -translate-x-1/2 font-display text-2xl tracking-[0.35em]">NOVA</a>
          <div className="flex items-center gap-6 text-sm">
            <a href="#" className="hidden hover:opacity-60 md:inline">Search</a>
            <a href="#" className="hidden hover:opacity-60 md:inline">Account</a>
            <a href="#" className="hover:opacity-60">Bag (0)</a>
          </div>
        </div>
        {open && (
          <nav className="flex flex-col gap-4 border-t border-border px-5 py-6 md:hidden">
            {nav.map((n) => <a key={n} href="#" className="font-display text-2xl">{n}</a>)}
          </nav>
        )}
      </header>

      {/* Hero */}
      <section className="relative h-[88vh] min-h-[560px] overflow-hidden">
        <img src={hero} alt="Model wearing NOVA oversized black wool coat" width={1920} height={1088} className="absolute inset-0 h-full w-full object-cover object-[70%_center] scale-105 animate-[rise_1.6s_ease-out_both]" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink/60 via-ink/20 to-transparent" />
        <div className="relative mx-auto flex h-full max-w-[1440px] flex-col justify-end px-5 pb-16 text-ink-foreground md:justify-center md:px-10 md:pb-0">
          <p className="eyebrow animate-rise">Winter Collection 2026</p>
          <h1 className="mt-5 max-w-2xl text-5xl leading-[1.02] animate-rise [animation-delay:150ms] md:text-8xl">Quiet<br />by design.</h1>
          <p className="mt-6 max-w-md text-base text-ink-foreground/80 animate-rise [animation-delay:300ms]">Considered silhouettes in heavyweight wool and organic cotton. Made to be worn for years, not seasons.</p>
          <div className="mt-10 flex gap-4 animate-rise [animation-delay:450ms]">
            <Link to="/shop" className="group inline-flex items-center gap-3 bg-ink-foreground px-8 py-4 eyebrow text-ink transition-all hover:gap-5">Shop Now <span>→</span></Link>
            <a href="#collections" className="hidden items-center border border-ink-foreground/60 px-8 py-4 eyebrow transition-colors hover:bg-ink-foreground hover:text-ink sm:inline-flex">Explore</a>
          </div>
        </div>
      </section>

      {/* Collections */}
      <section id="collections" className="mx-auto max-w-[1440px] px-5 py-24 md:px-10 md:py-32">
        <div className="mb-12 flex items-end justify-between">
          <div>
            <p className="eyebrow text-muted-foreground">Featured</p>
            <h2 className="mt-3 text-4xl md:text-5xl">Collections</h2>
          </div>
          <Link to="/shop" className="hidden text-sm underline-offset-4 hover:underline md:block">View all</Link>
        </div>
        <div className="grid gap-4 md:grid-cols-3 md:gap-6">
          {collections.map((c) => (
            <Link key={c.name} to="/shop" search={{ category: c.name }} className="group relative block overflow-hidden bg-stone">
              <img src={c.img} alt={`${c.name} collection`} width={800} height={1072} loading="lazy" className="aspect-[3/4] w-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 flex items-end justify-between p-6 text-ink-foreground">
                <div>
                  <h3 className="text-3xl">{c.name}</h3>
                  <p className="mt-1 text-sm text-ink-foreground/75">{c.count}</p>
                </div>
                <span className="eyebrow translate-x-2 opacity-0 transition-all duration-500 group-hover:translate-x-0 group-hover:opacity-100">Shop →</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Best sellers */}
      <section id="best" className="border-t border-border bg-secondary/50">
        <div className="mx-auto max-w-[1440px] px-5 py-24 md:px-10 md:py-32">
          <div className="mb-12 text-center">
            <p className="eyebrow text-muted-foreground">Most loved</p>
            <h2 className="mt-3 text-4xl md:text-5xl">Best sellers</h2>
          </div>
          <div className="grid grid-cols-2 gap-x-4 gap-y-10 lg:grid-cols-4 md:gap-x-6">
            {products.map((p) => (
              <a key={p.name} href="#" className="group">
                <div className="relative overflow-hidden bg-stone">
                  <img src={p.img} alt={`${p.name} in ${p.color}`} width={800} height={1008} loading="lazy" className="aspect-[4/5] w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]" />
                  {p.tag && <span className="absolute left-3 top-3 bg-background px-2.5 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.2em]">{p.tag}</span>}
                  <span className="absolute bottom-3 left-3 right-3 translate-y-3 bg-ink py-3 text-center eyebrow text-ink-foreground opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">Quick add</span>
                </div>
                <div className="mt-4 flex justify-between gap-2 text-sm">
                  <div>
                    <p className="font-medium">{p.name}</p>
                    <p className="text-muted-foreground">{p.color}</p>
                  </div>
                  <p>${p.price}</p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Story */}
      <section className="mx-auto grid max-w-[1440px] items-center gap-12 px-5 py-24 md:grid-cols-2 md:gap-20 md:px-10 md:py-32">
        <div className="overflow-hidden">
          <img src={story} alt="Inspecting fabric swatches in the NOVA studio" width={1200} height={1408} loading="lazy" className="aspect-[5/6] w-full object-cover transition-transform duration-[1.5s] hover:scale-105" />
        </div>
        <div className="max-w-lg">
          <p className="eyebrow text-muted-foreground">Our story</p>
          <h2 className="mt-4 text-4xl leading-tight md:text-6xl">Fewer things,<br />made better.</h2>
          <p className="mt-8 leading-relaxed text-muted-foreground">NOVA began in a small Lisbon studio with one question: what would a wardrobe look like if every piece earned its place? We work with family-run mills in Portugal and Italy, choosing heavier fabrics, cleaner cuts and colours that never shout.</p>
          <div className="mt-10 grid grid-cols-3 gap-6 border-t border-border pt-8">
            {[["2019", "Founded"], ["100%", "Traceable fabric"], ["4", "Partner mills"]].map(([v, l]) => (
              <div key={l}><p className="font-display text-3xl">{v}</p><p className="mt-1 text-xs text-muted-foreground">{l}</p></div>
            ))}
          </div>
          <a href="#" className="mt-10 inline-block border-b border-foreground pb-1 eyebrow transition-opacity hover:opacity-60">Read more</a>
        </div>
      </section>

      {/* Newsletter */}
      <section className="bg-ink text-ink-foreground">
        <div className="mx-auto max-w-3xl px-5 py-24 text-center md:py-32">
          <p className="eyebrow text-ink-foreground/60">The NOVA letter</p>
          <h2 className="mt-4 text-4xl md:text-6xl">First to know.</h2>
          <p className="mx-auto mt-5 max-w-md text-ink-foreground/70">Early access to drops, studio notes and 10% off your first order.</p>
          {done ? (
            <p className="mt-10 eyebrow">Thank you — you're on the list.</p>
          ) : (
            <form onSubmit={(e) => { e.preventDefault(); if (email) setDone(true); }} className="mx-auto mt-10 flex max-w-md border-b border-ink-foreground/40 focus-within:border-ink-foreground">
              <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email address" className="flex-1 bg-transparent py-4 text-sm outline-none placeholder:text-ink-foreground/40" />
              <button className="eyebrow transition-opacity hover:opacity-60">Subscribe →</button>
            </form>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-ink text-ink-foreground">
        <div className="mx-auto max-w-[1440px] border-t border-ink-foreground/10 px-5 pb-10 pt-16 md:px-10">
          <div className="grid gap-12 md:grid-cols-5">
            <div className="md:col-span-2">
              <p className="font-display text-3xl tracking-[0.35em]">NOVA</p>
              <p className="mt-4 max-w-xs text-sm text-ink-foreground/60">Premium essentials, designed in Lisbon and made in Europe.</p>
            </div>
            {[["Shop", ["New In", "Men", "Women", "Accessories"]], ["Help", ["Shipping", "Returns", "Size guide", "Contact"]], ["Company", ["Our story", "Journal", "Stockists", "Careers"]]].map(([t, l]) => (
              <div key={t as string}>
                <p className="eyebrow text-ink-foreground/50">{t as string}</p>
                <ul className="mt-5 space-y-3 text-sm">
                  {(l as string[]).map((x) => <li key={x}><a href="#" className="text-ink-foreground/80 transition-colors hover:text-ink-foreground">{x}</a></li>)}
                </ul>
              </div>
            ))}
          </div>
          <div className="mt-16 flex flex-col justify-between gap-4 border-t border-ink-foreground/10 pt-8 text-xs text-ink-foreground/50 md:flex-row">
            <p>© 2026 NOVA Studio. All rights reserved.</p>
            <div className="flex gap-6"><a href="#">Instagram</a><a href="#">TikTok</a><a href="#">Privacy</a><a href="#">Terms</a></div>
          </div>
        </div>
      </footer>
    </div>
  );
}
