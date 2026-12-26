import { db } from "@/db";
import { cardsTable, decksTable } from "@/db/schema";
import { eq } from "drizzle-orm";
import { DEMO_DECKS } from "@/lib/demoDecks";

async function insertDemoDecks(userId: string) {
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

export async function seedDemoDecksIfEmpty(userId: string) {
  const existing = await db
    .select({ id: decksTable.id })
    .from(decksTable)
    .where(eq(decksTable.userId, userId))
    .limit(1);

  if (existing.length > 0) {
    return;
  }

  await insertDemoDecks(userId);
}

export async function resetDemoDecks(userId: string) {
  await db.delete(decksTable).where(eq(decksTable.userId, userId));
  await insertDemoDecks(userId);
}
