import { Skeleton } from "@/components/ui/skeleton";

export default function BlogLoading() {
  return (
    <div aria-busy="true" aria-label="Loading articles">
      <div className="border-b border-border/70">
        <div className="mx-auto max-w-7xl px-6 pb-14 pt-14 sm:pt-20 lg:px-8">
          <Skeleton className="h-4 w-40" />
          <Skeleton className="mt-5 h-12 w-full max-w-2xl" />
          <Skeleton className="mt-5 h-5 w-full max-w-2xl" />
          <Skeleton className="mt-3 h-5 w-2/3 max-w-xl" />
          <div className="mt-7 flex gap-2">
            <Skeleton className="h-7 w-28 rounded-full" />
            <Skeleton className="h-7 w-24 rounded-full" />
            <Skeleton className="h-7 w-36 rounded-full" />
          </div>
        </div>
      </div>
      <div className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
        <div className="flex flex-col gap-6 border-b border-border/70 pb-7">
          <Skeleton className="h-11 w-full max-w-md" />
          <div className="flex flex-wrap gap-2">
            {Array.from({ length: 6 }).map((_, index) => (
              <Skeleton key={index} className="h-8 w-28 rounded-full" />
            ))}
          </div>
        </div>
        <Skeleton className="mt-10 h-64 w-full rounded-2xl" />
        <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {Array.from({ length: 6 }).map((_, index) => (
            <div key={index} className="rounded-xl border border-border bg-surface p-6">
              <Skeleton className="h-5 w-28 rounded-full" />
              <Skeleton className="mt-4 h-6 w-5/6" />
              <Skeleton className="mt-4 h-4 w-full" />
              <Skeleton className="mt-2 h-4 w-4/5" />
              <Skeleton className="mt-6 h-4 w-1/2" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
