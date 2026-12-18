import { Skeleton } from "@/components/ui/skeleton";

export default function BlogPostLoading() {
  return (
    <div aria-busy="true" aria-label="Loading article">
      <div className="border-b border-border/70">
        <div className="mx-auto max-w-7xl px-6 pb-12 pt-10 sm:pt-12 lg:px-8">
          <Skeleton className="h-4 w-44" />
          <div className="mt-8 max-w-3xl space-y-4">
            <div className="flex gap-2">
              <Skeleton className="h-6 w-36 rounded-full" />
              <Skeleton className="h-6 w-28 rounded-full" />
            </div>
            <Skeleton className="h-12 w-full" />
            <Skeleton className="h-12 w-2/3" />
            <Skeleton className="h-5 w-full" />
            <Skeleton className="h-5 w-4/5" />
            <Skeleton className="mt-2 h-4 w-64" />
          </div>
        </div>
      </div>
      <div className="mx-auto max-w-7xl px-6 py-14 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-8">
            {Array.from({ length: 10 }).map((_, index) => (
              <Skeleton key={index} className={index % 4 === 0 ? "mt-8 h-7 w-1/2" : "h-4 w-full"} />
            ))}
          </div>
          <div className="hidden lg:col-span-4 lg:block">
            <Skeleton className="h-64 w-full rounded-2xl" />
          </div>
        </div>
      </div>
    </div>
  );
}
