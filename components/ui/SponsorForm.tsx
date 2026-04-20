"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { useForm } from "@tanstack/react-form";
import { sponsorshipSchema } from "@/types/sponsorship/sponsorship.types";
import { createSponsorship } from "@/actions/sponsorship/sponsorship";
import { toast } from "sonner";
import { SpinnerIcon } from "@phosphor-icons/react";

export function SponsorForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm({
    defaultValues: {
      name: "",
      email: "",
      company: "",
      message: "",
    },
    validators: { onSubmit: sponsorshipSchema },
    onSubmit: async ({ value }) => {
      setIsSubmitting(true);
      const result = await createSponsorship(value);
      if (result.success) {
        toast.success("Inquiry sent! We'll be in touch soon.");
        form.reset();
      } else {
        if (!result.success && result.errors) {
          const serverErrors = result.errors;
          if (serverErrors.name?.[0]) toast.error(serverErrors.name[0]);
          else if (serverErrors.email?.[0]) toast.error(serverErrors.email[0]);
          else if (serverErrors.company?.[0])
            toast.error(serverErrors.company[0]);
          else if (serverErrors.message?.[0])
            toast.error(serverErrors.message[0]);
          else toast.error(result.message);
        } else {
          toast.error(result.message);
        }
      }
      setIsSubmitting(false);
    },
  });

  // Cream-tier input — warm background, dark text
  const inputCls =
    "h-10 w-full rounded-none border px-3 font-mono text-sm outline-none ring-0 transition-colors focus:ring-1" +
    " [border-color:var(--border-cream)]" +
    " [background:color-mix(in_srgb,var(--background-cream)_80%,transparent)]" +
    " [color:var(--foreground-dark)]" +
    " placeholder:[color:var(--foreground-dark-muted)]" +
    " focus:[border-color:var(--accent-hex)]" +
    " focus:[ring-color:color-mix(in_srgb,var(--accent-hex)_25%,transparent)]";

  const labelSpanCls =
    "font-mono text-[10px] tracking-[0.3em] uppercase [color:var(--foreground-dark-muted)]";

  // Error red desaturated for cream bg
  const errorCls =
    "font-mono text-[10px] [color:color-mix(in_srgb,#c0392b_85%,var(--foreground-dark))]";

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        form.handleSubmit();
      }}
      className="space-y-4"
    >
      <div className="grid gap-4 sm:grid-cols-2">
        {/* Name */}
        <form.Field name="name">
          {(field) => {
            const err = field.state.meta.errors?.[0]?.message;
            return (
              <label htmlFor="sponsor-name" className="grid gap-1.5">
                <span className={labelSpanCls}>NAME</span>
                <input
                  id="sponsor-name"
                  type="text"
                  autoComplete="name"
                  value={field.state.value}
                  onChange={(e) => field.handleChange(e.target.value)}
                  className={inputCls}
                />
                {err && <span className={errorCls}>{err}</span>}
              </label>
            );
          }}
        </form.Field>

        {/* Email */}
        <form.Field name="email">
          {(field) => {
            const err = field.state.meta.errors?.[0]?.message;
            return (
              <label htmlFor="sponsor-email" className="grid gap-1.5">
                <span className={labelSpanCls}>EMAIL</span>
                <input
                  id="sponsor-email"
                  type="email"
                  autoComplete="email"
                  value={field.state.value}
                  onChange={(e) => field.handleChange(e.target.value)}
                  className={inputCls}
                />
                {err && <span className={errorCls}>{err}</span>}
              </label>
            );
          }}
        </form.Field>
      </div>

      {/* Company */}
      <form.Field name="company">
        {(field) => {
          const err = field.state.meta.errors?.[0]?.message;
          return (
            <label htmlFor="sponsor-company" className="grid gap-1.5">
              <span className={labelSpanCls}>COMPANY</span>
              <input
                id="sponsor-company"
                type="text"
                autoComplete="organization"
                value={field.state.value}
                onChange={(e) => field.handleChange(e.target.value)}
                className={inputCls}
              />
              {err && <span className={errorCls}>{err}</span>}
            </label>
          );
        }}
      </form.Field>

      {/* Message */}
      <form.Field name="message">
        {(field) => {
          const err = field.state.meta.errors?.[0]?.message;
          return (
            <label htmlFor="sponsor-message" className="grid gap-1.5">
              <span className={labelSpanCls}>MESSAGE</span>
              <textarea
                id="sponsor-message"
                value={field.state.value}
                onChange={(e) => field.handleChange(e.target.value)}
                rows={5}
                className={`${inputCls} h-auto resize-none py-2`}
              />
              {err && <span className={errorCls}>{err}</span>}
            </label>
          );
        }}
      </form.Field>

      <Button
        disabled={isSubmitting}
        type="submit"
        className="w-full rounded-none"
      >
        {isSubmitting ? (
          <>
            <SpinnerIcon className="animate-spin" />
            Sending...
          </>
        ) : (
          "Send inquiry"
        )}
      </Button>
    </form>
  );
}
