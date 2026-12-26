type ClerkPlan = {
  slug?: string;
  is_default?: boolean;
  isDefault?: boolean;
};

type ClerkSubscriptionItem = {
  id: string;
  status?: string;
  plan?: ClerkPlan | null;
};

type ClerkSubscription = {
  subscription_items?: ClerkSubscriptionItem[];
  subscriptionItems?: ClerkSubscriptionItem[];
};

const CANCELABLE_STATUSES = new Set([
  "active",
  "upcoming",
  "past_due",
  "canceled",
  "free_trial",
]);

async function clerkApi<T>(path: string, init?: RequestInit): Promise<T> {
  const secretKey = process.env.CLERK_SECRET_KEY;
  if (!secretKey) {
    throw new Error("Clerk secret key is not configured");
  }

  const response = await fetch(`https://api.clerk.com/v1${path}`, {
    ...init,
    headers: {
      Authorization: `Bearer ${secretKey}`,
      "Content-Type": "application/json",
      ...(init?.headers || {}),
    },
  });

  if (!response.ok) {
    const details = await response.text();
    throw new Error(
      `Clerk billing request failed (${response.status}): ${details}`
    );
  }

  if (response.status === 204) {
    return undefined as T;
  }

  return (await response.json()) as T;
}

function isPaidPlan(item: ClerkSubscriptionItem) {
  const plan = item.plan;
  if (!plan) return true;
  if (plan.is_default || plan.isDefault) return false;
  return plan.slug !== "free_user" && plan.slug !== "free";
}

export async function resetDemoBillingToFree(userId: string) {
  let subscription: ClerkSubscription;

  try {
    subscription = await clerkApi<ClerkSubscription>(
      `/users/${userId}/billing/subscription`
    );
  } catch (error) {
    const message = error instanceof Error ? error.message : "";
    if (message.includes("(404)")) {
      return;
    }
    throw error;
  }

  const items =
    subscription.subscription_items || subscription.subscriptionItems || [];

  for (const item of items) {
    const status = item.status || "";
    if (!CANCELABLE_STATUSES.has(status) || !isPaidPlan(item)) {
      continue;
    }

    try {
      await clerkApi(
        `/billing/subscription_items/${item.id}?end_now=true`,
        { method: "DELETE" }
      );
    } catch (error) {
      const message = error instanceof Error ? error.message : "";
      if (message.includes("(400)") || message.includes("(404)")) {
        continue;
      }
      throw error;
    }
  }
}
