import { menuItems } from "../menuData";

interface Props {
  cart: Record<string, number>;
  onAdd: (id: string) => void;
  onRemove: (id: string) => void;
  onClear: () => void;
}

const TAX_RATE = 0.0875;

export function OrderBuilder({ cart, onAdd, onRemove, onClear }: Props) {
  const lines = Object.entries(cart)
    .filter(([, q]) => q > 0)
    .map(([id, q]) => ({ item: menuItems.find((m) => m.id === id)!, qty: q }));

  const subtotal = lines.reduce((s, l) => s + l.item.price * l.qty, 0);
  const tax = subtotal * TAX_RATE;
  const total = subtotal + tax;
  const itemCount = lines.reduce((s, l) => s + l.qty, 0);

  return (
    <aside className="flex h-full flex-col">
      <div className="flex items-center justify-between border-b border-stone-200 pb-4">
        <div>
          <h2 className="font-serif text-xl font-semibold text-stone-900">Your Order</h2>
          <p className="mt-0.5 text-sm text-stone-400">
            {itemCount} {itemCount === 1 ? "item" : "items"}
          </p>
        </div>
        {lines.length > 0 && (
          <button
            onClick={onClear}
            className="text-xs font-medium uppercase tracking-wide text-stone-400 transition hover:text-red-500"
          >
            Clear
          </button>
        )}
      </div>

      <div className="flex-1 overflow-y-auto py-4">
        {lines.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-stone-100 text-2xl">
              🍽️
            </div>
            <p className="font-medium text-stone-600">Your table is set</p>
            <p className="mt-1 max-w-[15rem] text-sm text-stone-400">
              Add dishes from the menu to start building your order.
            </p>
          </div>
        ) : (
          <ul className="space-y-3">
            {lines.map(({ item, qty }) => (
              <li key={item.id} className="flex items-center gap-3">
                <img
                  src={item.image}
                  alt={item.name}
                  className="h-14 w-14 shrink-0 rounded-lg object-cover"
                />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold text-stone-800">{item.name}</p>
                  <div className="mt-1 flex items-center gap-2">
                    <button
                      onClick={() => onRemove(item.id)}
                      className="flex h-5 w-5 items-center justify-center rounded-full border border-stone-200 text-stone-500 transition hover:border-stone-400"
                    >
                      −
                    </button>
                    <span className="w-4 text-center text-sm font-medium">{qty}</span>
                    <button
                      onClick={() => onAdd(item.id)}
                      className="flex h-5 w-5 items-center justify-center rounded-full border border-stone-200 text-stone-500 transition hover:border-stone-400"
                    >
                      +
                    </button>
                  </div>
                </div>
                <span className="w-14 text-right text-sm font-semibold text-stone-800">
                  ${(item.price * qty).toFixed(2)}
                </span>
              </li>
            ))}
          </ul>
        )}
      </div>

      {lines.length > 0 && (
        <div className="border-t border-stone-200 pt-4">
          <div className="space-y-2 text-sm">
            <div className="flex justify-between text-stone-500">
              <span>Subtotal</span>
              <span className="tabular-nums">${subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-stone-500">
              <span>Tax (8.75%)</span>
              <span className="tabular-nums">${tax.toFixed(2)}</span>
            </div>
            <div className="mt-2 flex items-baseline justify-between border-t border-dashed border-stone-200 pt-3">
              <span className="font-serif text-lg font-semibold text-stone-900">Total</span>
              <span className="font-serif text-xl font-semibold tabular-nums text-stone-900">
                ${total.toFixed(2)}
              </span>
            </div>
          </div>
          <button className="mt-4 w-full rounded-full bg-stone-900 py-3.5 text-sm font-semibold tracking-wide text-white transition hover:bg-stone-800">
            Place Order · ${total.toFixed(2)}
          </button>
          <p className="mt-3 text-center text-xs text-stone-400">
            Estimated prep time · 25–35 min
          </p>
        </div>
      )}
    </aside>
  );
}
