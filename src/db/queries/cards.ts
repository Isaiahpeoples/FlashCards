import { auth } from "@clerk/nextjs/server";
import { db } from "@/db";
import { cardsTable, decksTable } from "@/db/schema";
import { eq, and, desc } from "drizzle-orm";
import { touchDeck } from "./decks";

export async function getCardsByDeckId(deckId: number) {
  const { userId } = await auth();
  if (!userId) {
    throw new Error("Unauthorized");
  }

  // First verify the user owns the deck
  const deck = await db
    .select()
    .from(decksTable)
    .where(and(eq(decksTable.id, deckId), eq(decksTable.userId, userId)))
    .limit(1);

  if (!deck.length) {
    throw new Error("Deck not found or unauthorized");
  }

  return await db
    .select()
    .from(cardsTable)
    .where(eq(cardsTable.deckId, deckId))
    .orderBy(desc(cardsTable.updatedAt));
}

export async function getCardById(cardId: number) {
  const { userId } = await auth();
  if (!userId) {
    throw new Error("Unauthorized");
  }

  // Get card with deck info to verify ownership
  const cardWithDeck = await db
    .select()
    .from(cardsTable)
    .innerJoin(decksTable, eq(cardsTable.deckId, decksTable.id))
    .where(and(eq(cardsTable.id, cardId), eq(decksTable.userId, userId)))
    .limit(1);

  return cardWithDeck[0] || null;
}

export async function createCard(data: {
  deckId: number;
  front: string;
  back: string;
}) {
  const { userId } = await auth();
  if (!userId) {
    throw new Error("Unauthorized");
  }

  // First verify the user owns the deck
  const deck = await db
    .select()
    .from(decksTable)
    .where(and(eq(decksTable.id, data.deckId), eq(decksTable.userId, userId)))
    .limit(1);

  if (!deck.length) {
    throw new Error("Deck not found or unauthorized");
  }

  const newCard = await db
    .insert(cardsTable)
    .values({
      deckId: data.deckId,
      front: data.front,
      back: data.back,
    })
    .returning();

  await touchDeck(data.deckId);

  return newCard[0];
}

export async function createCards(
  deckId: number,
  cards: { front: string; back: string }[]
) {
  const { userId } = await auth();
  if (!userId) {
    throw new Error("Unauthorized");
  }

  const deck = await db
    .select()
    .from(decksTable)
    .where(and(eq(decksTable.id, deckId), eq(decksTable.userId, userId)))
    .limit(1);

  if (!deck.length) {
    throw new Error("Deck not found or unauthorized");
  }

  if (cards.length === 0) {
    return [];
  }

  const createdCards = await db
    .insert(cardsTable)
    .values(
      cards.map((card) => ({
        deckId,
        front: card.front,
        back: card.back,
      }))
    )
    .returning();

  await touchDeck(deckId);

  return createdCards;
}

export async function updateCard(
  cardId: number,
  data: { front?: string; back?: string }
) {
  const { userId } = await auth();
  if (!userId) {
    throw new Error("Unauthorized");
  }

  // First verify the user owns the deck containing this card
  const cardWithDeck = await db
    .select()
    .from(cardsTable)
    .innerJoin(decksTable, eq(cardsTable.deckId, decksTable.id))
    .where(and(eq(cardsTable.id, cardId), eq(decksTable.userId, userId)))
    .limit(1);

  if (!cardWithDeck.length) {
    throw new Error("Card not found or unauthorized");
  }

  const updatedCard = await db
    .update(cardsTable)
    .set({
      ...data,
      updatedAt: new Date(),
    })
    .where(eq(cardsTable.id, cardId))
    .returning();

  if (updatedCard[0]) {
    await touchDeck(updatedCard[0].deckId);
  }

  return updatedCard[0] || null;
}

export async function deleteCard(cardId: number) {
  const { userId } = await auth();
  if (!userId) {
    throw new Error("Unauthorized");
  }

  // First verify the user owns the deck containing this card
  const cardWithDeck = await db
    .select()
    .from(cardsTable)
    .innerJoin(decksTable, eq(cardsTable.deckId, decksTable.id))
    .where(and(eq(cardsTable.id, cardId), eq(decksTable.userId, userId)))
    .limit(1);

  if (!cardWithDeck.length) {
    throw new Error("Card not found or unauthorized");
  }

  await db.delete(cardsTable).where(eq(cardsTable.id, cardId));
  await touchDeck(cardWithDeck[0].cards.deckId);
}
