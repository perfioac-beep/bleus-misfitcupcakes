import { createFileRoute } from "@tanstack/react-router";
import heroCake from "@/assets/hero-cake.jpg";
import redVelvetOreo from "@/assets/red-velvet-oreo.jpg";
import biscotti from "@/assets/biscotti.jpg";
import moneyCake from "@/assets/money-cake.jpg";
import lemonCoconut from "@/assets/lemon-coconut.jpg";
import cheesecakeCookies from "@/assets/cheesecake-cookies.jpg";
import babyShower from "@/assets/baby-shower.jpg";
import velvetBrownie from "@/assets/velvet-brownie.jpg";
import customCakes from "@/assets/custom-cakes.jpg";
import { CartProvider, useCart } from "@/lib/cart";
import { CartDrawer } from "@/components/CartDrawer";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Bleu's Misfitcupcakes — Rule-Breaking Sweets in Miami Gardens" },
      {
        name: "description",
        content:
          "Bleu's Misfitcupcakes is a Miami Gardens bakery known for custom cakes, red velvet oreo cheesecake, biscotti and more. Pre-order online or call (786) 219-7139.",
      },
      { property: "og:title", content: "Bleu's Misfitcupcakes — Miami Gardens Bakery" },
      {
        property: "og:description",
        content:
          "Custom cakes, cheesecakes, brownies & cookies. Pre-order online for Friday delivery 2–8 PM in Miami Gardens, FL.",
      },
      { property: "og:image", content: heroCake },
      { name: "twitter:image", content: heroCake },
    ],
  }),
  component: IndexPage,
});

type Item = {
  id: string;
  img: string;
  title: string;
  tag: string;
  price: number;
  offset?: boolean;
};

const ITEMS: Item[] = [
  { id: "red-velvet-oreo", img: redVelvetOreo, title: "Red Velvet Oreo", tag: "Cheesecake", price: 38 },
  { id: "biscotti", img: biscotti, title: "Traditional Biscotti", tag: "Crispy Delight", price: 14, offset: true },
  { id: "money-cake", img: moneyCake, title: "Money Theme", tag: "Birthday Special", price: 95 },
  { id: "lemon-coconut", img: lemonCoconut, title: "Lemon Coconut", tag: "Zesty & Sweet", price: 45, offset: true },
  { id: "cheesecake-cookies", img: cheesecakeCookies, title: "Cheesecake Cookies", tag: "Soft Bake", price: 18 },
  { id: "baby-shower", img: babyShower, title: "Baby Shower", tag: "Custom Designs", price: 120, offset: true },
  { id: "velvet-brownie", img: velvetBrownie, title: "Velvet Brownie", tag: "Fudgy Fusion", price: 22 },
  { id: "custom-cakes", img: customCakes, title: "Custom Orders", tag: "Made For You", price: 85, offset: true },
];

function IndexPage() {
  return (
    <CartProvider>
      <Index />
      <CartDrawer />
    </CartProvider>
  );
}

