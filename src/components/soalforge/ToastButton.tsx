"use client";

import { useEffect, useState } from "react";

export function ToastButton({
  children,
  message,
  className = "",
}: {
  children: React.ReactNode;
  message: string;
  className?: string;
}) {
  const [toast, setToast] = useState(false);

  useEffect(() => {
    if (!toast) return;
    const id = window.setTimeout(() => setToast(false), 2200);
    return () => window.clearTimeout(id);
  }, [toast]);

  return (
    <>
      <button type="button" onClick={() => setToast(true)} className={className}>
        {children}
      </button>
      {toast && (
        <div className="fixed bottom-5 left-1/2 z-50 -translate-x-1/2 rounded-lg border border-primary-fixed bg-white px-5 py-3 text-sm font-semibold text-primary shadow-xl">
          {message}
        </div>
      )}
    </>
  );
}
