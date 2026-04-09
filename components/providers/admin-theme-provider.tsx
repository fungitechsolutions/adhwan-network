"use client";

import * as React from "react";

type AdminTheme = "dark" | "light";

type AdminThemeContextType = {
  theme: AdminTheme;
  setTheme: (theme: AdminTheme) => void;
  toggleTheme: () => void;
};

const AdminThemeContext = React.createContext<AdminThemeContextType | null>(
  null
);

const STORAGE_KEY = "admin-theme";

export function useAdminTheme() {
  const context = React.useContext(AdminThemeContext);
  if (!context) {
    throw new Error("useAdminTheme must be used within AdminThemeProvider");
  }
  return context;
}

export function AdminThemeProvider({
  children,
  defaultTheme = "dark",
}: {
  children: React.ReactNode;
  defaultTheme?: AdminTheme;
}) {
  const [theme, setThemeState] = React.useState<AdminTheme>(defaultTheme);
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY) as AdminTheme | null;
    if (stored === "dark" || stored === "light") {
      setThemeState(stored);
    }
    setMounted(true);
  }, []);

  const setTheme = React.useCallback((t: AdminTheme) => {
    setThemeState(t);
    localStorage.setItem(STORAGE_KEY, t);
  }, []);

  const toggleTheme = React.useCallback(() => {
    setTheme(theme === "dark" ? "light" : "dark");
  }, [theme, setTheme]);

  const value = React.useMemo(
    () => ({ theme, setTheme, toggleTheme }),
    [theme, setTheme, toggleTheme]
  );

  return (
    <AdminThemeContext.Provider value={value}>
      <div
        data-admin-theme={mounted ? theme : defaultTheme}
        className="flex min-h-dvh flex-col"
      >
        {children}
      </div>
    </AdminThemeContext.Provider>
  );
}
