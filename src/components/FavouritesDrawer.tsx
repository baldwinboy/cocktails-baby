"use client";

import { Button } from "@/components/ui/button";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";
import { useSelector } from "react-redux";
import type { RootState } from "@/store";
import DrinkCard from "./DrinkCard";

const FavouritesDrawer = () => {
  const favourites = useSelector((state: RootState) => state.favourites.items);
  return (
    <Drawer>
      <DrawerTrigger asChild>
        <Button>Liked Cocktails</Button>
      </DrawerTrigger>
      <DrawerContent>
        <div className="mx-auto w-full max-w-7xl">
          <DrawerHeader>
            <DrawerClose asChild>
              <Button variant="outline">Close</Button>
            </DrawerClose>
            <DrawerTitle>Liked Cocktails</DrawerTitle>
            <DrawerDescription>
              All your favourites in one place.
            </DrawerDescription>
          </DrawerHeader>
          <div className="space-evenly scroll flex w-full flex-wrap gap-4 p-4">
            {favourites.map((drink) => (
              <DrinkCard key={drink.idDrink} {...drink} />
            ))}
          </div>
        </div>
      </DrawerContent>
    </Drawer>
  );
};

export default FavouritesDrawer;
