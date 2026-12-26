"use server";

import { saveStudyResult } from "@/db/queries";
import { revalidatePath } from "next/cache";
import { z } from "zod";

const SaveStudyResultSchema = z.object({
  deckId: z.number().positive(),
  correct: z.number().int().min(0),
  incorrect: z.number().int().min(0),
  accuracy: z.number().int().min(0).max(100),
});

export async function saveStudyResultAction(
  input: z.infer<typeof SaveStudyResultSchema>
) {
  try {
    const validated = SaveStudyResultSchema.parse(input);
    const deck = await saveStudyResult(validated.deckId, {
      correct: validated.correct,
      incorrect: validated.incorrect,
      accuracy: validated.accuracy,
    });

    if (!deck) {
      return { success: false, error: "Deck not found" };
    }

    revalidatePath("/dashboard");
    revalidatePath(`/decks/${validated.deckId}`);

    return { success: true };
  } catch (error) {
    console.error("Failed to save study result:", error);
    return { success: false, error: "Failed to save study result" };
  }
}
