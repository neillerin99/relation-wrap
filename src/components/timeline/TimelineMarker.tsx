import { cn } from "@/lib/utils";

export function TimelineMarker({ className }: { className?: string }) {
    return (
        <span
            aria-hidden="true"
            className={cn(
                "block size-4 rounded-full border-4 border-ivory bg-rose shadow-[0_0_0_1px_var(--rose)]",
                className,
            )}
        />
    );
}
