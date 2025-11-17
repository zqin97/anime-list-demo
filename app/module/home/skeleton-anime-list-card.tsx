import { Skeleton } from "~/components/ui/skeleton";

export function SkeletonAnimeListCard() {
  return (
    <div className="flex flex-row gap-4 p-4 border rounded-lg w-full">
      <Skeleton className="h-[260px] w-44 rounded-lg" />
      <div className="flex flex-1 flex-col gap-4">
        <Skeleton className="h-5 w-[250px]" />
        <div className="grid grid-cols-2 gap-3">
          {Array.from({ length: 6 }, (_, i) => (
            <Skeleton key={`skeleton-desc-${i}`} className="h-4 w-36" />
          ))}
          <Skeleton className="h-20 w-full col-span-2" />
        </div>
        <div className="flex flex-row gap-4">
          <Skeleton className="h-10 w-[100px]" />
          <Skeleton className="h-10 w-[100px]" />
        </div>
      </div>
    </div>
  );
}
