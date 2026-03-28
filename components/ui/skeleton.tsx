import { cn } from "@/lib/utils"

function Skeleton({
    className,
    ...props
}: React.HTMLAttributes<HTMLDivElement>) {
    return (
        <div
            className={cn("premium-shimmer rounded-xl bg-slate/5", className)}
            {...props}
        />
    )
}

export { Skeleton }
