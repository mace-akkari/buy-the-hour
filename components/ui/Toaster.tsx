"use client";
import { Toaster, toast } from "sonner";

export { toast };

export function AppToaster() {
  return (
    <Toaster
      position="top-right"
      richColors
      closeButton
      duration={2500}
      theme="system"
    />
  );
}
