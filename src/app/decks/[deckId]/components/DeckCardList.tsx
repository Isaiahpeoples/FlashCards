"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import {
  Card,
  CardContent,
  CardDescription,
  CardTitle,
} from "@/components/ui/card";
import CardTile from "./CardTile";

type DeckCard = {
  id: number;
  front: string;
  back: string;
};

export default function DeckCardList({ cards }: { cards: DeckCard[] }) {
  const [query, setQuery] = useState("");

  const filteredCards = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    if (!normalized) return cards;

    return cards.filter((card) => {
      const haystack = `${card.front} ${card.back}`.toLowerCase();
      return haystack.includes(normalized);
    });
  }, [cards, query]);

  return (
    <div className="space-y-4">
      <div className="relative max-w-md">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search cards"
          className="pl-9"
          aria-label="Search cards"
        />
      </div>

      {filteredCards.length > 0 ? (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filteredCards.map((card) => (
            <CardTile
              key={card.id}
              cardId={card.id}
              front={card.front}
              back={card.back}
            />
          ))}
        </div>
      ) : (
        <Card className="py-10 text-center">
          <CardContent>
            <CardTitle className="mb-2 text-lg">No matching cards</CardTitle>
            <CardDescription>
              Try a different search term or clear the search box.
            </CardDescription>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
