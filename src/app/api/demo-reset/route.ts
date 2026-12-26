import { auth, currentUser } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";
import { isDemoEmail } from "@/lib/demoAccount";
import { resetDemoAccount } from "@/lib/resetDemoAccount";

export async function POST() {
  try {
    const { userId } = await auth();
    if (!userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const user = await currentUser();
    const email = user?.primaryEmailAddress?.emailAddress;
    if (!isDemoEmail(email)) {
      return NextResponse.json(
        { error: "Only the demo account can be reset." },
        { status: 403 }
      );
    }

    await resetDemoAccount(userId);

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Failed to reset demo account:", error);
    return NextResponse.json(
      { error: "Unable to reset the demo account." },
      { status: 500 }
    );
  }
}
