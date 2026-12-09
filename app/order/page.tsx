"use client";

import { useEffect, useRef, useState } from "react";
import { MEDICINES, Medicine } from "./medicines";

type CartItem = { id: number; name: string; price: number; qty: number };

const CATEGORIES = [
  "All",
  "Pain & Inflammation",
  "Infections & Immunity",
  "Heart, Blood & Breathing",
  "Digestion & Hormones",
  "Brain & Mental Health",
  "Rare & Orphan Drugs",
] as const;

function FadeInCard({
  children,
  delay = 0,
}: {
  children: React.ReactNode;
  delay?: number;
}) {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(el);
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-700 ease-out ${
        isVisible ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
      }`}
    >
      {children}
    </div>
  );
}

export default function Home() {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [practiceNumber, setPracticeNumber] = useState("");
  const [deliveryAddress, setDeliveryAddress] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("card");
  const [orderSubmitted, setOrderSubmitted] = useState(false);

  const filteredMeds = MEDICINES.filter((m) => {
    const matchesSearch =
      m.name.toLowerCase().includes(search.toLowerCase()) ||
      m.category.toLowerCase().includes(search.toLowerCase());
    const matchesCategory =
      selectedCategory === "All" || m.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const groupedCategories = CATEGORIES.filter((cat) => cat !== "All")
    .map((category) => ({
      category,
      items: filteredMeds.filter((m) => m.category === category),
    }))
    .filter((group) => group.items.length > 0);

  const addToCart = (med: Medicine) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === med.id);
      if (existing) {
        return prev.map((item) =>
          item.id === med.id ? { ...item, qty: item.qty + 1 } : item
        );
      }
      return [...prev, { id: med.id, name: med.name, price: med.price, qty: 1 }];
    });
  };

  const updateQty = (id: number, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.id === id ? { ...item, qty: Math.max(0, item.qty + delta) } : item
        )
        .filter((item) => item.qty > 0)
    );
  };

  const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setOrderSubmitted(true);
    setTimeout(() => {
      setOrderSubmitted(false);
      setIsCheckoutOpen(false);
      setCart([]);
      setPracticeNumber("");
      setDeliveryAddress("");
    }, 2500);
  };
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
          <div>
            <h1 className="text-xl font-bold text-teal-800">MediSuppi Portal</h1>
            <p className="text-xs text-slate-500">
              Wholesale Ordering for Verified Practitioners • {MEDICINES.length} Items in Stock
            </p>
          </div>
          <button
            onClick={() => setIsCheckoutOpen(true)}
            className="rounded-lg bg-teal-700 px-4 py-2 text-sm font-medium text-white shadow-sm transition hover:bg-teal-800"
          >
            View Cart: {totalItems} items (M{" "}
            {totalPrice.toLocaleString("en-US", {
              minimumFractionDigits: 2,
              maximumFractionDigits: 2,
            })}
            )
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-6 py-8">
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search medicine by name or category..."
          className="mb-4 w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm shadow-xs outline-none focus:border-teal-600 focus:ring-2 focus:ring-teal-600/20"
        />

        <div className="mb-8 flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition ${
                selectedCategory === cat
                  ? "bg-teal-700 text-white"
                  : "border border-slate-300 bg-white text-slate-700 hover:bg-slate-100"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {groupedCategories.length === 0 ? (
          <p className="py-12 text-center text-sm text-slate-500">
            No medicines match &ldquo;{search}&rdquo;.
          </p>
        ) : (
          <div className="space-y-12">
            {groupedCategories.map(({ category, items }) => {
              const isRare = category === "Rare & Orphan Drugs";

              return (
                <section
                  key={category}
                  className={
                    isRare
                      ? "rounded-2xl border border-amber-300/80 bg-amber-50/50 p-6"
                      : ""
                  }
                >
                  <div className="mb-4 flex items-center justify-between">
                    <div>
                      <h2 className="text-lg font-bold text-slate-800">{category}</h2>
                      {isRare && (
                        <p className="text-xs text-amber-800">
                          Dedicated Specialist & Orphan Biologics Supply
                        </p>
                      )}
                    </div>
                    <span className="rounded-full bg-slate-200/70 px-2.5 py-0.5 text-xs font-medium text-slate-600">
                      {items.length} {items.length === 1 ? "item" : "items"}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                    {items.map((med, index) => {
                      const inStock = med.stock > 0;

                      return (
                        <FadeInCard key={med.id} delay={(index % 2) * 80}>
                          <div
                            className={`flex h-full flex-col justify-between rounded-xl border p-4 shadow-xs transition hover:shadow-md ${
                              isRare
                                ? "border-amber-300 bg-white"
                                : "border-slate-300 bg-white"
                            }`}
                          >
                            <div className="flex items-start justify-between gap-4">
                              <div>
                                <h3 className="font-bold text-slate-900">{med.name}</h3>
                                <p className="text-xs text-slate-500">{med.pack}</p>
                                <p
                                  className={`mt-1 text-xs font-medium ${
                                    inStock ? "text-teal-700" : "text-red-500"
                                  }`}
                                >
                                  {inStock ? `${med.stock} units in stock` : "Out of stock"}
                                </p>
                              </div>

                              <div className="flex flex-col items-end">
                                <span className="font-bold text-slate-900">
                                  M{" "}
                                  {med.price.toLocaleString("en-US", {
                                    minimumFractionDigits: 2,
                                    maximumFractionDigits: 2,
                                  })}
                                </span>
                                <button
                                  disabled={!inStock}
                                  onClick={() => addToCart(med)}
                                  className={`mt-2 rounded-md px-3 py-1.5 text-xs font-medium transition ${
                                    inStock
                                      ? "bg-teal-700 text-white hover:bg-teal-800"
                                      : "cursor-not-allowed bg-slate-200 text-slate-400"
                                  }`}
                                >
                                  Add to Order
                                </button>
                              </div>
                            </div>

                            {med.description && (
                              <p className="mt-3 border-t border-slate-100 pt-2 text-xs text-slate-600">
                                {med.description}
                              </p>
                            )}
                          </div>
                        </FadeInCard>
                      );
                    })}
                  </div>
                </section>
              );
            })}
          </div>
        )}
      </main>
      {isCheckoutOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white p-6 shadow-xl">
            <div className="mb-4 flex items-center justify-between border-b pb-3">
              <h2 className="text-lg font-bold text-slate-900">Practice Order Summary</h2>
              <button
                onClick={() => setIsCheckoutOpen(false)}
                className="text-sm text-slate-500 hover:text-slate-800"
              >
                ✕ Close
              </button>
            </div>

            {orderSubmitted ? (
              <div className="py-8 text-center">
                <p className="text-lg font-bold text-teal-700">Order Dispatched for Verification!</p>
                <p className="mt-1 text-sm text-slate-600">
                  Your wholesale invoice and dispatch details will follow shortly.
                </p>
              </div>
            ) : cart.length === 0 ? (
              <p className="py-8 text-center text-sm text-slate-500">
                Your order cart is currently empty.
              </p>
            ) : (
              <form onSubmit={handleCheckoutSubmit} className="space-y-4">
                <div className="max-h-48 space-y-2 overflow-y-auto border-b pb-3">
                  {cart.map((item) => (
                    <div key={item.id} className="flex items-center justify-between text-sm">
                      <div>
                        <p className="font-medium text-slate-800">{item.name}</p>
                        <p className="text-xs text-slate-500">M {item.price.toFixed(2)} each</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => updateQty(item.id, -1)}
                          className="rounded border border-slate-300 px-2 py-0.5 text-xs hover:bg-slate-100"
                        >
                          -
                        </button>
                        <span className="w-6 text-center text-xs font-semibold">{item.qty}</span>
                        <button
                          type="button"
                          onClick={() => updateQty(item.id, 1)}
                          className="rounded border border-slate-300 px-2 py-0.5 text-xs hover:bg-slate-100"
                        >
                          +
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="flex justify-between font-bold text-slate-900">
                  <span>Total Wholesale Amount</span>
                  <span>
                    M{" "}
                    {totalPrice.toLocaleString("en-US", {
                      minimumFractionDigits: 2,
                      maximumFractionDigits: 2,
                    })}
                  </span>
                </div>

                <div>
                  <label className="mb-1 block text-xs font-medium text-slate-700">
                    Medical Practice / Council Registration Number
                  </label>
                  <input
                    required
                    type="text"
                    value={practiceNumber}
                    onChange={(e) => setPracticeNumber(e.target.value)}
                    placeholder="e.g., MP-04829"
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-xs font-medium text-slate-700">
                    Clinic / Hospital Delivery Address
                  </label>
                  <input
                    required
                    type="text"
                    value={deliveryAddress}
                    onChange={(e) => setDeliveryAddress(e.target.value)}
                    placeholder="Clinic Name, Street, District"
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-xs font-medium text-slate-700">
                    Payment Method
                  </label>
                  <select
                    value={paymentMethod}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                  >
                    <option value="card">Practice Corporate Card</option>
                    <option value="eft">Direct EFT / Bank Transfer</option>
                    <option value="account">30-Day Verified Practice Account</option>
                  </select>
                </div>

                <button
                  type="submit"
                  className="w-full rounded-lg bg-teal-700 py-2.5 text-sm font-medium text-white hover:bg-teal-800"
                >
                  Confirm &amp; Submit Wholesale Order
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
