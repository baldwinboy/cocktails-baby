import { Heart } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import type { RootState } from "@/store";
import { addFavourite, removeFavourite } from "@/store/favouritesSlice";
import { Button } from "@/components/ui/button";
import type { Drink } from "@/store/cocktailApi";
import { cn } from "@/lib/utils";

export function FavouriteButton({ drink }: { drink: Drink }) {
  const dispatch = useDispatch();
  const favourites = useSelector((state: RootState) => state.favourites.items);
  const isFav = favourites.some((d) => d.idDrink === drink.idDrink);

  const toggleFavourite = () =>
    isFav
      ? dispatch(removeFavourite(drink.idDrink))
      : dispatch(addFavourite(drink));

  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={toggleFavourite}
      aria-label={isFav ? "Remove from favourites" : "Add to favourites"}
    >
      <Heart
        className={cn(
          "h-5 w-5 transition-all",
          isFav ? "fill-red-500 text-red-500" : "text-muted-foreground",
        )}
      />
    </Button>
  );
}
