import { getSponsorships } from "@/actions/sponsorship/sponsorship";
import { SponsorshipList } from "@/components/sponsorship-list";

export default async function SponsorshipsPage() {
  const result = await getSponsorships();

  return (
    <div className="flex flex-1 flex-col gap-6">
      <div className="flex flex-col gap-1">
        <h1 className="font-semibold text-xl leading-tight">
          Sponsorship Inquiries
        </h1>
        <p className="text-sm text-muted-foreground">
          Manage and review sponsorship requests.
        </p>
      </div>

      {result.success ? (
        <SponsorshipList sponsorships={result.data || []} />
      ) : (
        <div className="flex flex-1 items-center justify-center border border-dashed p-12">
          <p className="text-sm text-muted-foreground">
            Failed to load sponsorships. Please try again.
          </p>
        </div>
      )}
    </div>
  );
}
