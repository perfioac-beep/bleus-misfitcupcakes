import { useState } from "react";
import { useCart } from "@/lib/cart";

export function CartDrawer() {
  const { items, isOpen, close, setQty, remove, total, clear } = useCart();
  const [placed, setPlaced] = useState<null | { name: string; date: string }>(null);
  const [form, setForm] = useState({ name: "", phone: "", date: "", notes: "" });

  if (!isOpen) return null;

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.phone || !form.date || items.length === 0) return;
    setPlaced({ name: form.name, date: form.date });
    clear();
  };

  return (
    <div className="fixed inset-0 z-[100]">
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={close}
      />
      <aside className="absolute right-0 top-0 h-full w-full max-w-md bg-background shadow-2xl flex flex-col">
        <div className="flex items-center justify-between p-6 border-b border-border">
          <h3 className="font-display uppercase text-2xl tracking-tighter">
            Pre-Order Cart
          </h3>
          <button
            onClick={() => {
              setPlaced(null);
              close();
            }}
            className="text-2xl leading-none hover:text-primary"
            aria-label="Close cart"
          >
            ×
          </button>
        </div>

        {placed ? (
          <div className="flex-1 flex flex-col items-center justify-center p-8 text-center">
            <div className="text-5xl mb-4">🎂</div>
            <h4 className="font-display text-3xl uppercase tracking-tighter mb-2">
              Pre-Order Received
            </h4>
            <p className="text-muted-foreground text-sm mb-6">
              Thanks {placed.name}! We'll call you to confirm your pickup/delivery
              for {placed.date}.
            </p>
            <button
              onClick={() => {
                setPlaced(null);
                close();
              }}
              className="bg-primary text-primary-foreground px-6 py-3 rounded-full font-bold uppercase text-xs tracking-widest"
            >
              Keep Browsing
            </button>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {items.length === 0 ? (
                <p className="text-muted-foreground text-sm text-center py-12">
                  Your pre-order cart is empty. Add some sweets!
                </p>
              ) : (
                items.map((it) => (
                  <div key={it.id} className="flex gap-4 items-center">
                    <img
                      src={it.img}
                      alt={it.title}
                      className="w-16 h-16 rounded-lg object-cover ring-1 ring-black/5"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="font-bold text-sm truncate">{it.title}</p>
                      <p className="text-xs text-muted-foreground">
                        ${it.price.toFixed(2)} ea
                      </p>
                      <div className="flex items-center gap-2 mt-1">
                        <button
                          onClick={() => setQty(it.id, it.qty - 1)}
                          className="w-6 h-6 rounded-full border border-border text-xs"
                        >
                          −
                        </button>
                        <span className="text-xs w-6 text-center">{it.qty}</span>
                        <button
                          onClick={() => setQty(it.id, it.qty + 1)}
                          className="w-6 h-6 rounded-full border border-border text-xs"
                        >
                          +
                        </button>
                      </div>
                    </div>
                    <button
                      onClick={() => remove(it.id)}
                      className="text-[10px] uppercase tracking-widest text-muted-foreground hover:text-primary"
                    >
                      Remove
                    </button>
                  </div>
                ))
              )}
            </div>

            {items.length > 0 && (
              <form onSubmit={submit} className="border-t border-border p-6 space-y-3">
                <div className="flex justify-between font-bold mb-2">
                  <span className="font-mono text-xs uppercase tracking-widest">
                    Estimated Total
                  </span>
                  <span className="font-display text-2xl tracking-tighter">
                    ${total.toFixed(2)}
                  </span>
                </div>
                <input
                  required
                  placeholder="Your name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full px-4 py-2 rounded-lg border border-border bg-card text-sm"
                />
                <input
                  required
                  type="tel"
                  placeholder="Phone number"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  className="w-full px-4 py-2 rounded-lg border border-border bg-card text-sm"
                />
                <input
                  required
                  type="date"
                  value={form.date}
                  onChange={(e) => setForm({ ...form, date: e.target.value })}
                  className="w-full px-4 py-2 rounded-lg border border-border bg-card text-sm"
                />
                <textarea
                  placeholder="Special requests (flavors, colors, theme...)"
                  value={form.notes}
                  onChange={(e) => setForm({ ...form, notes: e.target.value })}
                  rows={2}
                  className="w-full px-4 py-2 rounded-lg border border-border bg-card text-sm resize-none"
                />
                <button
                  type="submit"
                  className="block text-center w-full bg-primary text-primary-foreground py-3 rounded-xl font-bold uppercase text-xs tracking-[0.2em]"
                >
                  Place Pre-Order
                </button>
                <p className="text-[10px] text-muted-foreground text-center">
                  No payment now — we'll confirm by phone.
                </p>
              </form>
            )}
          </>
        )}
      </aside>
    </div>
  );
}
