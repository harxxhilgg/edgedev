import { Skeleton } from "../skeleton";

/**
 * Full-page skeleton matching US Letter (612x792) PDF dimensions to prevent layout shift.
 */
export function ResumePageSkeleton() {
  return <Skeleton className="w-full aspect-612/792 rounded-none" />;
}

/**
 * Outer frame + toolbar skeleton matching PdfViewer's exact dimensions.
 */
export function ResumeSkeleton() {
  return (
    <div className="w-full flex justify-center">
      <div className="w-full max-w-[800px] rounded-3xl p-1.5 border border-black/10 bg-zinc-950/5 dark:bg-white/5 dark:border-white/15">
        <div className="flex items-center justify-between px-3 pt-0.5 pb-2">
          <Skeleton className="h-6 w-44 rounded-md" />
          <Skeleton className="h-6 w-36 rounded-md" />
        </div>

        <div className="w-full rounded-2xl overflow-hidden shadow-xs dark:shadow-none">
          <ResumePageSkeleton />
        </div>
      </div>
    </div>
  );
}
