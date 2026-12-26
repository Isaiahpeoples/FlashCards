import type { Metadata } from "next";
import { ClerkProvider } from "@clerk/nextjs";
import { dark } from "@clerk/themes";
import { Poppins } from "next/font/google";
import { Toaster } from "@/components/ui/sonner";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import { clerkAppearance, clerkLocalization } from "@/lib/clerkAppearance";
import "./globals.css";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
});

export const metadata: Metadata = {
  title: {
    default: "Flash Cards",
    template: "%s · Flash Cards",
  },
  description:
    "Create flashcard decks, generate cards with AI, and study with a focused review session.",
  applicationName: "Flash Cards",
  openGraph: {
    title: "Flash Cards",
    description:
      "Create flashcard decks, generate cards with AI, and study with a focused review session.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ClerkProvider
      appearance={{
        ...clerkAppearance,
        baseTheme: dark,
      }}
      localization={clerkLocalization}
    >
      <html lang="en" className="dark">
        <body
          className={`${poppins.variable} flex min-h-screen flex-col font-sans antialiased`}
        >
          <SiteHeader />
          <main className="flex-1">{children}</main>
          <SiteFooter />
          <Toaster />
        </body>
      </html>
    </ClerkProvider>
  );
}
