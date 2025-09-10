"use client";

import { useEffect, useState } from "react";
import { onAuthStateChanged, User } from "firebase/auth";
import { auth } from "@/lib/firebase";

export function Greeting() {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, setUser);
    return () => unsubscribe();
  }, []);

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return "Good morning";
    if (hour < 18) return "Good afternoon";
    return "Good evening";
  };

  if (!user) return null;

  return (
    <p className="text-lg sm:text-xl font-semibold text-accent truncate max-w-[50vw] sm:max-w-none">
      {getGreeting()}
      {user.displayName && (
        <>
          , <span className="capitalize">{user.displayName.split(" ")[0]}</span>
        </>
      )}
    </p>
  );
}
