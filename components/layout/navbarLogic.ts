"use client";

import { useEffect, useState } from "react";
import { onAuthStateChanged, User } from "firebase/auth";
import { auth } from "@/lib/firebase";
import { usePathname } from "next/navigation";

export type NavToggle = { href: string; label: string } | null;

export function getNavToggle(pathname?: string | null): NavToggle {
  if (!pathname) return null;
  if (pathname.startsWith("/calculator")) {
    return { href: "/inventory", label: "Go to Inventory" };
  }
  if (pathname.startsWith("/inventory")) {
    return { href: "/calculator", label: "Go to Calculator" };
  }
  return null;
}

export function useNavbarLogic() {
  const [user, setUser] = useState<User | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => onAuthStateChanged(auth, setUser), []);

  const pathname = usePathname();
  const toggle = getNavToggle(pathname);

  const isLoggedIn = !!user;
  const isLoggedOut = !user;

  const showBurger = isLoggedIn;
  const showMobileSignIn = isLoggedOut;

  return {
    user,
    toggle,
    menuOpen,
    setMenuOpen,
    isLoggedIn,
    isLoggedOut,
  };
}
