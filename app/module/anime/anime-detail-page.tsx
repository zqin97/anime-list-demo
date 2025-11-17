import { useGetAnimeByIdQuery } from "~/services/anime";
import { Link, useParams } from "react-router";
import { SkeletonAnimeDetail } from "./skeleton-anime-detail";
import { Separator } from "~/components/ui/separator";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "~/components/ui/breadcrumb";
import { Button } from "~/components/ui/button";

export default function AnimeDetailPage() {
  const params = useParams();
  const { data: anime, isLoading } = useGetAnimeByIdQuery(+params.animeId!);

  if (isLoading && !anime) return <SkeletonAnimeDetail />;

  return (
    <div className="min-h-screen flex flex-col items-center px-16 py-12">
      <title>{anime!.data.title}</title>
      <meta name={anime!.data.title} content={anime!.data.synopsis} />
      <div className="flex flex-col w-full max-w-6xl">
        <Breadcrumb className="pb-4">
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink href="/">Home</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>{anime!.data.title}</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>

        <div className="p-4 border rounded-lg">
          <div className="flex flex-row gap-4">
            <div className="flex flex-col gap-4">
              <img
                loading="lazy"
                src={anime!.data.images.jpg.large_image_url}
                alt={anime!.data.title}
                className="h-96 w-60"
              />
              <div className="flex flex-col gap-4">
                <Button size={"lg"} asChild>
                  <Link
                    to={anime!.data.trailer.url ?? ""}
                    target="_blank"
                    className={
                      anime!.data.trailer.url === null
                        ? "pointer-events-none opacity-50"
                        : ""
                    }
                  >
                    Trailer
                  </Link>
                </Button>
                <Button size={"lg"} variant={"outline"}>
                  <Link to={anime!.data.url} target="_blank">
                    MyAnimeList
                  </Link>
                </Button>
              </div>
            </div>
            <div className="flex flex-col gap-4 flex-1">
              <h2 className="text-2xl font-bold">
                {anime!.data.title} ({anime!.data.title_japanese})
              </h2>
              <Separator />
              <div className="text-sm">{anime!.data.synopsis}</div>
              <div className="border p-2">
                <h5 className="pb-2 font-medium text-base">
                  Basic Information
                </h5>
                <div className="grid grid-cols-[0.25fr_2fr] gap-y-2 text-sm">
                  <span className="text-gray-500">Genre:</span>
                  <span>
                    {anime!.data.genres.map((genre) => genre.name).join(", ")}
                  </span>
                  <span className="text-gray-500">Theme:</span>
                  <span>
                    {anime!.data.themes.map((theme) => theme.name).join(", ")}
                  </span>
                  <span className="text-gray-500">Type:</span>
                  <span>{anime!.data.type}</span>
                  <span className="text-gray-500">Eposide:</span>
                  <span>{anime!.data.episodes}</span>
                  <span className="text-gray-500">Rating:</span>
                  <span>{anime!.data.rating}</span>
                  <span className="text-gray-500">Aired:</span>
                  <span>{anime!.data.aired.string}</span>
                  <span className="text-gray-500">Favourites:</span>
                  <span>{anime!.data.favorites}</span>
                  <span className="text-gray-500">Studio:</span>
                  <span>
                    {anime!.data.studios
                      .map((studio) => studio.name)
                      .join(", ")}
                  </span>
                  <span className="text-gray-500">Licensor:</span>
                  <span>
                    {anime!.data.licensors
                      .map((licensor) => licensor.name)
                      .join(", ")}
                  </span>
                  <span className="text-gray-500">Producer:</span>
                  <span>
                    {anime!.data.producers
                      .map((producer) => producer.name)
                      .join(", ")}
                  </span>
                </div>
              </div>
              {anime!.data.trailer.embed_url && (
                <iframe
                  src={anime!.data.trailer.embed_url!}
                  height={450}
                  loading="lazy"
                  allowFullScreen
                  allow="autoplay; encrypted-media"
                />
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
