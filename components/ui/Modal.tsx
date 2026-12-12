"use client";

import { AnimatePresence, motion } from "motion/react";
import { X } from "lucide-react";
import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { cn } from "@/lib/cn";

type ModalProps = {
  open: boolean;
  onClose: () => void;
  label: string;
  children: React.ReactNode;
  className?: string;
  /** Extra controls placed in the top bar, left of the close button. */
  toolbar?: React.ReactNode;
  title?: React.ReactNode;
  onKeyDown?: (e: KeyboardEvent) => void;
};

/** Accessible dialog: focus moves in and is trapped, Escape closes, focus returns to the opener, page scroll locks. */
export function Modal({ open, onClose, label, children, className, toolbar, title, onKeyDown }: ModalProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  const keyRef = useRef(onKeyDown);
  const closeRef = useRef(onClose);
  useEffect(() => {
    keyRef.current = onKeyDown;
    closeRef.current = onClose;
  });

  useEffect(() => {
    if (!open) return;
    const opener = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const t = window.setTimeout(() => panelRef.current?.querySelector<HTMLElement>("[data-autofocus]")?.focus(), 30);

    function handle(e: KeyboardEvent) {
      if (e.key === "Escape") {
        e.preventDefault();
        closeRef.current();
        return;
      }
      if (e.key === "Tab" && panelRef.current) {
        const items = panelRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), iframe, input, select, textarea, [tabindex]:not([tabindex="-1"])',
        );
        if (!items.length) return;
        const first = items[0];
        const last = items[items.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
      keyRef.current?.(e);
    }
    document.addEventListener("keydown", handle);
    return () => {
      window.clearTimeout(t);
      document.removeEventListener("keydown", handle);
      document.body.style.overflow = prevOverflow;
      opener?.focus?.();
    };
  }, [open]);

  if (typeof document === "undefined") return null;

  return createPortal(
    <AnimatePresence>
      {open ? (
        <motion.div
          className="fixed inset-0 z-[80] flex flex-col bg-black/80 backdrop-blur-md"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
        >
          <div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-label={label}
            className={cn("relative mx-auto flex h-full w-full flex-col", className)}
            onMouseDown={(e) => {
              if (e.target === e.currentTarget) onClose();
            }}
          >
            <div className="flex items-center justify-between gap-3 px-4 py-3 text-white sm:px-6">
              <div className="min-w-0 truncate font-mono text-[0.7rem] uppercase tracking-[0.18em] text-white/70">{title}</div>
              <div className="flex shrink-0 items-center gap-2">
                {toolbar}
                <button
                  type="button"
                  data-autofocus
                  onClick={onClose}
                  aria-label="Close"
                  className="grid size-10 place-items-center rounded-full border border-white/25 text-white transition-colors hover:border-white hover:bg-white hover:text-black"
                >
                  <X className="size-4" aria-hidden />
                </button>
              </div>
            </div>
            <motion.div
              className="min-h-0 flex-1"
              initial={{ opacity: 0, scale: 0.98, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              onMouseDown={(e) => {
                if (e.target === e.currentTarget) onClose();
              }}
            >
              {children}
            </motion.div>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>,
    document.body,
  );
}
