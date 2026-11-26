import { createFileRoute, Link } from "@tanstack/react-router";
import { CATEGORIES, SIZES, filterProducts, products } from "@/lib/products";

type Search = { category?: string | undefined; sort?: string | undefined; size?: string | undefined };

export const Route = createFileRoute("/shop")({
  validateSearch: (s: Record<string, unknown>): Search => {
    const out: Search = {};
    if (typeof s["category"] === "string") out.category = s["category"];
    if (typeof s["sort"] === "string") out.sort = s["sort"];
    if (typeof s["size"] === "string") out.size = s["size"];
    return out;
  },
  head: () => ({
    meta: [
      { title: "Shop All — NOVA" },
      { name: "description", content: "Browse NOVA essentials, outerwear and performance wear. Filter by size and sort by price." },
      { property: "og:title", content: "Shop All — NOVA" },
      { property: "og:description", content: "Browse the full NOVA collection." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Shop,
});

const sorts = [["featured", "Featured"], ["newest", "Newest"], ["price-asc", "Price: low to high"], ["price-desc", "Price: high to low"]];

function Shop() {
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const list = filterProducts(products, search);
  const pill = (active: boolean) =>
    `border px-4 py-2 eyebrow transition-colors ${active ? "border-foreground bg-foreground text-background" : "border-border hover:border-foreground"}`;

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-40 border-b border-border bg-background/85 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-5 md:px-10">
          <Link to="/" className="eyebrow hover:opacity-60">← Home</Link>
          <Link to="/" className="font-display text-2xl tracking-[0.35em]">NOVA</Link>
          <span className="text-sm">Bag (0)</span>
        </div>
      </header>

      <section className="mx-auto max-w-[1440px] px-5 pb-10 pt-16 md:px-10 md:pt-24">
        <p className="eyebrow text-muted-foreground animate-rise">Winter 26</p>
        <h1 className="mt-3 text-5xl animate-rise md:text-7xl">{search.category ?? "Shop all"}</h1>
      </section>

      <div className="mx-auto max-w-[1440px] border-y border-border px-5 py-5 md:px-10">
        <div className="flex flex-wrap gap-2">
          <Link to="/shop" search={(p) => ({ ...p, category: undefined })} className={pill(!search.category)}>All</Link>
          {CATEGORIES.map((c) => (
            <Link key={c} to="/shop" search={(p) => ({ ...p, category: c })} className={pill(search.category === c)}>{c}</Link>
          ))}
        </div>
        <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="mr-2 eyebrow text-muted-foreground">Size</span>
            {SIZES.map((s) => (
              <button key={s} onClick={() => navigate({ search: (p) => ({ ...p, size: p.size === s ? undefined : s }) })} className={`h-9 w-11 border text-xs font-semibold transition-colors ${search.size === s ? "border-foreground bg-foreground text-background" : "border-border hover:border-foreground"}`}>{s}</button>
            ))}
          </div>
          <label className="flex items-center gap-3 text-sm">
            <span className="eyebrow text-muted-foreground">Sort</span>
            <select value={search.sort ?? "featured"} onChange={(e) => navigate({ search: (p) => ({ ...p, sort: e.target.value === "featured" ? undefined : e.target.value }) })} className="border border-border bg-background px-3 py-2 outline-none">
              {sorts.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
            </select>
          </label>
        </div>
      </div>

      <section className="mx-auto max-w-[1440px] px-5 py-12 md:px-10 md:py-16">
        <p className="mb-8 text-sm text-muted-foreground">{list.length} {list.length === 1 ? "piece" : "pieces"}</p>
        {list.length === 0 ? (
          <p className="py-24 text-center text-muted-foreground">Nothing matches these filters yet.</p>
        ) : (
          <div className="grid grid-cols-2 gap-x-4 gap-y-10 md:gap-x-6 lg:grid-cols-4">
            {list.map((p) => (
              <Link key={p.id} to="/products/$id" params={{ id: p.id }} className="group block animate-rise">
                <div className="relative overflow-hidden bg-stone">
                  <img src={p.img} alt={`${p.name} in ${p.color}`} loading="lazy" className="aspect-[4/5] w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]" />
                  {p.tag && <span className="absolute left-3 top-3 bg-background px-2.5 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.2em]">{p.tag}</span>}
                  <div className="absolute bottom-3 left-3 right-3 flex translate-y-3 justify-center gap-1 bg-background/95 py-2 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                    {p.sizes.map((s) => <span key={s} className="px-1.5 text-xs font-semibold">{s}</span>)}
                  </div>
                </div>
                <div className="mt-4 flex justify-between gap-2 text-sm">
                  <div><p className="font-medium">{p.name}</p><p className="text-muted-foreground">{p.color}</p></div>
                  <p>${p.price}</p>
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
