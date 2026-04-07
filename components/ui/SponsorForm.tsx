"use client";

import { useId, useState } from "react";
import { Button } from "@/components/ui/button";

type SponsorFormState = {
  name: string;
  email: string;
  company: string;
  message: string;
};

const initialState: SponsorFormState = {
  name: "",
  email: "",
  company: "",
  message: "",
};

export function SponsorForm() {
  const formId = useId();
  const [state, setState] = useState<SponsorFormState>(initialState);

  function onChange<K extends keyof SponsorFormState>(
    key: K,
    value: SponsorFormState[K],
  ) {
    setState((s) => ({ ...s, [key]: value }));
  }

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    // Backend wiring later — for now, keep it explicit and inspectable.
    console.log("[SponsorInquiry]", state);
    setState(initialState);
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <Field
          id={`${formId}-name`}
          label="Name"
          value={state.name}
          onChange={(v) => onChange("name", v)}
          autoComplete="name"
        />
        <Field
          id={`${formId}-email`}
          label="Email"
          type="email"
          value={state.email}
          onChange={(v) => onChange("email", v)}
          autoComplete="email"
        />
      </div>

      <Field
        id={`${formId}-company`}
        label="Company"
        value={state.company}
        onChange={(v) => onChange("company", v)}
        autoComplete="organization"
      />

      <Field
        id={`${formId}-message`}
        label="Message"
        value={state.message}
        onChange={(v) => onChange("message", v)}
        textarea
      />

      <div className="flex items-center gap-3">
        <Button type="submit" className="rounded-none flex-1">
          Send inquiry
        </Button>
        {/* <p className="text-xs text-muted-foreground">
          No backend yet — submits to console.
        </p> */}
      </div>
    </form>
  );
}

function Field({
  id,
  label,
  value,
  onChange,
  type = "text",
  textarea = false,
  autoComplete,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (v: string) => void;
  type?: React.HTMLInputTypeAttribute;
  textarea?: boolean;
  autoComplete?: string;
}) {
  return (
    <label htmlFor={id} className="grid gap-2">
      <span className="text-xs tracking-[0.26em] text-muted-foreground">
        {label.toUpperCase()}
      </span>
      {textarea ? (
        <textarea
          id={id}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          rows={5}
          className="w-full resize-none rounded-none border border-border bg-background/30 px-3 py-2 text-sm text-foreground outline-none ring-0 focus:border-(--accent-hex) focus:ring-1 focus:ring-(--accent-hex)/30"
        />
      ) : (
        <input
          id={id}
          type={type}
          value={value}
          autoComplete={autoComplete}
          onChange={(e) => onChange(e.target.value)}
          className="h-10 w-full rounded-none border border-border bg-background/30 px-3 text-sm text-foreground outline-none ring-0 focus:border-(--accent-hex) focus:ring-1 focus:ring-(--accent-hex)/30"
        />
      )}
    </label>
  );
}
