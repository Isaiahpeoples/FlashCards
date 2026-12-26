import { db } from "@/db";
import { cardsTable, decksTable } from "@/db/schema";
import { eq } from "drizzle-orm";
import { DEMO_DECKS } from "@/lib/demoDecks";

export async function seedDemoDecksIfEmpty(userId: string) {
  const existing = await db
    .select({ id: decksTable.id })
    .from(decksTable)
    .where(eq(decksTable.userId, userId))
    .limit(1);

  if (existing.length > 0) {
    return;
  }

  for (const deck of DEMO_DECKS) {
    const [createdDeck] = await db
      .insert(decksTable)
      .values({
        title: deck.title,
        description: deck.description,
        userId,
      })
      .returning();

    await db.insert(cardsTable).values(
      deck.cards.map((card) => ({
        deckId: createdDeck.id,
        front: card.front,
        back: card.back,
      }))
    );
  }
}
