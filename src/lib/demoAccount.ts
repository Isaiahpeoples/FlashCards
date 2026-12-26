export const DEMO_USER_EMAIL =
  process.env.DEMO_USER_EMAIL ||
  process.env.NEXT_PUBLIC_DEMO_USER_EMAIL ||
  "demo@flashcards.dev";

export function isDemoEmail(email?: string | null) {
  return Boolean(email && email.toLowerCase() === DEMO_USER_EMAIL.toLowerCase());
}
