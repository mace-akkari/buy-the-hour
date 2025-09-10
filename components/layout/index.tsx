"use client";

import Link from "next/link";
import SignInButton from "@/components/auth/SignInButton";
import { MainLogo } from "@/components/ui/MainLogo";
import { LogoutButton } from "@/components/auth/LogoutButton";
import { useEffect, useState } from "react";
import { onAuthStateChanged, User } from "firebase/auth";
import { auth } from "@/lib/firebase";
import { Greeting } from "@/components/Greeting";

export function Navbar() {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      setUser(firebaseUser);
    });
    return () => unsubscribe();
  }, []);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-background/80 backdrop-blur">
      <nav className="mx-auto max-w-6xl px-4 py-3 flex items-center justify-between">
        <div className="flex items-center">
          <Link
            href="/"
            aria-label="Go to homepage"
            className="flex items-center gap-2 cursor-pointer"
          >
            <MainLogo className="w-8 h-8 text-primary" />
            <span className="font-semibold">Buy the Hour</span>
          </Link>

          {user && (
            <div className="ml-3 sm:hidden">
              <Greeting />
            </div>
          )}
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          {user ? (
            <>
              <div className="hidden sm:block">
                <Greeting />
              </div>
              <LogoutButton />
            </>
          ) : (
            <SignInButton />
          )}
        </div>
      </nav>
    </header>
  );
}

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-white/10">
      <div className="mx-auto max-w-6xl px-4 py-10">
        <p className="text-center text-white/70 text-sm">
          © <time dateTime={String(year)}>{year}</time> Buy the Hour
        </p>
      </div>
    </footer>
  );
}
