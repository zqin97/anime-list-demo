import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
  index("routes/home.tsx"),
  route("/:animeId", "routes/anime.tsx"),
] satisfies RouteConfig;
