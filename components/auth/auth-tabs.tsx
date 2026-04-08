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
      className="relative min-h-screen flex items-center justify-center bg-background px-4 py-10 sm:px-6 lg:px-8"
    >
      <div className="pointer-events-none absolute inset-0 opacity-[0.05] bg-[radial-gradient(circle_at_1px_1px,rgba(240,237,232,0.85)_1px,transparent_0)] bg-size-[18px_18px]" />
      <div className="pointer-events-none absolute left-1/2 top-[-120px] h-[420px] w-[740px] -translate-x-1/2 rounded-full bg-(--secondary-hex)/10 blur-[120px]" />

      <div className="relative mx-auto flex w-full max-w-md flex-col border border-border bg-card/70 p-5 backdrop-blur-sm sm:p-6">
        <div className="mb-5 flex items-center gap-3 border-b border-border pb-4">
          <div className="relative size-14 shrink-0 overflow-hidden border border-border bg-background/20">
            <Image
              src="/assets/adhwan-network.PNG"
              alt="Adhwan Network logo"
              fill
              className="object-contain p-1"
              sizes="56px"
              priority
            />
          </div>
          <div>
            <p className="text-xs tracking-[0.28em] text-muted-foreground">
              WELCOME
            </p>
            <h1 className="font-heading text-4xl leading-none tracking-[0.08em]">
              Adhwan Network
            </h1>
          </div>
        </div>

        <div className="mb-5 grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={() => setTab("login")}
            className={cn(
              "h-10 rounded-none border text-xs tracking-[0.24em] uppercase transition-colors",
              tab === "login"
                ? "border-(--accent-hex) bg-background/40 text-foreground"
                : "border-border bg-background/20 text-muted-foreground hover:text-foreground",
            )}
          >
            Login
          </button>
          <button
            type="button"
            onClick={() => setTab("signup")}
            className={cn(
              "h-10 rounded-none border text-xs tracking-[0.24em] uppercase transition-colors",
              tab === "signup"
                ? "border-(--accent-hex) bg-background/40 text-foreground"
                : "border-border bg-background/20 text-muted-foreground hover:text-foreground",
            )}
          >
            Signup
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
                      <FieldError className="text-red-400">{err}</FieldError>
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
                      <FieldError className="text-red-400">{err}</FieldError>
                    )}
                  </>
                );
              }}
            </loginForm.Field>

            <Button
              disabled={isLoggingIn}
              type="submit"
              className="w-full rounded-none"
            >
              {isLoggingIn ? <SpinnerIcon /> : "Login"}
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
                      <FieldError className="text-red-400">{err}</FieldError>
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
                      <FieldError className="text-red-400">{err}</FieldError>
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
                      <FieldError className="text-red-400">{err}</FieldError>
                    )}
                  </>
                );
              }}
            </signupForm.Field>

            <Button
              disabled={isSigningUP}
              type="submit"
              className="w-full rounded-none"
            >
              {isSigningUP ? <SpinnerIcon /> : "Signup"}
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
    <label htmlFor={id} className="grid gap-2">
      <span className="text-xs tracking-[0.24em] uppercase text-muted-foreground">
        {label}
      </span>
      <input
        id={id}
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="h-11 w-full rounded-none border border-border bg-background/30 px-3 text-sm text-foreground outline-none ring-0 focus:border-(--accent-hex) focus:ring-1 focus:ring-(--accent-hex)/30"
      />
    </label>
  );
}
