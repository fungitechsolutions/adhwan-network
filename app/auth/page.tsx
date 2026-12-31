import type { Metadata } from "next";
import { headers } from "next/headers";
import Image from "next/image";
import Link from "next/link";
import { redirect } from "next/navigation";
import AuthTabs from "@/components/auth/auth-tabs";
import { PageLights } from "@/components/ui/PageLights";
import { auth, signUpAllowed } from "@/lib/auth/auth";

export const metadata: Metadata = {
  title: "Crew login",
  robots: { index: false },
};

export default async function Page() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });
  if (session && session.user.role === "admin") redirect("/admin");

  return (
    <main className="relative flex min-h-dvh flex-col overflow-hidden bg-[var(--canvas)] font-body text-[var(--ink)]">
      <PageLights />
      <div className="shell relative z-10 flex h-20 items-center">
        <Link href="/" aria-label="Adhwan Network home" className="focus-ring">
          <Image
            src="/assets/logo.png"
            alt=""
            width={1170}
            height={485}
            sizes="150px"
            preload
            className="h-auto w-[130px] sm:w-[145px]"
          />
        </Link>
      </div>
      <div className="shell relative z-10 grid flex-1 items-center gap-x-16 gap-y-6 pt-8 pb-16 lg:pt-0 lg:grid-cols-[1fr_440px]">
        <div>
          <h1 className="display text-[clamp(3.5rem,13vw,12rem)] leading-[0.95]">
            Crew only
          </h1>
          <p className="mt-4 max-w-md text-lg leading-8 lg:mt-6">
            This is where the Adhwan team reads inquiries. Want to reach us
            instead?{" "}
            <Link
              href="/#contact"
              className="focus-ring font-semibold text-[var(--brand-green)] underline underline-offset-4"
            >
              Send us a message
            </Link>
          </p>
        </div>
        <div className="pass-hang relative mx-auto w-full max-w-[440px] pt-24">
          <div
            aria-hidden
            className="absolute top-0 left-1/2 h-28 w-4 -translate-x-1/2 bg-gradient-to-b from-transparent to-[var(--brand-green)] to-60%"
          />
          <div
            aria-hidden
            className="absolute top-20 left-1/2 z-10 h-10 w-7 -translate-x-1/2 rounded-md bg-gradient-to-b from-[#e8eaed] to-[#8b9097]"
          />
          <div className="rounded-[22px] bg-[var(--brand-blue)] px-6 pt-12 pb-8 text-white shadow-[0_30px_60px_rgb(0_0_0/0.55)] sm:px-9 sm:pb-10">
            <AuthTabs allowSignUp={signUpAllowed} />
          </div>
        </div>
      </div>
    </main>
  );
}
