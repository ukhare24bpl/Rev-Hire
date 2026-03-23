"use client";

import { useTheme } from "next-themes";
import Link from "next/link";
import { useUser, UserButton } from "@clerk/nextjs";
import { Button } from "@/components/ui/button";
import { Sun, Moon } from "lucide-react";
import { useState, useEffect } from "react"; 
export default function NavbarActions() {
  const { isSignedIn, isLoaded } = useUser();
  const { setTheme, theme } = useTheme();

  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  if (!isLoaded) return null;

  return (
    <div className="flex items-center gap-3">
      
      {/* Theme Toggle */}
      {mounted && (
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
        >
          {theme === "dark" ? (
            <Sun className="h-4 w-4" />
          ) : (
            <Moon className="h-4 w-4" />
          )}
        </Button>
      )}

      <div className="flex items-center gap-4">
        {!isSignedIn && (
          <Button asChild variant="ghost" size="sm">
            <Link href="/sign-in">Sign In</Link>
          </Button>
        )}

        {isSignedIn && (
          <>
            <Button asChild variant="default" size="sm">
              <Link href="/dashboard">Dashboard</Link>
            </Button>

            <UserButton />
          </>
        )}
      </div>
    </div>
  );
}