import { getUserDecks } from "@/db/queries";
import { auth } from "@clerk/nextjs/server";
import { Protect } from "@clerk/nextjs";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { FileText, Crown } from "lucide-react";
import Link from "next/link";
import { CreateDeckDialog } from "./components/CreateDeckDialog";
import DashboardDeckList from "./components/DashboardDeckList";

export const metadata = {
  title: "Dashboard",
};

export default async function DashboardPage() {
  const userDecks = await getUserDecks();

  const { has } = await auth();
  const hasUnlimitedDecks = has({ feature: "unlimited_decks" });
  const hasThreeDeckLimit = has({ feature: "3_deck_limit" });

  const deckCount = userDecks.length;
  const isAtFreeLimit = hasThreeDeckLimit && deckCount >= 3;
  const isNearFreeLimit = hasThreeDeckLimit && deckCount >= 2;

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h1 className="mb-2 text-3xl font-bold">Dashboard</h1>
          <p className="text-muted-foreground">
            Manage your flashcard decks and pick up your last study session.
          </p>
        </div>
        <div className="flex items-center gap-2">
          {hasUnlimitedDecks && (
            <Badge variant="secondary" className="flex items-center gap-1">
              <Crown className="h-3 w-3" />
              Pro Plan - {deckCount} decks
            </Badge>
          )}
          {hasThreeDeckLimit && (
            <Badge variant="outline">{deckCount}/3 decks</Badge>
          )}
        </div>
      </div>

      {isNearFreeLimit && !isAtFreeLimit && (
        <Alert className="mb-6">
          <Crown className="h-4 w-4" />
          <AlertDescription>
            You&apos;re using {deckCount} of 3 free decks.{" "}
            <Link href="/pricing" className="underline underline-offset-4">
              Upgrade to Pro
            </Link>{" "}
            for unlimited decks and AI flashcard generation.
          </AlertDescription>
        </Alert>
      )}

      {isAtFreeLimit && (
        <Alert className="mb-6">
          <Crown className="h-4 w-4" />
          <AlertDescription>
            You&apos;ve reached the limit of 3 decks on the free plan.{" "}
            <Link href="/pricing" className="underline underline-offset-4">
              Upgrade to Pro
            </Link>{" "}
            to create unlimited decks.
          </AlertDescription>
        </Alert>
      )}

      {userDecks.length > 0 ? (
        <DashboardDeckList decks={userDecks} />
      ) : (
        <Card className="py-12 text-center">
          <CardContent className="pt-6">
            <div className="mb-4 text-muted-foreground">
              <FileText className="mx-auto h-16 w-16" />
            </div>
            <CardTitle className="mb-2 text-lg">No decks yet</CardTitle>
            <CardDescription className="mb-6">
              Get started by creating your first flashcard deck
            </CardDescription>
            <CreateDeckDialog size="lg" />
          </CardContent>
        </Card>
      )}

      {userDecks.length > 0 && (
        <div className="mt-8 text-center">
          <Protect
            feature="unlimited_decks"
            fallback={
              isAtFreeLimit ? (
                <Button disabled variant="outline" size="lg">
                  Upgrade to create more decks
                </Button>
              ) : (
                <CreateDeckDialog size="lg" variant="outline" />
              )
            }
          >
            <CreateDeckDialog size="lg" variant="outline" />
          </Protect>
        </div>
      )}
    </div>
  );
}
