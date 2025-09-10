"use client";

import Link from "next/link";
import SignInButton from "@/components/auth/SignInButton";
import { MainLogo } from "@/components/ui/MainLogo";
import { LogoutButton } from "@/components/auth/LogoutButton";
import { Greeting } from "@/components/Greeting";
import { Menu } from "lucide-react";
import { useNavbarLogic } from "./navbarLogic";

export function Navbar() {
  const { user, toggle, menuOpen, setMenuOpen, isLoggedIn, isLoggedOut } =
    useNavbarLogic();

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
        </div>

        <div className="hidden sm:flex items-center gap-3">
          {isLoggedIn ? (
            <>
              <Greeting />
              {toggle && (
                <Link
                  href={toggle.href}
                  className="rounded-md border border-white/10 bg-transparent px-3 py-1.5 text-sm text-text hover:bg-white/10"
                >
                  {toggle.label}
                </Link>
              )}
              <LogoutButton />
            </>
          ) : (
            <SignInButton />
          )}
        </div>

        {isLoggedOut && (
          <div className="sm:hidden">
            <SignInButton />
          </div>
        )}

        {isLoggedIn && (
          <button
            aria-label="Open menu"
            className="sm:hidden rounded-md p-2 hover:bg-white/10 cursor-pointer"
            onClick={() => setMenuOpen((v) => !v)}
          >
            <Menu className="h-5 w-5" />
          </button>
        )}
      </nav>

      {menuOpen && isLoggedIn && (
        <div className="sm:hidden border-t border-white/10 bg-background/95 backdrop-blur px-4 py-3">
          <div className="flex flex-col items-stretch gap-2">
            <div className="w-full flex justify-center px-3 py-2 text-center">
              <Greeting />
            </div>

            {toggle && (
              <Link
                href={toggle.href}
                onClick={() => setMenuOpen(false)}
                className="rounded-md border border-white/10 bg-transparent px-3 py-2 text-sm text-text hover:bg-white/10 text-center"
              >
                {toggle.label}
              </Link>
            )}

            <LogoutButton className="rounded-md border border-white/10 bg-transparent px-3 py-2 text-sm text-text hover:bg-white/10 text-center w-full" />
          </div>
        </div>
      )}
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
