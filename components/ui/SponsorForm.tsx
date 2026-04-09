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
              <label htmlFor="sponsor-name" className="grid gap-2">
                <span className="text-xs tracking-[0.26em] text-muted-foreground">
                  NAME
                </span>
                <input
                  id="sponsor-name"
                  type="text"
                  autoComplete="name"
                  value={field.state.value}
                  onChange={(e) => field.handleChange(e.target.value)}
                  className="h-10 w-full rounded-none border border-border bg-background/30 px-3 text-sm text-foreground outline-none ring-0 focus:border-(--accent-hex) focus:ring-1 focus:ring-(--accent-hex)/30"
                />
                {err && (
                  <span className="text-xs text-red-400">{err}</span>
                )}
              </label>
            );
          }}
        </form.Field>

        <form.Field name="email">
          {(field) => {
            const err = field.state.meta.errors?.[0]?.message;
            return (
              <label htmlFor="sponsor-email" className="grid gap-2">
                <span className="text-xs tracking-[0.26em] text-muted-foreground">
                  EMAIL
                </span>
                <input
                  id="sponsor-email"
                  type="email"
                  autoComplete="email"
                  value={field.state.value}
                  onChange={(e) => field.handleChange(e.target.value)}
                  className="h-10 w-full rounded-none border border-border bg-background/30 px-3 text-sm text-foreground outline-none ring-0 focus:border-(--accent-hex) focus:ring-1 focus:ring-(--accent-hex)/30"
                />
                {err && (
                  <span className="text-xs text-red-400">{err}</span>
                )}
              </label>
            );
          }}
        </form.Field>
      </div>

      <form.Field name="company">
        {(field) => {
          const err = field.state.meta.errors?.[0]?.message;
          return (
            <label htmlFor="sponsor-company" className="grid gap-2">
              <span className="text-xs tracking-[0.26em] text-muted-foreground">
                COMPANY
              </span>
              <input
                id="sponsor-company"
                type="text"
                autoComplete="organization"
                value={field.state.value}
                onChange={(e) => field.handleChange(e.target.value)}
                className="h-10 w-full rounded-none border border-border bg-background/30 px-3 text-sm text-foreground outline-none ring-0 focus:border-(--accent-hex) focus:ring-1 focus:ring-(--accent-hex)/30"
              />
              {err && (
                <span className="text-xs text-red-400">{err}</span>
              )}
            </label>
          );
        }}
      </form.Field>

      <form.Field name="message">
        {(field) => {
          const err = field.state.meta.errors?.[0]?.message;
          return (
            <label htmlFor="sponsor-message" className="grid gap-2">
              <span className="text-xs tracking-[0.26em] text-muted-foreground">
                MESSAGE
              </span>
              <textarea
                id="sponsor-message"
                value={field.state.value}
                onChange={(e) => field.handleChange(e.target.value)}
                rows={5}
                className="w-full resize-none rounded-none border border-border bg-background/30 px-3 py-2 text-sm text-foreground outline-none ring-0 focus:border-(--accent-hex) focus:ring-1 focus:ring-(--accent-hex)/30"
              />
              {err && (
                <span className="text-xs text-red-400">{err}</span>
              )}
            </label>
          );
        }}
      </form.Field>

      <div className="flex items-center gap-3">
        <Button
          disabled={isSubmitting}
          type="submit"
          className="rounded-none flex-1"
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
      </div>
    </form>
  );
}
