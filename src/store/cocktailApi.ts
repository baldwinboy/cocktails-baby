import { emptySplitApi as api } from "./emptyApi";
const injectedRtkApi = api.injectEndpoints({
  endpoints: (build) => ({
    filterCocktails: build.query<
      FilterCocktailsApiResponse,
      FilterCocktailsApiArg
    >({
      query: (queryArg) => ({
        url: `/api/json/v1/1/filter.php`,
        params: {
          i: queryArg.i,
          a: queryArg.a,
          c: queryArg.c,
          g: queryArg.g,
        },
      }),
    }),
    listFilters: build.query<ListFiltersApiResponse, ListFiltersApiArg>({
      query: (queryArg) => ({
        url: `/api/json/v1/1/list.php`,
        params: {
          c: queryArg.c,
          g: queryArg.g,
          i: queryArg.i,
          a: queryArg.a,
        },
      }),
    }),
    searchCocktails: build.query<
      SearchCocktailsApiResponse,
      SearchCocktailsApiArg
    >({
      query: (queryArg) => ({
        url: `/api/json/v1/1/search.php`,
        params: {
          s: queryArg.s,
          i: queryArg.i,
          f: queryArg.f,
        },
      }),
    }),
    lookupDetails: build.query<LookupDetailsApiResponse, LookupDetailsApiArg>({
      query: (queryArg) => ({
        url: `/api/json/v1/1/lookup.php`,
        params: {
          i: queryArg.i,
          iid: queryArg.iid,
        },
      }),
    }),
    getRandomCocktail: build.query<
      GetRandomCocktailApiResponse,
      GetRandomCocktailApiArg
    >({
      query: () => ({ url: `/api/json/v1/1/random.php` }),
    }),
  }),
  overrideExisting: false,
});
export { injectedRtkApi as cocktailApi };
export type FilterCocktailsApiResponse =
  /** status 200 Success */ DrinkResponse;
export type FilterCocktailsApiArg = {
  /** Ingredient name (e.g. Gin, Vodka). Only one allowed per request. */
  i?: string;
  /** Alcoholic filter. Allowed values: 'Alcoholic', 'Non_Alcoholic'. */
  a?: "Alcoholic" | "Non_Alcoholic";
  /** Category (e.g. Cocktail, Ordinary_Drink). Only one allowed per request. */
  c?: string;
  /** Glass type (e.g. Cocktail_glass, Champagne_flute). Only one allowed per request. */
  g?: string;
};
export type ListFiltersApiResponse = /** status 200 Success */ DrinkResponse;
export type ListFiltersApiArg = {
  /** Set to 'list' to list all categories. */
  c?: "list";
  /** Set to 'list' to list all glasses. */
  g?: "list";
  /** Set to 'list' to list all ingredients. */
  i?: "list";
  /** Set to 'list' to list all alcoholic filters. */
  a?: "list";
};
export type SearchCocktailsApiResponse =
  /** status 200 Success */ DrinkResponse;
export type SearchCocktailsApiArg = {
  /** Cocktail name to search for (e.g. margarita). */
  s?: string;
  /** Ingredient name to search for (e.g. vodka). */
  i?: string;
  /** First letter to list cocktails (e.g. a, b, c). */
  f?: string;
};
export type LookupDetailsApiResponse = /** status 200 Success */ DrinkResponse;
export type LookupDetailsApiArg = {
  /** Cocktail ID. */
  i?: string;
  /** Ingredient ID. */
  iid?: string;
};
export type GetRandomCocktailApiResponse =
  /** status 200 Success */ DrinkResponse;
export type GetRandomCocktailApiArg = void;
export type Drink = {
  dateModified?: string;
  idDrink: string;
  strAlcoholic?: string;
  strCategory?: string;
  strCreativeCommonsConfirmed?: string;
  strDrink: string;
  strDrinkAlternate?: string | null;
  strDrinkThumb?: string;
  strGlass?: string;
  strIBA?: string;
  strImageAttribution?: string;
  strImageSource?: string;
  strTags?: string;
  strVideo?: string | null;
  strInstructions?: string;
  strInstructionsDE?: string;
  strInstructionsES?: string;
  strInstructionsFR?: string;
  strInstructionsIT?: string;
  "strInstructionsZH-HANS"?: string | null;
  "strInstructionsZH-HANT"?: string | null;
  strIngredient1?: string | null;
  strIngredient2?: string | null;
  strIngredient3?: string | null;
  strIngredient4?: string | null;
  strIngredient5?: string | null;
  strIngredient6?: string | null;
  strIngredient7?: string | null;
  strIngredient8?: string | null;
  strIngredient9?: string | null;
  strIngredient10?: string | null;
  strIngredient11?: string | null;
  strIngredient12?: string | null;
  strIngredient13?: string | null;
  strIngredient14?: string | null;
  strIngredient15?: string | null;
  strMeasure1?: string | null;
  strMeasure2?: string | null;
  strMeasure3?: string | null;
  strMeasure4?: string | null;
  strMeasure5?: string | null;
  strMeasure6?: string | null;
  strMeasure7?: string | null;
  strMeasure8?: string | null;
  strMeasure9?: string | null;
  strMeasure10?: string | null;
  strMeasure11?: string | null;
  strMeasure12?: string | null;
  strMeasure13?: string | null;
  strMeasure14?: string | null;
  strMeasure15?: string | null;
};
export type DrinkResponse = {
  drinks: Drink[];
};
export const {
  useFilterCocktailsQuery,
  useListFiltersQuery,
  useSearchCocktailsQuery,
  useLookupDetailsQuery,
  useGetRandomCocktailQuery,
} = injectedRtkApi;
