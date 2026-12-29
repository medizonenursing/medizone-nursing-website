"use client";

import { type ButtonHTMLAttributes, type ReactNode } from "react";
import { useModal } from "@/context/ModalContext";

interface BookConsultationButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
}

/**
 * Opens the global WelcomeModal consultation flow.
 * Use this for any "Book Consultation" CTA across the site.
 */
export default function BookConsultationButton({
  children,
  className = "",
  type = "button",
  onClick,
  ...props
}: BookConsultationButtonProps) {
  const { openModal } = useModal();

  return (
    <button
      type={type}
      className={className}
      onClick={(event) => {
        onClick?.(event);
        if (!event.defaultPrevented) {
          openModal();
        }
      }}
      {...props}
    >
      {children}
    </button>
  );
}
