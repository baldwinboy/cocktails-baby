import type { Drink } from "@/store/cocktailApi";
import { Separator } from "@radix-ui/react-select";
import { FavouriteButton } from "./FavouriteButton";
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  CardDescription,
} from "./ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "./ui/dialog";

const DrinkCard = (drink: Drink) => (
  <Card className="w-1/3 flex-grow rounded-none pt-0 lg:w-[240px] lg:flex-grow-0">
    <Dialog>
      <DialogTrigger className="cursor-pointer">
        <img
          src={drink.strDrinkThumb ?? ""}
          alt={drink.strDrink}
          className="h-auto w-full"
        />
        <CardHeader>
          <CardTitle className="mt-4 text-pink-500">{drink.strDrink}</CardTitle>
          <h2 className="text-slate-500">{drink.strAlcoholic}</h2>
        </CardHeader>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{drink.strDrink}</DialogTitle>
          <DialogDescription>
            <section>{drink.strInstructions}</section>
            <h3 className="mt-4 font-bold text-pink-500">Ingredients</h3>
            <ul>
              {Array(15)
                .fill(1)
                .map((_, i) =>
                  drink[`strIngredient${i + 1}` as keyof Drink] ? (
                    <li key={`${drink.idDrink}_ingredient${i + 1}`}>
                      {drink[`strIngredient${i + 1}` as keyof Drink]} -{" "}
                      {drink[`strMeasure${i + 1}` as keyof Drink] ||
                        "As you please"}
                    </li>
                  ) : (
                    ""
                  ),
                )}
            </ul>
          </DialogDescription>
        </DialogHeader>
      </DialogContent>
    </Dialog>
    <CardContent className="flex flex-grow flex-col">
      <CardDescription className="line-clamp-2">
        {drink.strInstructions}
      </CardDescription>
      {drink.strVideo && (
        <section>
          <Separator className="my-4" />
          <a href={drink.strVideo} className="font-bold">
            Watch video instructions
          </a>
        </section>
      )}
      <div className="mt-auto flex justify-end">
        <FavouriteButton drink={drink} />
      </div>
    </CardContent>
  </Card>
);

export default DrinkCard;
