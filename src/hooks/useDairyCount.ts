import type { Drink } from "@/store/cocktailApi";
import { useMemo } from "react";

const DAIRY_INGREDIENTS = ["milk", "cream", "cheese", "butter", "yoghurt"];

export function useDairyCount(drinks?: Drink[]) {
  return useMemo(() => {
    if (!Array.isArray(drinks)) return 0;
    return drinks.filter((drink) =>
      drink
        ? Object.entries(drink)
            .filter(([k]) => k.startsWith("strIngredient"))
            .some(([, value]) => {
              if (!value) return false;
              const lower = value.toLowerCase();
              return DAIRY_INGREDIENTS.some((dairy) => lower.includes(dairy));
            })
        : false,
    ).length;
  }, [drinks]);
}
