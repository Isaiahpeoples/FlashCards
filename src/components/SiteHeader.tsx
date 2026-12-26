"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  SignInButton,
  SignUpButton,
  SignedIn,
  SignedOut,
  UserButton,
} from "@clerk/nextjs";
import { Layers } from "lucide-react";
import { Button } from "@/components/ui/button";
import DemoUserButton from "@/components/DemoUserButton";
import DemoResetGate from "@/components/DemoResetGate";
import { cn } from "@/lib/utils";

const navLinkClass =
  "text-sm text-muted-foreground transition-colors hover:text-foreground";

export default function SiteHeader() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <Layers className="h-4 w-4" />
          </span>
          <span className="whitespace-nowrap text-lg font-semibold tracking-tight">
            Flash Cards
          </span>
        </Link>

        <nav className="hidden items-center gap-6 md:flex">
          <SignedOut>
            <Link
              href="/#features"
              className={cn(navLinkClass, pathname === "/" && "text-foreground")}
            >
              Features
            </Link>
          </SignedOut>
          <SignedIn>
            <Link
              href="/dashboard"
              className={cn(
                navLinkClass,
                pathname.startsWith("/dashboard") && "text-foreground"
              )}
            >
              Dashboard
            </Link>
          </SignedIn>
          <Link
            href="/pricing"
            className={cn(
              navLinkClass,
              pathname.startsWith("/pricing") && "text-foreground"
            )}
          >
            Pricing
          </Link>
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <Link
            href="/pricing"
            className="text-sm text-muted-foreground hover:text-foreground md:hidden"
          >
            Pricing
          </Link>
          <SignedOut>
            <div className="hidden sm:block">
              <DemoUserButton variant="ghost" label="Demo" />
            </div>
            <SignInButton mode="modal">
              <Button variant="ghost">Sign In</Button>
            </SignInButton>
            <SignUpButton mode="modal">
              <Button>Sign Up</Button>
            </SignUpButton>
          </SignedOut>
          <SignedIn>
            <DemoResetGate variant="ghost" />
            <Button variant="ghost" className="md:hidden" asChild>
              <Link href="/dashboard">Dashboard</Link>
            </Button>
            <UserButton afterSignOutUrl="/" />
          </SignedIn>
        </div>
      </div>
    </header>
  );
}
