import { Skeleton } from "@/components/ui/skeleton";

export default function ProjectsLoading() {
  return (
    <div aria-busy="true" aria-label="Loading projects">
      <div className="border-b border-border/70">
        <div className="mx-auto max-w-7xl px-6 pb-14 pt-14 sm:pt-20 lg:px-8">
          <Skeleton className="h-4 w-32" />
          <Skeleton className="mt-5 h-12 w-full max-w-xl" />
          <Skeleton className="mt-5 h-5 w-full max-w-2xl" />
          <Skeleton className="mt-3 h-5 w-2/3 max-w-xl" />
          <div className="mt-7 flex gap-2">
            <Skeleton className="h-7 w-28 rounded-full" />
            <Skeleton className="h-7 w-40 rounded-full" />
            <Skeleton className="h-7 w-40 rounded-full" />
          </div>
        </div>
      </div>
      <div className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
        <div className="flex gap-2 border-b border-border/70 pb-6">
          <Skeleton className="h-9 w-28 rounded-full" />
          <Skeleton className="h-9 w-32 rounded-full" />
          <Skeleton className="h-9 w-28 rounded-full" />
          <Skeleton className="h-9 w-24 rounded-full" />
        </div>
        <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {Array.from({ length: 6 }).map((_, index) => (
            <div key={index} className="overflow-hidden rounded-xl border border-border bg-surface">
              <Skeleton className="aspect-[16/9] w-full rounded-none" />
              <div className="space-y-3 p-6">
                <Skeleton className="h-5 w-24 rounded-full" />
                <Skeleton className="h-6 w-2/3" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-5/6" />
                <Skeleton className="h-4 w-1/2" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