function Index() {
  const { count, open } = useCart();
  return (
    <div className="bg-background text-foreground selection:bg-primary/20">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-background/80 backdrop-blur-md border-b border-border px-6 py-4 flex justify-between items-center">
        <a href="#top" className="font-display text-xl md:text-2xl tracking-tighter uppercase text-primary leading-none">
          Bleu's <span className="text-foreground">Misfit</span>
        </a>
        <div className="flex gap-3 md:gap-6 items-center">
          <span className="font-mono text-[10px] uppercase tracking-widest hidden md:block text-muted-foreground">
            Delivery · Fri 2PM–8PM
          </span>
          <button
            onClick={open}
            className="relative border border-foreground/20 px-4 py-2 rounded-full font-bold text-xs uppercase tracking-widest hover:border-foreground transition-colors"
          >
            Cart
            {count > 0 && (
              <span className="absolute -top-2 -right-2 bg-primary text-primary-foreground text-[10px] font-bold rounded-full w-5 h-5 flex items-center justify-center">
                {count}
              </span>
            )}
          </button>
          <a
            href="#menu"
            className="bg-primary text-primary-foreground px-5 py-2 rounded-full font-bold text-xs uppercase tracking-widest hover:ring-2 ring-offset-2 ring-primary transition-all"
          >
            Pre-Order
          </a>
        </div>
      </nav>


      {/* Hero */}
      <section
        id="top"
        className="relative min-h-[88vh] flex items-center justify-center overflow-hidden px-6 py-20"
      >
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <h1 className="font-display text-[25vw] leading-none text-foreground/[0.04] uppercase select-none tracking-tighter">
            Bleu's
          </h1>
        </div>


        <div className="relative z-10 max-w-5xl w-full grid md:grid-cols-2 gap-12 items-center">
          <div className="animate-pop [animation-delay:150ms]">
            <div className="inline-block px-3 py-1 bg-gold/15 text-foreground rounded-full text-[10px] font-bold uppercase tracking-widest mb-6">
              <span className="text-gold">●</span> Independent Miami Bakery
            </div>
            <h2 className="text-6xl md:text-8xl font-display uppercase leading-[0.9] tracking-tighter mb-6">
              Indulge in the{" "}
              <span className="text-primary font-serif italic normal-case tracking-normal">
                Unexpected
              </span>
            </h2>
            <p className="max-w-sm text-lg text-muted-foreground mb-8 leading-relaxed">
              Miami Gardens' home for rule-breaking sweets — from money-themed cakes
              to red velvet oreo cheesecakes baked with love.
            </p>
            <div className="flex flex-wrap gap-4">
              <a
                href="#menu"
                className="bg-foreground text-background px-8 py-4 rounded-full font-bold uppercase text-xs tracking-widest hover:bg-primary transition-colors"
              >
                View Menu
              </a>
              <a
                href="tel:7862197139"
                className="border border-foreground/20 px-8 py-4 rounded-full font-bold uppercase text-xs tracking-widest hover:border-foreground transition-colors"
              >
                Call (786) 219-7139
              </a>
            </div>
          </div>

          <div className="relative animate-float">
            <div className="absolute -top-6 -left-6 w-32 h-32 bg-secondary rounded-full mix-blend-multiply filter blur-2xl opacity-30 animate-pulse" />
            <div className="absolute -bottom-10 -right-2 w-40 h-40 bg-primary rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse" />
            <img
              src={heroCake}
              alt="Signature pastel and gold leaf tiered cake"
              width={1024}
              height={1280}
              className="relative w-full aspect-[4/5] object-cover rounded-2xl shadow-2xl ring-1 ring-black/5"
            />
            <div className="absolute -bottom-6 -right-6 bg-card p-4 rounded-xl shadow-xl -rotate-6 max-w-[200px] ring-1 ring-black/5">
              <div className="flex items-center gap-2 mb-1">
                <div className="text-gold text-sm tracking-tighter">★★★★<span className="opacity-30">★</span></div>
                <span className="text-[10px] font-bold">4.3 · 10 reviews</span>
              </div>
              <p className="text-[11px] italic leading-tight text-muted-foreground">
                "Best red velvet oreo cheesecake in Miami Gardens!"
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Marquee strip */}
      <div className="bg-foreground text-background py-5 overflow-hidden border-y border-foreground">
        <div className="flex gap-12 animate-marquee whitespace-nowrap font-display uppercase text-2xl tracking-tighter">
          {Array.from({ length: 2 }).map((_, i) => (
            <div key={i} className="flex gap-12 shrink-0">
              <span>Wedding Cakes</span><span className="text-primary">✦</span>
              <span>Biscotti</span><span className="text-primary">✦</span>
              <span>Cheesecake Cookies</span><span className="text-primary">✦</span>
              <span>Lemon Coconut</span><span className="text-primary">✦</span>
              <span>Baby Shower</span><span className="text-primary">✦</span>
              <span>Money Themed</span><span className="text-primary">✦</span>
              <span>Red Velvet Oreo</span><span className="text-primary">✦</span>
              <span>Velvet Brownies</span><span className="text-primary">✦</span>
            </div>
          ))}
        </div>
      </div>

      {/* Menu */}
      <section id="menu" className="px-6 py-24 bg-card">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div>
              <h3 className="font-display text-5xl md:text-6xl uppercase tracking-tighter mb-2">
                The Greatest Hits
              </h3>
              <p className="text-muted-foreground font-mono text-xs uppercase tracking-widest">
                Hand-crafted · Delivered Fridays
              </p>
            </div>
            <span className="text-8xl font-display text-secondary/15 leading-none select-none">
              08
            </span>
          </div>

          <MenuGrid />

        </div>
      </section>

      {/* Reviews */}
      <section className="px-6 py-24 bg-background">
        <div className="max-w-5xl mx-auto text-center">
          <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground mb-4">
            What People Say
          </p>
          <h3 className="font-display text-5xl md:text-7xl uppercase tracking-tighter mb-12">
            <span className="text-gold">★ 4.3</span> from real fans
          </h3>
          <div className="grid md:grid-cols-3 gap-6 text-left">
            {[
              {
                quote:
                  "The red velvet oreo cheesecake is unreal. I order one every Friday now.",
                name: "Jasmine R.",
              },
              {
                quote:
                  "Showed up to my baby shower and stole the show. Beautiful work.",
                name: "Maya L.",
              },
              {
                quote:
                  "Custom money cake for my brother's birthday was perfect — fast and gorgeous.",
                name: "Carlos D.",
              },
            ].map((r) => (
              <div
                key={r.name}
                className="bg-card rounded-2xl p-8 ring-1 ring-black/5 shadow-sm"
              >
                <div className="text-gold mb-4 tracking-tighter">★★★★★</div>
                <p className="text-base leading-relaxed mb-6">"{r.quote}"</p>
                <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                  — {r.name}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Visit / Contact */}
      <footer className="bg-foreground text-background py-20 px-6">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16">
          <div>
            <h2 className="font-display text-6xl md:text-7xl uppercase tracking-tighter leading-none mb-12">
              Freshly Baked in{" "}
              <span className="text-primary font-serif italic normal-case">Miami</span>
            </h2>
            <div className="grid grid-cols-2 gap-8 font-mono text-[11px] uppercase tracking-widest opacity-80">
              <div>
                <p className="text-primary mb-2">Address</p>
                <p className="leading-relaxed">
                  3470 NW 173rd Terrace<br />
                  Miami Gardens, FL 33056
                </p>
              </div>
              <div>
                <p className="text-primary mb-2">Contact</p>
                <p className="leading-relaxed">
                  <a href="tel:7862197139" className="hover:text-secondary">
                    (786) 219-7139
                  </a>
                  <br />
                  Open · Closes 5 PM
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white/5 p-10 md:p-12 rounded-3xl backdrop-blur-sm border border-white/10">
            <h4 className="font-bold uppercase tracking-widest text-sm mb-6">
              Weekly Delivery Slot
            </h4>
            <div className="flex justify-between items-center border-b border-white/10 pb-4 mb-4">
              <span className="text-3xl font-display uppercase tracking-tighter">
                Friday
              </span>
              <span className="bg-secondary text-foreground px-3 py-1 rounded-full text-[10px] font-bold">
                2 PM — 8 PM
              </span>
            </div>
            <p className="text-sm text-background/60 mb-8 leading-relaxed">
              Order by Thursday midnight to secure your Friday afternoon delivery.
              Limited slots available each week.
            </p>
            <a
              href="tel:7862197139"
              className="block text-center w-full bg-primary text-primary-foreground py-4 rounded-xl font-bold uppercase text-xs tracking-[0.2em] transition-transform hover:scale-[1.02]"
            >
              Reserve Your Delivery
            </a>
          </div>
        </div>

        <div className="max-w-7xl mx-auto mt-20 pt-10 border-t border-white/10 flex flex-col md:flex-row justify-between gap-4">
          <p className="text-[10px] font-mono uppercase tracking-widest opacity-40">
            Bleu's Misfitcupcakes © 2026 · Miami Gardens, FL
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-[10px] font-mono uppercase tracking-widest opacity-40 hover:opacity-100 transition-opacity">
              Instagram
            </a>
            <a href="#" className="text-[10px] font-mono uppercase tracking-widest opacity-40 hover:opacity-100 transition-opacity">
              Facebook
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}

function MenuGrid() {
  const { add, open } = useCart();
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8">
      {ITEMS.map((item, i) => (
        <div
          key={item.id}
          className={`group ${item.offset ? "md:mt-12" : ""}`}
        >
          <div className="w-full aspect-square rounded-2xl overflow-hidden mb-4 ring-1 ring-black/5 transition-transform group-hover:-translate-y-2 duration-300 relative">
            <img
              src={item.img}
              alt={item.title}
              width={600}
              height={600}
              loading="lazy"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <span className="absolute top-3 left-3 bg-background/90 backdrop-blur px-2 py-1 rounded-full text-[10px] font-bold tracking-widest">
              ${item.price}
            </span>
          </div>
          <h4 className="font-bold text-sm uppercase tracking-wider">
            {String(i + 1).padStart(2, "0")} · {item.title}
          </h4>
          <p className="text-[10px] text-muted-foreground uppercase tracking-widest mt-1 mb-3">
            {item.tag}
          </p>
          <button
            onClick={() => {
              add({ id: item.id, title: item.title, price: item.price, img: item.img });
              open();
            }}
            className="w-full bg-foreground text-background py-2 rounded-full font-bold uppercase text-[10px] tracking-widest hover:bg-primary transition-colors"
          >
            Pre-Order +
          </button>
        </div>
      ))}
    </div>
  );
}

