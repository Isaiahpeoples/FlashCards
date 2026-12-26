"use client";

import { useState } from "react";
import { useClerk } from "@clerk/nextjs";
import { RotateCcw } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

export default function DemoResetButton({
  variant = "outline",
  size = "sm",
  className,
}: {
  variant?: "default" | "outline" | "secondary" | "ghost";
  size?: "default" | "sm" | "lg";
  className?: string;
}) {
  const clerk = useClerk();
  const [open, setOpen] = useState(false);
  const [isResetting, setIsResetting] = useState(false);

  const handleReset = async () => {
    setIsResetting(true);
    try {
      const response = await fetch("/api/demo-reset", { method: "POST" });
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Unable to reset the demo account.");
      }

      await clerk.session?.reload();
      toast.success("Demo account reset to the free plan and sample decks.");
      setOpen(false);
      window.location.assign("/dashboard");
    } catch (error) {
      console.error(error);
      toast.error("Unable to reset the demo account.");
      setIsResetting(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant={variant} size={size} className={className}>
          <RotateCcw className="h-4 w-4" />
          Reset demo
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Reset the demo account?</DialogTitle>
          <DialogDescription>
            This restores the free plan, sample decks, and cleared study scores
            so the next visitor can test every feature.
          </DialogDescription>
        </DialogHeader>
        <DialogFooter className="gap-2">
          <Button
            variant="outline"
            onClick={() => setOpen(false)}
            disabled={isResetting}
          >
            Cancel
          </Button>
          <Button onClick={handleReset} disabled={isResetting}>
            {isResetting ? "Resetting..." : "Reset demo"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
