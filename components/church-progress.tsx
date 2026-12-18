import type { ChurchProgress } from "@/lib/types";

export function ChurchProgressStrip({ churches }: { churches: ChurchProgress[] }) {
  if (churches.length === 0) return null;

  return (
    <section aria-label="People met from each church" className="flex flex-col gap-2">
      {churches.map((group) => (
        <div
          key={group.church}
          className="flex items-center justify-between gap-3 rounded-2xl border border-border bg-card px-3 py-3"
        >
          <div className="min-w-0">
            <p className="text-sm leading-snug font-medium">{group.church}</p>
            <p className="mt-1 text-[11px] text-muted-foreground">
              {group.yours ? "excluding you" : `${group.headcount} ${group.headcount === 1 ? "attendee" : "attendees"}`}
            </p>
          </div>
          <p
            className="shrink-0 font-display text-3xl leading-none tracking-tight"
            aria-label={`${group.met} of ${group.pool} ${group.church} people to meet${group.yours ? ", excluding you" : ""}`}
          >
            {group.met}
            <span className="text-muted-foreground">/{group.pool}</span>
          </p>
        </div>
      ))}
    </section>
  );
}

export function MetFraction({
  met,
  total,
  size = "row",
}: {
  met: number;
  total: number;
  size?: "row" | "place";
}) {
  return (
    <span className="text-right" aria-label={`${met} of ${total} people met`}>
      <span
        className={
          size === "place"
            ? "block font-display text-3xl leading-none tracking-tight"
            : "block font-display text-2xl leading-none"
        }
      >
        {met}
        <span className="text-muted-foreground">/{total}</span>
      </span>
      <span className="text-[11px] tracking-wide text-muted-foreground uppercase">met</span>
    </span>
  );
}
