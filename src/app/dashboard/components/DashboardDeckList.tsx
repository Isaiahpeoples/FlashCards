"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { FileText, Search } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";

type DashboardDeck = {
  id: number;
  title: string;
  description: string | null;
  cardCount: number;
  updatedAt: Date;
  lastStudiedAt: Date | null;
  lastAccuracy: number | null;
};

export default function DashboardDeckList({
  decks,
}: {
  decks: DashboardDeck[];
}) {
  const [query, setQuery] = useState("");

  const filteredDecks = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    if (!normalized) return decks;

    return decks.filter((deck) => {
      const haystack = `${deck.title} ${deck.description || ""}`.toLowerCase();
      return haystack.includes(normalized);
    });
  }, [decks, query]);

  return (
    <div className="space-y-6">
      <div className="relative max-w-md">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search decks"
          className="pl-9"
          aria-label="Search decks"
        />
      </div>

      {filteredDecks.length > 0 ? (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredDecks.map((deck) => (
            <Link key={deck.id} href={`/decks/${deck.id}`} className="block">
              <Card className="flex h-full cursor-pointer flex-col transition-shadow hover:shadow-lg">
                <CardHeader className="flex-grow">
                  <CardTitle className="text-xl">{deck.title}</CardTitle>
                  <CardDescription className="min-h-[20px]">
                    {deck.description || "No description"}
                  </CardDescription>
                </CardHeader>
                <Separator />
                <CardContent className="mt-auto space-y-2 pt-4 text-sm text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <FileText className="h-4 w-4" />
                    <span className="font-medium text-foreground">
                      {deck.cardCount} card{deck.cardCount !== 1 ? "s" : ""}
                    </span>
                  </div>
                  <p>
                    Last updated {new Date(deck.updatedAt).toLocaleDateString()}
                  </p>
                  <p>
                    {deck.lastStudiedAt
                      ? `Last score ${deck.lastAccuracy ?? 0}% · ${new Date(
                          deck.lastStudiedAt
                        ).toLocaleDateString()}`
                      : "Not studied yet"}
                  </p>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      ) : (
        <Card className="py-10 text-center">
          <CardContent>
            <CardTitle className="mb-2 text-lg">No matching decks</CardTitle>
            <CardDescription>
              Try a different search term or clear the search box.
            </CardDescription>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
