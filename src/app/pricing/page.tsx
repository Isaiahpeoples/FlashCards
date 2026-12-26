import { PricingTable, SignedIn, SignedOut, SignUpButton } from "@clerk/nextjs";
import { CheckCircle2 } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import DemoUserButton from "@/components/DemoUserButton";

export const metadata = {
  title: "Pricing",
};

export default function PricingPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto mb-12 max-w-2xl text-center">
        <h1 className="mb-4 text-4xl font-bold tracking-tight">
          Choose your plan
        </h1>
        <p className="text-lg text-muted-foreground">
          Start free with three decks, then upgrade when you want unlimited
          decks and AI flashcard generation.
        </p>
      </div>

      <div className="mb-10 grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Free</CardTitle>
            <CardDescription>For getting a study habit started.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3 text-sm text-muted-foreground">
            <p className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-foreground" />
              3 decks
            </p>
            <p className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-foreground" />
              Manual cards and study mode
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Pro</CardTitle>
            <CardDescription>For heavier study loads and AI decks.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3 text-sm text-muted-foreground">
            <p className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-foreground" />
              Unlimited decks
            </p>
            <p className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-foreground" />
              AI flashcard generation
            </p>
          </CardContent>
        </Card>
      </div>

      <SignedIn>
        <Card className="mx-auto max-w-4xl">
          <CardContent className="p-0">
            <PricingTable />
          </CardContent>
        </Card>
      </SignedIn>

      <SignedOut>
        <div className="flex flex-col items-center gap-3">
          <p className="text-sm text-muted-foreground">
            Create an account to subscribe, or open the demo to explore first.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <SignUpButton mode="modal" fallbackRedirectUrl="/pricing">
              <Button size="lg">Create a free account</Button>
            </SignUpButton>
            <DemoUserButton label="Try the demo" />
          </div>
        </div>
      </SignedOut>
    </div>
  );
}
