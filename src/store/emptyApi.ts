import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const emptySplitApi = createApi({
  baseQuery: fetchBaseQuery({ baseUrl: "https://www.thecocktaildb.com/" }),
  keepUnusedDataFor: 7 * 24 * (60 ^ 3),
  endpoints: () => ({}),
});
