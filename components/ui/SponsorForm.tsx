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

  const labelSpanCls =
    "font-mono text-[11px] font-medium uppercase tracking-wide text-[var(--mute)]";

  const errorCls = "text-xs font-medium text-[var(--destructive)]";

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        form.handleSubmit();
      }}
      className="space-y-4"
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <form.Field name="name">
          {(field) => {
            const err = field.state.meta.errors?.[0]?.message;
            return (
              <label htmlFor="sponsor-name" className="grid gap-1.5">
                <span className={labelSpanCls}>Name</span>
                <input
                  id="sponsor-name"
                  type="text"
                  autoComplete="name"
                  value={field.state.value}
                  onChange={(e) => field.handleChange(e.target.value)}
                  className="text-input"
                />
                {err && <span className={errorCls}>{err}</span>}
              </label>
            );
          }}
        </form.Field>

        <form.Field name="email">
          {(field) => {
            const err = field.state.meta.errors?.[0]?.message;
            return (
              <label htmlFor="sponsor-email" className="grid gap-1.5">
                <span className={labelSpanCls}>Email</span>
                <input
                  id="sponsor-email"
                  type="email"
                  autoComplete="email"
                  value={field.state.value}
                  onChange={(e) => field.handleChange(e.target.value)}
                  className="text-input"
                />
                {err && <span className={errorCls}>{err}</span>}
              </label>
            );
          }}
        </form.Field>
      </div>

      <form.Field name="company">
        {(field) => {
          const err = field.state.meta.errors?.[0]?.message;
          return (
            <label htmlFor="sponsor-company" className="grid gap-1.5">
              <span className={labelSpanCls}>Company</span>
              <input
                id="sponsor-company"
                type="text"
                autoComplete="organization"
                value={field.state.value}
                onChange={(e) => field.handleChange(e.target.value)}
                className="text-input"
              />
              {err && <span className={errorCls}>{err}</span>}
            </label>
          );
        }}
      </form.Field>

      <form.Field name="message">
        {(field) => {
          const err = field.state.meta.errors?.[0]?.message;
          return (
            <label htmlFor="sponsor-message" className="grid gap-1.5">
              <span className={labelSpanCls}>Message</span>
              <textarea
                id="sponsor-message"
                value={field.state.value}
                onChange={(e) => field.handleChange(e.target.value)}
                rows={5}
                className="text-input h-auto resize-none py-2"
              />
              {err && <span className={errorCls}>{err}</span>}
            </label>
          );
        }}
      </form.Field>

      <Button
        disabled={isSubmitting}
        type="submit"
        className="btn-primary h-10 w-full"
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
