"use client";

import { useId, useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "@tanstack/react-form";
import { SpinnerIcon } from "@phosphor-icons/react";
import { authClient } from "@/lib/auth/auth-client";
import { loginSchema, signupSchema } from "@/types/auth/auth.types";

const UNREACHABLE =
  "We couldn't reach the server. Check your connection and try again.";

type AuthError = { status: number; message?: string };

function explain({ status, message }: AuthError) {
  if (status === 401) return "That email and password don't match.";
  if (status === 429) return "Too many tries. Wait a minute, then try again.";
  if (status >= 500 || !message) return UNREACHABLE;
  return message;
}

/** The crew login. Sign-up only shows when the server allows it. */
export default function AuthTabs({ allowSignUp }: { allowSignUp: boolean }) {
  const [signingUp, setSigningUp] = useState(false);
  return (
    <>
      {signingUp ? <SignUpForm /> : <LoginForm />}
      {allowSignUp ? (
        <button
          type="button"
          onClick={() => setSigningUp((on) => !on)}
          className="pass-focus mt-6 min-h-11 cursor-pointer text-base underline underline-offset-4"
        >
          {signingUp ? "I already have an account" : "Create an admin account"}
        </button>
      ) : null}
    </>
  );
}

function LoginForm() {
  const router = useRouter();
  const [failure, setFailure] = useState("");
  const form = useForm({
    defaultValues: { email: "", password: "" },
    validators: { onSubmit: loginSchema },
    onSubmit: async ({ value }) => {
      setFailure("");
      try {
        const { error } = await authClient.signIn.email(value);
        if (error) setFailure(explain(error));
        else router.replace("/admin");
      } catch {
        setFailure(UNREACHABLE);
      }
    },
  });

  return (
    <form
      noValidate
      onSubmit={(e) => {
        e.preventDefault();
        form.handleSubmit();
      }}
    >
      <Heading>Log in</Heading>
      <form.Field name="email">
        {(field) => (
          <Field
            label="Email"
            type="email"
            autoComplete="username"
            value={field.state.value}
            error={field.state.meta.errors[0]?.message}
            onChange={field.handleChange}
          />
        )}
      </form.Field>
      <form.Field name="password">
        {(field) => (
          <Field
            label="Password"
            type="password"
            autoComplete="current-password"
            value={field.state.value}
            error={field.state.meta.errors[0]?.message}
            onChange={field.handleChange}
          />
        )}
      </form.Field>
      <Failure>{failure}</Failure>
      <form.Subscribe selector={(s) => s.isSubmitting}>
        {(busy) => <Submit busy={busy}>Log in</Submit>}
      </form.Subscribe>
    </form>
  );
}

function SignUpForm() {
  const router = useRouter();
  const [failure, setFailure] = useState("");
  const form = useForm({
    defaultValues: { name: "", email: "", password: "" },
    validators: { onSubmit: signupSchema },
    onSubmit: async ({ value }) => {
      setFailure("");
      try {
        const { error } = await authClient.signUp.email(value);
        if (error) setFailure(explain(error));
        else router.replace("/admin");
      } catch {
        setFailure(UNREACHABLE);
      }
    },
  });

  return (
    <form
      noValidate
      onSubmit={(e) => {
        e.preventDefault();
        form.handleSubmit();
      }}
    >
      <Heading>New account</Heading>
      <form.Field name="name">
        {(field) => (
          <Field
            label="Name"
            autoComplete="name"
            value={field.state.value}
            error={field.state.meta.errors[0]?.message}
            onChange={field.handleChange}
          />
        )}
      </form.Field>
      <form.Field name="email">
        {(field) => (
          <Field
            label="Email"
            type="email"
            autoComplete="username"
            value={field.state.value}
            error={field.state.meta.errors[0]?.message}
            onChange={field.handleChange}
          />
        )}
      </form.Field>
      <form.Field name="password">
        {(field) => (
          <Field
            label="Password"
            type="password"
            autoComplete="new-password"
            value={field.state.value}
            error={field.state.meta.errors[0]?.message}
            onChange={field.handleChange}
          />
        )}
      </form.Field>
      <Failure>{failure}</Failure>
      <form.Subscribe selector={(s) => s.isSubmitting}>
        {(busy) => <Submit busy={busy}>Create account</Submit>}
      </form.Subscribe>
    </form>
  );
}

function Heading({ children }: { children: string }) {
  return (
    <h2 className="display text-[clamp(2.5rem,5vw,3.5rem)] leading-none">
      {children}
    </h2>
  );
}

function Field({
  label,
  value,
  error,
  onChange,
  type = "text",
  autoComplete,
}: {
  label: string;
  value: string;
  error?: string;
  onChange: (value: string) => void;
  type?: "text" | "email" | "password";
  autoComplete: string;
}) {
  const id = useId();
  const [shown, setShown] = useState(false);
  const secret = type === "password";
  return (
    <div className="mt-6">
      <label htmlFor={id} className="text-base font-semibold">
        {label}
      </label>
      <div className="relative">
        <input
          id={id}
          type={secret && shown ? "text" : type}
          autoComplete={autoComplete}
          value={value}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${id}-error` : undefined}
          onChange={(e) => onChange(e.target.value)}
          className={secret ? "pass-input pr-20" : "pass-input"}
        />
        {secret ? (
          <button
            type="button"
            aria-label={shown ? "Hide password" : "Show password"}
            onClick={() => setShown((on) => !on)}
            className="pass-focus absolute right-0 bottom-0 h-12 cursor-pointer px-2 text-base font-semibold"
          >
            {shown ? "Hide" : "Show"}
          </button>
        ) : null}
      </div>
      {error ? (
        <p id={`${id}-error`} className="mt-2 text-base font-semibold">
          <span className="bg-black box-decoration-clone px-2 py-1">
            {error}
          </span>
        </p>
      ) : null}
    </div>
  );
}

function Failure({ children }: { children: string }) {
  return (
    <div role="alert">
      {children ? (
        <p className="mt-6 bg-black px-4 py-3 text-base font-semibold">
          {children}
        </p>
      ) : null}
    </div>
  );
}

function Submit({ busy, children }: { busy: boolean; children: string }) {
  return (
    <button
      type="submit"
      disabled={busy}
      className="btn-fill pass-focus display mt-8 flex min-h-14 w-full items-center justify-center gap-3 bg-black px-8 text-2xl text-white [--fill:var(--brand-green)] disabled:cursor-wait"
    >
      {busy ? <SpinnerIcon aria-hidden className="animate-spin" /> : null}
      {busy ? "One moment" : children}
    </button>
  );
}
