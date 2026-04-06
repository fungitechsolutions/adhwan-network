"use client";

import { useState } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type AuthTab = "login" | "signup";

type LoginState = {
  email: string;
  password: string;
};

type SignupState = {
  name: string;
  email: string;
  password: string;
};

const initialLogin: LoginState = {
  email: "",
  password: "",
};

const initialSignup: SignupState = {
  name: "",
  email: "",
  password: "",
};

export default function AuthPage(): React.JSX.Element {
  const [tab, setTab] = useState<AuthTab>("login");
  const [login, setLogin] = useState<LoginState>(initialLogin);
  const [signup, setSignup] = useState<SignupState>(initialSignup);

  function handleLoginSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    console.log("[AdminLogin]", login);
  }

  function handleSignupSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    console.log("[AdminSignup]", signup);
  }

  return (
    <main className="relative min-h-screen flex items-center justify-center bg-background px-4 py-10 sm:px-6 lg:px-8">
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
          <form onSubmit={handleLoginSubmit} className="space-y-4">
            <Field
              id="login-email"
              label="Email"
              type="email"
              value={login.email}
              onChange={(v) => setLogin((s) => ({ ...s, email: v }))}
            />
            <Field
              id="login-password"
              label="Password"
              type="password"
              value={login.password}
              onChange={(v) => setLogin((s) => ({ ...s, password: v }))}
            />

            <Button type="submit" className="w-full rounded-none">
              Login
            </Button>
          </form>
        ) : (
          <form onSubmit={handleSignupSubmit} className="space-y-4">
            <Field
              id="signup-name"
              label="Name"
              value={signup.name}
              onChange={(v) => setSignup((s) => ({ ...s, name: v }))}
            />
            <Field
              id="signup-email"
              label="Email"
              type="email"
              value={signup.email}
              onChange={(v) => setSignup((s) => ({ ...s, email: v }))}
            />
            <Field
              id="signup-password"
              label="Password"
              type="password"
              value={signup.password}
              onChange={(v) => setSignup((s) => ({ ...s, password: v }))}
            />

            <Button type="submit" className="w-full rounded-none">
              Signup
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
