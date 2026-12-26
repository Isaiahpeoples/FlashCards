import {
  integer,
  pgTable,
  varchar,
  text,
  timestamp,
  serial,
  index,
} from "drizzle-orm/pg-core";
import { relations } from "drizzle-orm";

export const decksTable = pgTable(
  "decks",
  {
    id: serial("id").primaryKey(),
    title: varchar("title", { length: 255 }).notNull(),
    description: text("description"),
    userId: varchar("user_id", { length: 255 }).notNull(),
    lastStudiedAt: timestamp("last_studied_at"),
    lastCorrect: integer("last_correct"),
    lastIncorrect: integer("last_incorrect"),
    lastAccuracy: integer("last_accuracy"),
    createdAt: timestamp("created_at").defaultNow().notNull(),
    updatedAt: timestamp("updated_at").defaultNow().notNull(),
  },
  (table) => [index("decks_user_id_idx").on(table.userId)]
);

export const cardsTable = pgTable(
  "cards",
  {
    id: serial("id").primaryKey(),
    deckId: integer("deck_id")
      .notNull()
      .references(() => decksTable.id, { onDelete: "cascade" }),
    front: text("front").notNull(),
    back: text("back").notNull(),
    createdAt: timestamp("created_at").defaultNow().notNull(),
    updatedAt: timestamp("updated_at").defaultNow().notNull(),
  },
  (table) => [index("cards_deck_id_idx").on(table.deckId)]
);

export const decksRelations = relations(decksTable, ({ many }) => ({
  cards: many(cardsTable),
}));

export const cardsRelations = relations(cardsTable, ({ one }) => ({
  deck: one(decksTable, {
    fields: [cardsTable.deckId],
    references: [decksTable.id],
  }),
}));
