import { cn } from "@/lib/utils";

export function AppContainer({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className="bg-muted min-h-svh">
      <div
        className={cn(
          "relative mx-auto flex min-h-svh w-full max-w-sm flex-col bg-background shadow-2xl",
          className
        )}
      >
        {children}
      </div>
    </div>
  );
}
