"use client";

import { useEffect, useRef, useState } from "react";
import { useForm } from "@tanstack/react-form";
import { SpinnerIcon, WarningCircleIcon } from "@phosphor-icons/react";
import { createSponsorship } from "@/actions/sponsorship/sponsorship";
import { confetti } from "@/lib/confetti";
import { cn } from "@/lib/utils";
import {
  sponsorshipSchema,
  type SponsorshipInputType,
} from "@/types/sponsorship/sponsorship.types";
import { companyInfo } from "@/utils/company-info";

/** Quick starts: picking one writes the first line of the message. */
const TOPICS = [
  { label: "Sponsor a show", opener: "We'd like to sponsor a show. " },
  { label: "Book an artist", opener: "We'd like to bring an artist to Butwal. " },
  { label: "Play our stage", opener: "We'd like to play one of your shows. " },
];

const FIELDS = [
  { name: "name", label: "Your name", type: "text", autoComplete: "name" },
  { name: "email", label: "Email", type: "email", autoComplete: "email" },
  {
    name: "company",
    label: "Company or band",
    type: "text",
    autoComplete: "organization",
  },
] as const;

const topicOf = (message: string) =>
  TOPICS.find((t) => message.startsWith(t.opener.trim()));

/** An event ticket: the form is the ticket, the stub fills in as you type. */
export function SponsorForm() {
  const [sent, setSent] = useState(false);
  const [failed, setFailed] = useState(false);
  const [sending, setSending] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);
  const ticket = useRef<HTMLDivElement>(null);
  const stub = useRef<HTMLDivElement>(null);
  const thanks = useRef<HTMLHeadingElement>(null);

  const form = useForm({
    defaultValues: { name: "", email: "", company: "", message: "" },
    validators: { onSubmit: sponsorshipSchema },
    onSubmit: async ({ value }) => {
      setFailed(false);
      setSending(true);
      try {
        // Long enough for the light to cross the ticket once.
        const [result] = await Promise.all([
          createSponsorship(value),
          new Promise((done) => setTimeout(done, 1000)),
        ]);
        if (result.success) setSent(true);
        else setFailed(true);
      } catch {
        setFailed(true);
      } finally {
        setSending(false);
      }
    },
    onSubmitInvalid: () => {
      requestAnimationFrame(() =>
        formRef.current
          ?.querySelector<HTMLElement>("[aria-invalid=true]")
          ?.focus(),
      );
    },
  });

  useEffect(() => {
    if (!sent) return;
    // The ticket gets shorter once sent, so bring it back under the header.
    thanks.current?.focus({ preventScroll: true });
    ticket.current?.scrollIntoView({ block: "start" });
    // Paper flies as the stamp lands, from where the stub came off.
    const burst = setTimeout(() => {
      const box = stub.current?.getBoundingClientRect();
      if (box) confetti(box.left, box.top + box.height / 3);
    }, 800);
    return () => clearTimeout(burst);
  }, [sent]);

  return (
    <div ref={ticket} className={cn(
        "relative grid scroll-mt-28 lg:grid-cols-[1fr_320px]",
        sent && "ticket-jolt",
      )}
    >
      {sending ? <div aria-hidden className="ticket-scan" /> : null}
      <div className="ticket-main bg-[var(--brand-green)] p-6 text-black sm:p-10 lg:p-12">
        {sent ? (
          <div className="relative flex h-full min-h-96 flex-col items-start justify-center pb-24 sm:pb-0">
            <p
              aria-hidden
              className="ticket-stamp display absolute right-0 bottom-0 border-4 border-current px-5 py-3 text-center text-3xl text-[#0a4a78] sm:top-1/2 sm:bottom-auto sm:-mt-14 sm:text-5xl"
            >
              Received
              <span className="mt-1 block text-base sm:text-xl">
                {new Date().toLocaleDateString("en-GB", {
                  day: "numeric",
                  month: "short",
                  year: "numeric",
                })}
              </span>
            </p>
            <h3
              ref={thanks}
              tabIndex={-1}
              className="display text-[clamp(2.75rem,6vw,5rem)] outline-none"
            >
              We&apos;ve got it
            </h3>
            <p className="mt-5 max-w-lg text-lg leading-8">
              Your message has reached us. We&apos;ll reply to{" "}
              <strong className="font-semibold break-words">
                {form.state.values.email}
              </strong>
              .
            </p>
            <button
              type="button"
              onClick={() => {
                form.reset();
                setSent(false);
                requestAnimationFrame(() =>
                  document.getElementById("sponsor-name")?.focus(),
                );
              }}
              className="btn-fill ticket-focus mt-8 min-h-12 rounded-full border-2 border-black px-7 text-base font-semibold [--fill-ink:#fff] [--fill:#000]"
            >
              Send another
            </button>
          </div>
        ) : (
          <form
            ref={formRef}
            noValidate
            onSubmit={(e) => {
              e.preventDefault();
              form.handleSubmit();
            }}
          >
            <form.Subscribe selector={(s) => s.values.message}>
              {(message) => {
                const current = topicOf(message);
                return (
                  <div
                    role="group"
                    aria-label="What is it about?"
                    className="grid border-2 border-black sm:grid-cols-3"
                  >
                    {TOPICS.map((t, i) => {
                      const on = t === current;
                      return (
                        <button
                          key={t.label}
                          type="button"
                          aria-pressed={on}
                          onClick={() => {
                            const rest = current
                              ? message.slice(current.opener.trim().length).trimStart()
                              : message;
                            form.setFieldValue(
                              "message",
                              on ? rest : t.opener + rest,
                            );
                          }}
                          className={cn(
                            "display ticket-focus min-h-14 cursor-pointer px-4 py-3 text-xl transition-colors sm:min-h-16 lg:text-2xl",
                            i > 0 &&
                              "border-t-2 border-black sm:border-t-0 sm:border-l-2",
                            on ? "bg-black text-white" : "hover:bg-black/15",
                          )}
                        >
                          {t.label}
                        </button>
                      );
                    })}
                  </div>
                );
              }}
            </form.Subscribe>

            <div className="mt-8 grid gap-x-8 gap-y-6 sm:grid-cols-2">
              {FIELDS.map(({ name, label, type, autoComplete }) => (
                <form.Field key={name} name={name}>
                  {(field) => {
                    const error = field.state.meta.errors[0]?.message;
                    const id = `sponsor-${name}`;
                    return (
                      <div className={cn(name === "company" && "sm:col-span-2")}>
                        <label htmlFor={id} className="text-base font-semibold">
                          {label}
                        </label>
                        <input
                          id={id}
                          type={type}
                          autoComplete={autoComplete}
                          value={field.state.value}
                          onChange={(e) => field.handleChange(e.target.value)}
                          aria-invalid={!!error}
                          aria-describedby={error ? `${id}-error` : undefined}
                          className="ticket-input"
                        />
                        <FieldError id={`${id}-error`}>{error}</FieldError>
                      </div>
                    );
                  }}
                </form.Field>
              ))}

              <form.Field name="message">
                {(field) => {
                  const error = field.state.meta.errors[0]?.message;
                  return (
                    <div className="sm:col-span-2">
                      <label
                        htmlFor="sponsor-message"
                        className="text-base font-semibold"
                      >
                        What do you have in mind?
                      </label>
                      <textarea
                        id="sponsor-message"
                        rows={2}
                        value={field.state.value}
                        onChange={(e) => field.handleChange(e.target.value)}
                        aria-invalid={!!error}
                        aria-describedby={
                          error ? "sponsor-message-error" : undefined
                        }
                        className="ticket-input max-h-72 resize-none [field-sizing:content]"
                      />
                      <FieldError id="sponsor-message-error">{error}</FieldError>
                    </div>
                  );
                }}
              </form.Field>
            </div>

            <div aria-live="polite">
              {failed ? (
                <p className="mt-6 max-w-xl bg-black p-4 text-base leading-6 text-white">
                  That didn&apos;t go through, and your message is still here.
                  Try again, or email us at{" "}
                  <a
                    href={`mailto:${companyInfo.contactEmail}`}
                    className="font-semibold break-all underline"
                  >
                    {companyInfo.contactEmail}
                  </a>
                  .
                </p>
              ) : null}
            </div>

            <form.Subscribe selector={(s) => s.isSubmitting}>
              {(isSubmitting) => (
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="btn-fill display ticket-focus mt-8 flex min-h-16 w-full items-center justify-center gap-3 bg-black px-8 text-2xl text-white [--fill-ink:#fff] [--fill:var(--brand-blue)] sm:w-auto sm:min-w-64"
                >
                  {isSubmitting ? (
                    <>
                      <SpinnerIcon className="animate-spin" aria-hidden />
                      Sending
                    </>
                  ) : (
                    "Send it"
                  )}
                </button>
              )}
            </form.Subscribe>
          </form>
        )}
      </div>

      <div
        ref={stub}
        aria-hidden
        className={cn(
          "transition-[translate,rotate] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none lg:origin-bottom-left",
          sent && "translate-y-5 rotate-2 lg:translate-x-6 lg:rotate-6",
        )}
      >
        <form.Subscribe selector={(s) => s.values}>
          {(values) => <Stub values={values} />}
        </form.Subscribe>
      </div>
    </div>
  );
}

