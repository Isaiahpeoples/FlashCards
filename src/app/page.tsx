import { SignUpButton, SignedIn, SignedOut } from "@clerk/nextjs";
import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import Link from "next/link";
import {
  Brain,
  Layers,
  Sparkles,
  TimerReset,
  CheckCircle2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import DemoUserButton from "@/components/DemoUserButton";
import LandingPreviewCard from "@/components/LandingPreviewCard";

const features = [
  {
    icon: Layers,
    title: "Organized decks",
    description:
      "Create decks for each subject, add cards by hand, and keep everything tied to your account.",
  },
  {
    icon: Sparkles,
    title: "AI card generation",
    description:
      "Describe a topic and generate a full set of study cards when you upgrade to Pro.",
  },
  {
    icon: Brain,
    title: "Focused study mode",
    description:
      "Flip cards, mark what you know, shuffle the deck, and finish with a session score.",
  },
  {
    icon: TimerReset,
    title: "Progress that sticks",
    description:
      "See your last score on each deck so you know what to review next.",
  },
];

export default async function Home() {
  const { userId } = await auth();

  if (userId) {
    redirect("/dashboard");
  }

  return (
    <div>
      <section className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:px-8 lg:py-24">
        <div className="space-y-6">
          <Badge variant="secondary">AI-powered study decks</Badge>
          <div className="space-y-4">
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
              Study smarter with flashcards that stay organized.
            </h1>
            <p className="max-w-xl text-lg text-muted-foreground">
              Build decks, generate cards from a topic, and review with a clean
              study session. Try the demo to open a ready-made account.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <SignedOut>
              <SignUpButton mode="modal" fallbackRedirectUrl="/dashboard">
                <Button size="lg">Start free</Button>
              </SignUpButton>
              <DemoUserButton label="Try the demo" />
              <Button size="lg" variant="ghost" asChild>
                <Link href="/pricing">View pricing</Link>
              </Button>
            </SignedOut>
            <SignedIn>
              <Button size="lg" asChild>
                <Link href="/dashboard">Go to dashboard</Link>
              </Button>
            </SignedIn>
          </div>
        </div>
        <LandingPreviewCard />
      </section>

      <section id="features" className="border-y border-border bg-card/40">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="mb-10 max-w-2xl">
            <h2 className="text-3xl font-bold">Everything you need to review</h2>
            <p className="mt-3 text-muted-foreground">
              Flash Cards keeps deck management, AI generation, and study
              sessions in one place.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            {features.map((feature) => (
              <Card key={feature.title}>
                <CardHeader>
                  <feature.icon className="mb-2 h-6 w-6" />
                  <CardTitle>{feature.title}</CardTitle>
                  <CardDescription>{feature.description}</CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-3">
          {[
            {
              step: "01",
              title: "Create a deck",
              copy: "Name the subject and add a short description so AI generation has context.",
            },
            {
              step: "02",
              title: "Add or generate cards",
              copy: "Write cards yourself, or generate a set of prompts and answers with Pro.",
            },
            {
              step: "03",
              title: "Study and score",
              copy: "Flip through the deck, mark each card, and save the session result.",
            },
          ].map((item) => (
            <div key={item.step} className="space-y-3">
              <p className="text-sm font-semibold text-muted-foreground">
                {item.step}
              </p>
              <h3 className="text-xl font-semibold">{item.title}</h3>
              <p className="text-muted-foreground">{item.copy}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="border-t border-border">
        <div className="mx-auto grid max-w-6xl gap-6 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:px-8">
          <Card>
            <CardHeader>
              <CardTitle>Free</CardTitle>
              <CardDescription>Start studying with the essentials.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3 text-sm text-muted-foreground">
              <p className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-foreground" />
                Up to 3 decks
              </p>
              <p className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-foreground" />
                Manual card creation
              </p>
              <p className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-foreground" />
                Study sessions and scores
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Pro</CardTitle>
              <CardDescription>Unlock AI generation and unlimited decks.</CardDescription>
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
              <p className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-foreground" />
                Billing portal for plan changes
              </p>
              <Button className="mt-4" asChild>
                <Link href="/pricing">Compare plans</Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}
