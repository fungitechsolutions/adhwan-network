import { getSponsorships } from "@/actions/sponsorship/sponsorship";
import { cn } from "@/lib/utils";
import Link from "next/link";

export default async function AdminPage() {
  const result = await getSponsorships();
  const count = result.success ? result?.data?.length : 0;
  const recent = result.success ? result?.data?.slice(0, 3) : [];

  return (
    <div className="flex flex-1 flex-col gap-6">
      <div className="flex flex-col gap-1">
        <h1 className="font-semibold text-xl leading-tight">Dashboard</h1>
        <p className="text-sm text-muted-foreground">
          Overview of your admin panel.
        </p>
      </div>

      {/* Stats Grid */}
      <div
        className={cn(
          "grid grid-cols-1 gap-px bg-border p-px sm:grid-cols-3",
          "*:bg-background *:p-5",
        )}
      >
        <div className="flex flex-col gap-1">
          <p className="text-xs text-muted-foreground uppercase tracking-wider">
            Total Inquiries
          </p>
          <p className="text-3xl font-semibold tabular-nums">{count}</p>
        </div>
        <div className="flex flex-col gap-1">
          <p className="text-xs text-muted-foreground uppercase tracking-wider">
            This Month
          </p>
          <p className="text-3xl font-semibold tabular-nums">
            {result.success
              ? result?.data?.filter((s) => {
                  const d = new Date(s.createdAt);
                  const now = new Date();
                  return (
                    d.getMonth() === now.getMonth() &&
                    d.getFullYear() === now.getFullYear()
                  );
                }).length
              : 0}
          </p>
        </div>
        <Link
          href="/admin/sponsorships"
          className="flex flex-col gap-1 transition-colors hover:bg-muted/50"
        >
          <p className="text-xs text-muted-foreground uppercase tracking-wider">
            View All
          </p>
          <p className="text-sm font-medium text-primary">
            Manage Sponsorships →
          </p>
        </Link>
      </div>

      {/* Recent Inquiries */}
      {recent && recent.length > 0 && (
        <div className="flex flex-col">
          <div className="flex items-center justify-between border-b border-border pb-3">
            <h2 className="text-sm font-medium">Recent Inquiries</h2>
            <Link
              href="/admin/sponsorships"
              className="text-xs text-primary hover:underline"
            >
              View all
            </Link>
          </div>
          <div className="grid grid-cols-1 gap-px bg-border p-px *:bg-background">
            {recent.map((s) => (
              <div key={s.id} className="flex items-center justify-between p-4">
                <div className="flex flex-col gap-0.5 min-w-0">
                  <p className="text-sm font-medium truncate">{s.company}</p>
                  <p className="text-xs text-muted-foreground truncate">
                    {s.name} · {s.email}
                  </p>
                </div>
                <span className="text-[10px] text-muted-foreground shrink-0 tabular-nums">
                  {new Intl.DateTimeFormat("en-US", {
                    month: "short",
                    day: "numeric",
                  }).format(new Date(s.createdAt))}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
