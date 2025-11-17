import type { Route } from "./+types/home";
import { Homepage } from "../module/home/homepage";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Anime Heaven" },
    { name: "description", content: "Welcome to Anime Heaven!" },
  ];
}

export default function Home() {
  return <Homepage />;
}
