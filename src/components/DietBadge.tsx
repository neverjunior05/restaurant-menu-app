import { dietMeta, type Diet } from "../menuData";

export function DietBadge({ diet }: { diet: Diet }) {
  const meta = dietMeta[diet];
  return (
    <span
      title={meta.label}
      className="inline-flex h-6 min-w-6 items-center justify-center rounded-full border border-stone-200 bg-stone-50 px-1.5 text-[11px] font-semibold tracking-wide text-stone-600"
    >
      {meta.short}
    </span>
  );
}