function FieldError({ id, children }: { id: string; children?: string }) {
  if (!children) return null;
  return (
    <p
      id={id}
      className="mt-2 flex items-center gap-1.5 text-base font-semibold text-[#6b0505]"
    >
      <WarningCircleIcon size={20} weight="fill" aria-hidden />
      {children}
    </p>
  );
}

function Stub({ values }: { values: SponsorshipInputType }) {
  const { name, email, company, message } = values;
  const topic = topicOf(message)?.label ?? "Let's talk";
  // The bars are spelled out by what has been typed so far.
  const code = `${name}${email}${company}`.padEnd(26, "adhwannetworkbutwalnepal").slice(0, 26);

  return (
    <div className="ticket-stub flex h-full flex-col justify-between gap-8 bg-[var(--brand-blue)] p-6 text-white sm:p-10 lg:p-9 lg:pl-11">
      <p className="text-lg font-semibold">{topic}</p>
      <div className="min-w-0">
        <p className="display line-clamp-3 text-[clamp(2.5rem,4vw,3.5rem)] break-words">
          {name.trim() || "Your name"}
        </p>
        <p className="mt-3 line-clamp-2 text-lg break-words">
          {company.trim() || "Company or band"}
        </p>
      </div>
      <div className="flex h-16 items-stretch gap-[3px]">
        {[...code].map((char, i) => (
          <span
            key={i}
            className="bg-white transition-[flex-grow] duration-300"
            style={{ flexGrow: 1 + (char.charCodeAt(0) % 5) }}
          />
        ))}
      </div>
    </div>
  );
}
