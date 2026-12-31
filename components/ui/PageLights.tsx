import { StageLights } from "@/components/ui/StageLights";

/** Stage lights across the top of an inner page, fading out below. */
export function PageLights() {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-x-0 top-0 h-[70svh] opacity-60 [mask-image:linear-gradient(#000,transparent)]"
    >
      <StageLights />
    </div>
  );
}
