import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import type { Anime, AnimeListData } from "./types";

export const animeApi = createApi({
  reducerPath: "animeApi",
  baseQuery: fetchBaseQuery({ baseUrl: "https://api.jikan.moe/v4/anime" }),
  endpoints: (builder) => ({
    getAnimeListBySearch: builder.query<AnimeListData, string>({
      query: (params) => `?${params}`,
    }),
    getAnimeById: builder.query<{ data: Anime }, number>({
      query: (id) => `/${id}`,
    }),
  }),
});

export const {
  useGetAnimeListBySearchQuery,
  useLazyGetAnimeListBySearchQuery,
  useGetAnimeByIdQuery,
} = animeApi;
