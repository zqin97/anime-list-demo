import { Separator } from "~/components/ui/separator";
import { Skeleton } from "~/components/ui/skeleton";

export function SkeletonAnimeDetail() {
  return (
    <div className="min-h-screen flex flex-col items-center py-12">
      <div className="flex flex-col w-full max-w-6xl">
        <Skeleton className="h-5 w-24 mb-4" />
        <div className="p-4 border rounded-lg">
          <div className="flex flex-row gap-4">
            <div className="flex flex-col gap-4">
              <Skeleton className="h-96 w-60" />
              <div className="flex flex-col gap-4">
                <Skeleton className="h-10" />
                <Skeleton className="h-10" />
              </div>
            </div>
            <div className="flex flex-col gap-4 flex-1">
              <Skeleton className="h-6" />
              <Separator />
              <div className="flex flex-col gap-2.5">
                {Array.from({ length: 6 }, (_, i) => (
                  <Skeleton key={`skeleton-desc-${i}`} className="h-4 w-3/4" />
                ))}
              </div>
              <div className="border p-2">
                <Skeleton className="h-6 w-1/4 mb-4" />
                <div className="flex flex-col gap-2.5 text-sm">
                  {Array.from({ length: 10 }, (_, i) => (
                    <Skeleton
                      key={`skeleton-detail-${i}`}
                      className="h-3.5 w-1/5"
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
