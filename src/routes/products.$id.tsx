import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useState } from "react";
import { COLORS, COLOR_SWATCH, getProduct, productDescription, productDetails, relatedProducts } from "@/lib/products";

export const Route = createFileRoute("/products/$id")({
  loader: ({ params }) => {
    const product = getProduct(params.id);
    if (!product) throw notFound();
    return { product };
  },
  head: ({ loaderData }) => {
    const t = loaderData ? `${loaderData.product.name} in ${loaderData.product.color} — NOVA` : "Product unavailable — NOVA";
    const d = loaderData ? productDescription(loaderData.product) : "This NOVA product could not be found.";
    return { meta: [{ title: t }, { name: "description", content: d }, { property: "og:title", content: t }, { property: "og:description", content: d }, { property: "og:type", content: "product" }, { name: "twitter:card", content: "summary_large_image" }] };
  },
  errorComponent: () => <div className="p-20 text-center">Something went wrong. <Link to="/shop" className="underline">Back to shop</Link></div>,
  notFoundComponent: () => <div className="p-20 text-center"><h1 className="text-4xl">Product not found</h1><Link to="/shop" className="mt-6 inline-block underline">Back to shop</Link></div>,
  component: ProductPage,
});

const views = ["object-center", "object-top scale-125", "object-bottom scale-150"];

function ProductPage() {
  const { product: p } = Route.useLoaderData();
  const [view, setView] = useState(0);
  const [size, setSize] = useState<string | null>(null);
  const [color, setColor] = useState(p.color);
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  const [err, setErr] = useState(false);
  const colors = [p.color, ...COLORS.filter((c) => c !== p.color)].slice(0, 3);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-40 border-b border-border bg-background/85 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-5 md:px-10">
          <Link to="/shop" className="eyebrow hover:opacity-60">← Shop</Link>
          <Link to="/" className="font-display text-2xl tracking-[0.35em]">NOVA</Link>
          <span className="text-sm">Bag ({added ? qty : 0})</span>
        </div>
      </header>

      <section className="mx-auto grid max-w-[1440px] gap-10 px-5 py-10 md:grid-cols-[1.2fr_1fr] md:gap-16 md:px-10 md:py-16">
        <div className="flex flex-col-reverse gap-4 md:flex-row">
          <div className="flex gap-3 md:flex-col">
            {views.map((v, i) => (
              <button key={i} onClick={() => setView(i)} aria-label={`View ${i + 1}`} className={`w-20 overflow-hidden border bg-stone transition-opacity ${view === i ? "border-foreground" : "border-transparent opacity-60 hover:opacity-100"}`}>
                <img src={p.img} alt="" className={`aspect-[4/5] w-full object-cover ${v}`} />
              </button>
            ))}
          </div>
          <div className="flex-1 overflow-hidden bg-stone">
            <img key={view} src={p.img} alt={`${p.name} in ${p.color}`} className={`aspect-[4/5] w-full object-cover animate-rise ${views[view]}`} />
          </div>
        </div>

        <div className="md:sticky md:top-24 md:self-start">
          <p className="eyebrow text-muted-foreground">{p.category}{p.tag ? ` · ${p.tag}` : ""}</p>
          <h1 className="mt-3 text-4xl md:text-5xl">{p.name}</h1>
          <p className="mt-3 text-xl">${p.price}</p>
          <p className="mt-6 leading-relaxed text-muted-foreground">{productDescription(p)}</p>

          <p className="mt-8 eyebrow">Colour — <span className="text-muted-foreground">{color}</span></p>
          <div className="mt-3 flex gap-3">
            {colors.map((c) => (
              <button key={c} onClick={() => setColor(c)} aria-label={c} className={`h-9 w-9 rounded-full border-2 p-0.5 ${color === c ? "border-foreground" : "border-transparent"}`}>
                <span className="block h-full w-full rounded-full border border-border" style={{ background: COLOR_SWATCH[c] }} />
              </button>
            ))}
          </div>

          <p className="mt-8 eyebrow">Size</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {p.sizes.map((s) => (
              <button key={s} onClick={() => { setSize(s); setErr(false); }} className={`h-11 w-14 border text-sm font-semibold transition-colors ${size === s ? "border-foreground bg-foreground text-background" : "border-border hover:border-foreground"}`}>{s}</button>
            ))}
          </div>
          {err && <p className="mt-2 text-sm text-destructive">Please choose a size.</p>}

          <div className="mt-8 flex gap-3">
            <div className="flex items-center border border-border">
              <button onClick={() => setQty(Math.max(1, qty - 1))} className="h-12 w-11 hover:bg-secondary" aria-label="Decrease">−</button>
              <span className="w-8 text-center text-sm">{qty}</span>
              <button onClick={() => setQty(Math.min(10, qty + 1))} className="h-12 w-11 hover:bg-secondary" aria-label="Increase">+</button>
            </div>
            <button onClick={() => (size ? setAdded(true) : setErr(true))} className="flex-1 bg-foreground eyebrow text-background transition-opacity hover:opacity-85">
              {added ? "Added to bag ✓" : `Add to cart — $${p.price * qty}`}
            </button>
          </div>

          <div className="mt-10 divide-y divide-border border-y border-border">
            <details open className="group py-5"><summary className="cursor-pointer eyebrow">Details & fabric</summary>
              <ul className="mt-4 space-y-2 text-sm text-muted-foreground">{productDetails(p).map((d) => <li key={d}>— {d}</li>)}</ul></details>
            <details className="py-5"><summary className="cursor-pointer eyebrow">Shipping & returns</summary>
              <p className="mt-4 text-sm text-muted-foreground">Free shipping over $150. Free 30-day returns on unworn pieces.</p></details>
          </div>
        </div>
      </section>

      <section className="border-t border-border bg-secondary/50">
        <div className="mx-auto max-w-[1440px] px-5 py-20 md:px-10">
          <h2 className="mb-10 text-3xl md:text-4xl">You may also like</h2>
          <div className="grid grid-cols-2 gap-x-4 gap-y-10 md:gap-x-6 lg:grid-cols-4">
            {relatedProducts(p).map((r) => (
              <Link key={r.id} to="/products/$id" params={{ id: r.id }} className="group block">
                <div className="overflow-hidden bg-stone"><img src={r.img} alt={`${r.name} in ${r.color}`} loading="lazy" className="aspect-[4/5] w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]" /></div>
                <div className="mt-4 flex justify-between gap-2 text-sm"><div><p className="font-medium">{r.name}</p><p className="text-muted-foreground">{r.color}</p></div><p>${r.price}</p></div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
