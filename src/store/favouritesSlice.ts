import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { Drink } from "./cocktailApi";

type FavouritesState = {
  items: Drink[];
};

const initialState: FavouritesState = {
  items: [],
};

// Load from localStorage
const saved = localStorage.getItem("favourites");
if (saved) {
  try {
    initialState.items = JSON.parse(saved);
  } catch (err) {
    console.error("Failed to parse favourites from localStorage: ", err);
  }
}

const favouritesSlice = createSlice({
  name: "favourites",
  initialState,
  reducers: {
    addFavourite(state, action: PayloadAction<Drink>) {
      const exists = state.items.find(
        (d) => d.idDrink === action.payload.idDrink,
      );
      if (!exists) {
        state.items.push(action.payload);
        localStorage.setItem("favourites", JSON.stringify(state.items));
      }
    },
    removeFavourite(state, action: PayloadAction<string>) {
      state.items = state.items.filter((d) => d.idDrink !== action.payload);
      localStorage.setItem("favourites", JSON.stringify(state.items));
    },
    clearFavourites(state) {
      state.items = [];
      localStorage.removeItem("favourites");
    },
    setFavourites(state, action: PayloadAction<Drink[]>) {
      state.items = action.payload;
      localStorage.setItem("favourites", JSON.stringify(state.items));
    },
  },
});

export const { addFavourite, removeFavourite, clearFavourites, setFavourites } =
  favouritesSlice.actions;

export default favouritesSlice.reducer;
