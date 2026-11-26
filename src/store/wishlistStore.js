import { create } from "zustand";
import { persist } from "zustand/middleware";

export const useWishlistStore = create(
  persist(
    (set, get) => ({
      slugs: [],
      toggle: (slug) =>
        set({ slugs: get().slugs.includes(slug) ? get().slugs.filter((s) => s !== slug) : [...get().slugs, slug] }),
      has: (slug) => get().slugs.includes(slug),
    }),
    { name: "roamy-wishlist" }
  )
);
