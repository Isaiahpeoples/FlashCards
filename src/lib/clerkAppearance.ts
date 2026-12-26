export const clerkAppearance = {
  variables: {
    colorPrimary: "#f5f5f5",
    colorBackground: "#171717",
    colorText: "#fafafa",
    colorTextSecondary: "#a3a3a3",
    colorInputBackground: "#0a0a0a",
    colorInputText: "#fafafa",
    colorNeutral: "#fafafa",
    borderRadius: "0.75rem",
  },
  elements: {
    card: "bg-[#171717] border border-white/10 shadow-none",
    headerTitle: "text-[#fafafa]",
    headerSubtitle: "text-[#a3a3a3]",
    socialButtonsBlockButton:
      "border border-white/10 bg-[#0a0a0a] text-[#fafafa] hover:bg-[#262626]",
    formButtonPrimary: "bg-[#f5f5f5] text-[#171717] hover:bg-white",
    footerActionLink: "text-[#fafafa] hover:text-white",
    formFieldInput: "bg-[#0a0a0a] border-white/10 text-[#fafafa]",
    dividerLine: "bg-white/10",
    dividerText: "text-[#a3a3a3]",
  },
};

export const clerkLocalization = {
  signIn: {
    start: {
      title: "Sign in to Flash Cards",
      subtitle: "Welcome back. Pick up your decks and keep studying.",
    },
  },
  signUp: {
    start: {
      title: "Create your Flash Cards account",
      subtitle: "Build decks, generate cards with AI, and start studying.",
    },
  },
};
