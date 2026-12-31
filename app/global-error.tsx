"use client";

import { ErrorScreen } from "@/components/ErrorScreen";
import { anton, workSans } from "@/font";
import "./globals.css";

/** Only used when the root layout itself breaks, so it brings its own page. */
export default function GlobalError({
  error,
  unstable_retry,
}: {
  error: Error & { digest?: string };
  unstable_retry: () => void;
}) {
  return (
    <html lang="en" className={`dark ${anton.variable} ${workSans.variable}`}>
      <body>
        <title>Something went wrong | Adhwan Network</title>
        <ErrorScreen code={error.digest} onRetry={() => unstable_retry()} />
      </body>
    </html>
  );
}
