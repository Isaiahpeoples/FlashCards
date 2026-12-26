import { resetDemoDecks } from "@/db/queries/demo";
import { resetDemoBillingToFree } from "@/lib/clerkBilling";

export async function resetDemoAccount(userId: string) {
  await resetDemoBillingToFree(userId);
  await resetDemoDecks(userId);
}
