import type { MenuItem } from "../menuData";
import { DietBadge } from "./DietBadge";
import { cn } from "../utils/cn";

interface Props {
  item: MenuItem;
  qty: number;
  onAdd: () => void;
  onRemove: () => void;
}

export function MenuItemCard({ item, qty, onAdd, onRemove }: Props) {
  return (
    <div
      className={cn(
        "group flex flex-col overflow-hidden rounded-xl border bg-white transition-all duration-300",
        qty > 0
          ? "border-amber-400 shadow-[0_8px_30px_rgba(180,120,20,0.15)]"
          : "border-stone-200/80 hover:border-stone-300 hover:shadow-[0_10px_40px_rgba(0,0,0,0.08)]"
      )}
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={item.image}
          alt={item.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
        {item.popular && (
          <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full bg-white/95 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide text-amber-700 shadow-sm backdrop-blur">
            <span className="text-amber-500">★</span> Chef's Pick
          </span>
        )}
        {qty > 0 && (
          <span className="absolute right-3 top-3 flex h-7 min-w-7 items-center justify-center rounded-full bg-amber-500 px-2 text-sm font-bold text-white shadow-md">
            {qty}
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-baseline gap-3">
          <h3 className="flex-1 font-serif text-lg font-semibold leading-tight text-stone-900">
            {item.name}
          </h3>
          <span className="font-serif text-lg font-semibold text-stone-900">${item.price}</span>
        </div>
        <p className="mt-1.5 flex-1 text-sm leading-relaxed text-stone-500">{item.description}</p>

        <div className="mt-4 flex items-center justify-between gap-2">
          <div className="flex flex-wrap gap-1.5">
            {item.diets.map((d) => (
              <DietBadge key={d} diet={d} />
            ))}
          </div>

          {qty === 0 ? (
            <button
              onClick={onAdd}
              className="shrink-0 rounded-full border border-stone-900 px-4 py-1.5 text-sm font-medium text-stone-900 transition hover:bg-stone-900 hover:text-white"
            >
              Add
            </button>
          ) : (
            <div className="flex shrink-0 items-center gap-2 rounded-full bg-stone-900 p-1">
              <button
                onClick={onRemove}
                className="flex h-7 w-7 items-center justify-center rounded-full text-lg font-medium text-white transition hover:bg-white/15"
                aria-label="Remove one"
              >
                −
              </button>
              <span className="w-4 text-center text-sm font-semibold text-white">{qty}</span>
              <button
                onClick={onAdd}
                className="flex h-7 w-7 items-center justify-center rounded-full text-lg font-medium text-white transition hover:bg-white/15"
                aria-label="Add one"
              >
                +
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
