"use client";

import { useState } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

import { useForm } from "@tanstack/react-form";
import { loginSchema, signupSchema } from "@/types/auth/auth.types";
import { toast } from "sonner";
import { authClient } from "@/lib/auth/auth-client";
import { useRouter } from "next/navigation";
import { FieldError } from "../ui/field";
import { SpinnerIcon } from "@phosphor-icons/react";

type AuthTab = "login" | "signup";

export default function AuthTabs(): React.JSX.Element {
  const [tab, setTab] = useState<AuthTab>("login");
  const [isSigningUP, setIsSigningUP] = useState<boolean>(false);
  const [isLoggingIn, setIsLoggingIn] = useState<boolean>(false);
  const router = useRouter();

  const signupForm = useForm({
    defaultValues: {
      name: "",
      email: "",
      password: "",
    },
    validators: { onSubmit: signupSchema },
    onSubmit: async ({ value }) => {
      setIsSigningUP(true);
      await authClient.signUp.email(value, {
        onSuccess: () => {
          toast.success("Account created! Redirecting.....");
          signupForm.reset();
          setIsSigningUP(false);
          router.replace("/admin");
        },
        onError: ({ error }) => {
          toast.error(error.message, {
            className: "text-slate-50",
          });
          setIsSigningUP(false);
        },
      });
    },
  });

  const loginForm = useForm({
    defaultValues: { email: "", password: "" },
    validators: { onSubmit: loginSchema },
    onSubmit: async ({ value }) => {
      setIsLoggingIn(true);
      await authClient.signIn.email(value, {
        onSuccess: () => {
          setIsLoggingIn(false);
          toast.success("Logged in successfully!");
          loginForm.reset();
          router.replace("/admin");
        },
        onError: ({ error }) => {
          setIsLoggingIn(false);
          toast.error(error.message);
        },
      });
    },
  });

  return (
    <main
      inert={isLoggingIn || isSigningUP}
      className="hero-mesh relative flex min-h-dvh items-center justify-center px-4 py-16 sm:px-6 lg:px-8"
    >
      <div className="relative mx-auto flex w-full max-w-md flex-col rounded-xl border border-[var(--hairline)] bg-[var(--canvas-elevated)] p-6 shadow-[var(--shadow-float)] sm:p-8">
        <div className="mb-6 flex items-center gap-3 border-b border-[var(--hairline)] pb-5">
          <div className="relative size-12 shrink-0 overflow-hidden rounded-md border border-[var(--hairline)] bg-[var(--canvas)]">
            <Image
              src="/assets/adhwan-network.PNG"
              alt="Adhwan Network logo"
              fill
              className="object-contain p-1 brightness-0 invert"
              sizes="48px"
              priority
            />
          </div>
          <div>
            <p className="font-mono text-[11px] font-medium uppercase tracking-wide text-[var(--mute)]">
              Welcome
            </p>
            <h1 className="text-xl font-semibold tracking-[-0.4px] text-[var(--ink)]">
              Adhwan Network
            </h1>
          </div>
        </div>

        <div className="mb-5 grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={() => setTab("login")}
            className={cn(
              "btn-ghost-sm h-9",
              tab === "login" &&
                "!border-[var(--ink)] !bg-[var(--primary)] !text-[var(--on-primary)]",
            )}
          >
            Log In
          </button>
          <button
            type="button"
            onClick={() => setTab("signup")}
            className={cn(
              "btn-ghost-sm h-9",
              tab === "signup" &&
                "!border-[var(--ink)] !bg-[var(--primary)] !text-[var(--on-primary)]",
            )}
          >
            Sign Up
          </button>
        </div>

        {tab === "login" ? (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              loginForm.handleSubmit();
            }}
            className="space-y-4"
          >
            <loginForm.Field name="email">
              {(field) => {
                const err = field.state.meta.errors?.[0]?.message;
                return (
                  <>
                    <Field
                      id="login-email"
                      label="Email"
                      type="email"
                      value={field.state.value}
                      onChange={(v) => field.handleChange(v)}
                    />
                    {err && (
                      <FieldError className="text-[var(--destructive)]">
                        {err}
                      </FieldError>
                    )}
                  </>
                );
              }}
            </loginForm.Field>
            <loginForm.Field name="password">
              {(field) => {
                const err = field.state.meta.errors?.[0]?.message;
                return (
                  <>
                    <Field
                      id="login-password"
                      label="Password"
                      type="password"
                      value={field.state.value}
                      onChange={(v) => field.handleChange(v)}
                    />
                    {err && (
                      <FieldError className="text-[var(--destructive)]">
                        {err}
                      </FieldError>
                    )}
                  </>
                );
              }}
            </loginForm.Field>

            <Button
              disabled={isLoggingIn}
              type="submit"
              className="btn-nav h-9 w-full"
            >
              {isLoggingIn ? <SpinnerIcon className="animate-spin" /> : "Log In"}
            </Button>
          </form>
        ) : (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              signupForm.handleSubmit();
            }}
            className="space-y-4"
          >
            <signupForm.Field name="name">
              {(field) => {
                const err = field.state.meta.errors?.[0]?.message;
                return (
                  <>
                    <Field
                      id="signup-name"
                      label="Name"
                      value={field.state.value}
                      onChange={(v) => field.handleChange(v)}
                    />
                    {err && (
                      <FieldError className="text-[var(--destructive)]">
                        {err}
                      </FieldError>
                    )}
                  </>
                );
              }}
            </signupForm.Field>
            <signupForm.Field name="email">
              {(field) => {
                const err = field.state.meta.errors?.[0]?.message;
                return (
                  <>
                    <Field
                      id="signup-email"
                      label="Email"
                      type="email"
                      value={field.state.value}
                      onChange={(v) => field.handleChange(v)}
                    />
                    {err && (
                      <FieldError className="text-[var(--destructive)]">
                        {err}
                      </FieldError>
                    )}
                  </>
                );
              }}
            </signupForm.Field>
            <signupForm.Field name="password">
              {(field) => {
                const err = field.state.meta.errors[0]?.message;
                return (
                  <>
                    <Field
                      id="signup-password"
                      label="Password"
                      type="password"
                      value={field.state.value}
                      onChange={(v) => field.handleChange(v)}
                    />
                    {err && (
                      <FieldError className="text-[var(--destructive)]">
                        {err}
                      </FieldError>
                    )}
                  </>
                );
              }}
            </signupForm.Field>

            <Button
              disabled={isSigningUP}
              type="submit"
              className="btn-nav h-9 w-full"
            >
              {isSigningUP ? (
                <SpinnerIcon className="animate-spin" />
              ) : (
                "Sign Up"
              )}
            </Button>
          </form>
        )}
      </div>
    </main>
  );
}

function Field({
  id,
  label,
  value,
  onChange,
  type = "text",
}: {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  type?: React.HTMLInputTypeAttribute;
}) {
  return (
    <label htmlFor={id} className="grid gap-1.5">
      <span className="font-mono text-[11px] font-medium uppercase tracking-wide text-[var(--mute)]">
        {label}
      </span>
      <input
        id={id}
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="text-input"
      />
    </label>
  );
}
