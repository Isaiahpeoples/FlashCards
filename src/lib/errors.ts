const SAFE_ERROR_SNIPPETS = [
  "Unauthorized",
  "unauthorized",
  "not found",
  "permission",
  "Free users can only",
  "Pro subscription",
  "description",
];

export function getPublicErrorMessage(error: unknown, fallback: string) {
  if (!(error instanceof Error)) {
    return fallback;
  }

  const isSafe = SAFE_ERROR_SNIPPETS.some((snippet) =>
    error.message.includes(snippet)
  );

  return isSafe ? error.message : fallback;
}
