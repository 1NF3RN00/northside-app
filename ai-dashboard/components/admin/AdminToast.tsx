"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { CheckCircle2, XCircle } from "lucide-react";

import { Surface, Text } from "@/components/ui";
import { cn } from "@/lib/utils";

type ToastVariant = "success" | "error";

interface ToastMessage {
  id: number;
  title: string;
  description?: string;
  variant: ToastVariant;
}

interface AdminToastContextValue {
  showSuccess: (title: string, description?: string) => void;
  showError: (title: string, description?: string) => void;
}

const AdminToastContext = createContext<AdminToastContextValue | null>(null);

export function AdminToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const dismiss = useCallback((id: number) => {
    setToasts((current) => current.filter((toast) => toast.id !== id));
  }, []);

  const push = useCallback(
    (variant: ToastVariant, title: string, description?: string) => {
      const id = Date.now() + Math.random();
      setToasts((current) => [...current, { id, title, description, variant }]);

      window.setTimeout(() => dismiss(id), 4000);
    },
    [dismiss],
  );

  const value = useMemo(
    () => ({
      showSuccess: (title: string, description?: string) =>
        push("success", title, description),
      showError: (title: string, description?: string) =>
        push("error", title, description),
    }),
    [push],
  );

  return (
    <AdminToastContext.Provider value={value}>
      {children}
      <div
        aria-live="polite"
        className="pointer-events-none fixed bottom-6 right-6 z-[var(--z-toast)] flex w-full max-w-sm flex-col gap-3 px-4 sm:px-0"
      >
        {toasts.map((toast) => (
          <Surface
            key={toast.id}
            variant="elevated"
            radius="md"
            padding="md"
            className={cn(
              "pointer-events-auto border shadow-panel",
              toast.variant === "success"
                ? "border-green-500/30"
                : "border-destructive-border",
            )}
          >
            <div className="flex items-start gap-3">
              {toast.variant === "success" ? (
                <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-green-300" />
              ) : (
                <XCircle size={18} className="mt-0.5 shrink-0 text-red-300" />
              )}
              <div className="min-w-0">
                <Text variant="body" className="font-semibold">
                  {toast.title}
                </Text>
                {toast.description && (
                  <Text variant="caption" className="mt-1 text-muted-subtle">
                    {toast.description}
                  </Text>
                )}
              </div>
            </div>
          </Surface>
        ))}
      </div>
    </AdminToastContext.Provider>
  );
}

export function useAdminToast() {
  const context = useContext(AdminToastContext);
  if (!context) {
    throw new Error("useAdminToast must be used within AdminToastProvider");
  }
  return context;
}
