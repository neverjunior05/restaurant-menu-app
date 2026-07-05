import { useEffect, useMemo, useRef, useState } from "react";
import { categories, menuItems, dietMeta, heroImage, type Diet } from "./menuData";
import { MenuItemCard } from "./components/MenuItemCard";
import { OrderBuilder } from "./components/OrderBuilder";
import { cn } from "./utils/cn";

export default function App() {
  const [activeCat, setActiveCat] = useState<string>(categories[0].id);
  const [filters, setFilters] = useState<Diet[]>([]);
  const [cart, setCart] = useState<Record<string, number>>({ s1: 1, m1: 1 });
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const sectionRefs = useRef<Record<string, HTMLElement | null>>({});
  const isClicking = useRef(false);

  const add = (id: string) => setCart((c) => ({ ...c, [id]: (c[id] || 0) + 1 }));
  const remove = (id: string) =>
    setCart((c) => {
      const next = { ...c, [id]: (c[id] || 0) - 1 };
      if (next[id] <= 0) delete next[id];
      return next;
    });
  const clear = () => setCart({});

  const toggleFilter = (d: Diet) =>
    setFilters((f) => (f.includes(d) ? f.filter((x) => x !== d) : [...f, d]));

  const filtered = useMemo(
    () => menuItems.filter((i) => filters.every((f) => i.diets.includes(f))),
    [filters]
  );

  const grouped = useMemo(
    () =>
      categories
        .map((cat) => ({ cat, items: filtered.filter((i) => i.category === cat.id) }))
        .filter((g) => g.items.length > 0),
    [filtered]
  );

  const itemCount = Object.values(cart).reduce((s, q) => s + q, 0);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 400);
      if (isClicking.current) return;
      const navOffset = 160;
      let current = categories[0].id;
      for (const cat of categories) {
        const el = sectionRefs.current[cat.id];
        if (el && el.getBoundingClientRect().top <= navOffset) current = cat.id;
      }
      setActiveCat(current);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, [grouped.length]);

  const scrollTo = (id: string) => {
    isClicking.current = true;
    setActiveCat(id);
    const el = sectionRefs.current[id];
    if (el) window.scrollTo({ top: el.offsetTop - 110, behavior: "smooth" });
    window.setTimeout(() => (isClicking.current = false), 700);
  };

  return (
    <div className="min-h-screen bg-[#faf8f5] font-sans text-stone-900 antialiased">
      {/* Hero */}
      <header className="relative h-[70vh] min-h-[460px] w-full overflow-hidden">
        <img src={heroImage} alt="Restaurant interior" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-[#faf8f5]" />
        <div className="relative mx-auto flex h-full max-w-6xl flex-col items-center justify-center px-6 text-center text-white">
          <p className="mb-4 text-xs font-medium uppercase tracking-[0.4em] text-amber-300">
            Farm to Fire · Est. 2014
          </p>
          <h1 className="font-serif text-5xl font-semibold leading-none sm:text-7xl">Sage &amp; Ember</h1>
          <p className="mt-5 max-w-lg text-base leading-relaxed text-stone-200 sm:text-lg">
            A seasonal, wood-fired kitchen sourcing from local farms. Explore the menu and build
            your order below.
          </p>
          <button
            onClick={() => scrollTo(categories[0].id)}
            className="mt-8 rounded-full bg-white px-7 py-3 text-sm font-semibold text-stone-900 shadow-lg transition hover:bg-amber-50"
          >
            View the Menu
          </button>
        </div>
      </header>

      {/* Sticky category nav */}
      <nav
        className={cn(
          "sticky top-0 z-20 border-b transition-all duration-300",
          scrolled
            ? "border-stone-200 bg-[#faf8f5]/95 backdrop-blur-md"
            : "border-transparent bg-[#faf8f5]"
        )}
      >
        <div className="mx-auto flex max-w-7xl items-center gap-1 overflow-x-auto px-6 py-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {scrolled && (
            <span className="mr-4 hidden shrink-0 font-serif text-lg font-semibold text-stone-900 sm:block">
              Sage &amp; Ember
            </span>
          )}
          {categories.map((c) => (
            <button
              key={c.id}
              onClick={() => scrollTo(c.id)}
              className={cn(
                "relative shrink-0 rounded-full px-4 py-2 text-sm font-medium transition",
                activeCat === c.id
                  ? "bg-stone-900 text-white"
                  : "text-stone-500 hover:bg-stone-900/5 hover:text-stone-900"
              )}
            >
              {c.name}
            </button>
          ))}
        </div>
      </nav>

      <div className="mx-auto max-w-7xl gap-10 px-6 py-10 lg:flex">
        {/* Menu column */}
        <main className="flex-1">
          {/* Dietary filters */}
          <div className="mb-8 flex flex-wrap items-center gap-3">
            <span className="text-xs font-semibold uppercase tracking-wide text-stone-400">
              Dietary
            </span>
            <div className="flex flex-wrap gap-2">
              {(Object.keys(dietMeta) as Diet[]).map((d) => {
                const on = filters.includes(d);
                return (
                  <button
                    key={d}
                    onClick={() => toggleFilter(d)}
                    className={cn(
                      "inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-sm font-medium transition",
                      on
                        ? "border-stone-900 bg-stone-900 text-white"
                        : "border-stone-200 bg-white text-stone-600 hover:border-stone-400"
                    )}
                  >
                    <span className="text-[13px]">{dietMeta[d].icon}</span>
                    {dietMeta[d].label}
                  </button>
                );
              })}
            </div>
            {filters.length > 0 && (
              <button
                onClick={() => setFilters([])}
                className="text-sm font-medium text-amber-700 hover:underline"
              >
                Reset
              </button>
            )}
          </div>

          {grouped.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-stone-300 bg-white py-24 text-center">
              <div className="text-4xl">🍃</div>
              <p className="mt-3 font-medium text-stone-600">No dishes match your selection.</p>
              <button
                onClick={() => setFilters([])}
                className="mt-4 rounded-full bg-stone-900 px-5 py-2 text-sm font-medium text-white"
              >
                Clear filters
              </button>
            </div>
          ) : (
            grouped.map(({ cat, items }) => (
              <section
                key={cat.id}
                ref={(el) => {
                  sectionRefs.current[cat.id] = el;
                }}
                className="mb-14 scroll-mt-28"
              >
                <div className="mb-6 border-b border-stone-200 pb-3">
                  <div className="flex items-baseline justify-between gap-4">
                    <h2 className="font-serif text-3xl font-semibold text-stone-900">{cat.name}</h2>
                    <span className="text-sm italic text-stone-400">{cat.tagline}</span>
                  </div>
                </div>
                <div className="grid gap-6 sm:grid-cols-2">
                  {items.map((item) => (
                    <MenuItemCard
                      key={item.id}
                      item={item}
                      qty={cart[item.id] || 0}
                      onAdd={() => add(item.id)}
                      onRemove={() => remove(item.id)}
                    />
                  ))}
                </div>
              </section>
            ))
          )}
        </main>

        {/* Order builder — desktop sidebar */}
        <div className="hidden w-[22rem] shrink-0 lg:block">
          <div className="sticky top-24 max-h-[calc(100vh-7rem)] rounded-2xl border border-stone-200 bg-white p-6 shadow-sm">
            <OrderBuilder cart={cart} onAdd={add} onRemove={remove} onClear={clear} />
          </div>
        </div>
      </div>

      {/* Mobile cart bar */}
      {itemCount > 0 && !drawerOpen && (
        <button
          onClick={() => setDrawerOpen(true)}
          className="fixed bottom-4 left-1/2 z-30 flex w-[92%] max-w-md -translate-x-1/2 items-center justify-between rounded-full bg-stone-900 px-6 py-3.5 text-sm font-semibold text-white shadow-2xl lg:hidden"
        >
          <span className="flex items-center gap-2">
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-amber-500 text-xs">
              {itemCount}
            </span>
            View order
          </span>
          <span>
            $
            {menuItems
              .reduce((s, m) => s + m.price * (cart[m.id] || 0), 0)
              .toFixed(2)}{" "}
            →
          </span>
        </button>
      )}

      {/* Mobile drawer */}
      {drawerOpen && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <div className="absolute inset-0 bg-black/50" onClick={() => setDrawerOpen(false)} />
          <div className="absolute inset-x-0 bottom-0 flex max-h-[88vh] flex-col rounded-t-3xl bg-white p-6">
            <button
              onClick={() => setDrawerOpen(false)}
              className="mx-auto mb-4 block h-1.5 w-12 shrink-0 rounded-full bg-stone-300"
              aria-label="Close"
            />
            <div className="min-h-0 flex-1 overflow-y-auto">
              <OrderBuilder cart={cart} onAdd={add} onRemove={remove} onClear={clear} />
            </div>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="border-t border-stone-200 bg-white">
        <div className="mx-auto grid max-w-7xl gap-8 px-6 py-12 sm:grid-cols-3">
          <div>
            <h3 className="font-serif text-xl font-semibold text-stone-900">Sage &amp; Ember</h3>
            <p className="mt-2 text-sm leading-relaxed text-stone-500">
              Seasonal wood-fired cuisine, crafted with care from local ingredients.
            </p>
          </div>
          <div className="text-sm text-stone-500">
            <p className="font-semibold text-stone-700">Visit</p>
            <p className="mt-2">128 Cedar Lane</p>
            <p>Portland, OR 97201</p>
            <p className="mt-2">(503) 555-0142</p>
          </div>
          <div className="text-sm text-stone-500">
            <p className="font-semibold text-stone-700">Hours</p>
            <p className="mt-2">Mon–Thu · 5pm–10pm</p>
            <p>Fri–Sat · 5pm–11pm</p>
            <p>Sunday · 4pm–9pm</p>
          </div>
        </div>
        <div className="border-t border-stone-100 py-5 text-center text-xs text-stone-400">
          © 2026 Sage &amp; Ember. All rights reserved.
        </div>
      </footer>
    </div>
  );
}
