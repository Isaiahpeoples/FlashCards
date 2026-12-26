"use client";

import { useUser } from "@clerk/nextjs";
import DemoResetButton from "@/components/DemoResetButton";
import { isDemoEmail } from "@/lib/demoAccount";

export default function DemoResetGate({
  variant = "outline",
  size = "sm",
  className,
}: {
  variant?: "default" | "outline" | "secondary" | "ghost";
  size?: "default" | "sm" | "lg";
  className?: string;
}) {
  const { user, isLoaded } = useUser();
  const email = user?.primaryEmailAddress?.emailAddress;

  if (!isLoaded || !isDemoEmail(email)) {
    return null;
  }

  return (
    <DemoResetButton variant={variant} size={size} className={className} />
  );
}
