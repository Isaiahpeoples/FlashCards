<p align="center">
  <img src="https://online-project-images.s3.us-east-2.amazonaws.com/flashcards/FlashCards+Logo.svg" height="55%" width="55%" alt="FlashCards Logo"/>
</p>

<div align="center" id="toc">
  <ul style="list-style: none">
    <summary>
      <h1>🃏 Flash Cards – AI-Powered Flashcards 🃏</h1>
    </summary>
  </ul>
</div>

<div align="center">

[![Version](https://img.shields.io/badge/version-3.0.0-blue.svg)](https://github.com/isaiahpeoples/FlashCards)
[![Built With](https://img.shields.io/badge/Built_with-Next.js_15.5-blue)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/Language-TypeScript-blue)](https://www.typescriptlang.org/)
[![UI](https://img.shields.io/badge/UI-TailwindCSS_+_Shadcn_UI-blue)](https://ui.shadcn.com/)
[![Auth](https://img.shields.io/badge/Auth-Clerk-blue)](https://clerk.com/)
[![Database](https://img.shields.io/badge/Database-Neon_PostgreSQL_+_Drizzle-blue)](https://neon.tech/)
[![AI](https://img.shields.io/badge/AI-OpenAI-blue)](https://platform.openai.com/)

[![Deploy](https://img.shields.io/badge/Deploy-Vercel-brightgreen)](https://vercel.com/)
[![Live](https://img.shields.io/badge/Live-Demo-brightgreen)](https://flash-cards-six-brown.vercel.app/)

</div>
<br/>

## 💡 Project Overview

**Flash Cards** is a study SaaS for creating decks, generating cards with AI, and reviewing them in a focused study session. Built with **Next.js**, **TypeScript**, **Clerk**, **Neon**, and **OpenAI**, it keeps deck management, study sessions, and billing in one place.

Users can:
- 🌐 Browse a public landing page and pricing page before signing in
- 🔐 Create an account, sign in, and manage decks
- 🔎 Search decks and cards, then reveal answers only when needed
- ✍️ Add cards by hand or generate a set with Pro AI
- 🃏 Study with flip, shuffle, and session scoring
- 📈 See the last saved score on each deck
- 💳 Upgrade through Clerk billing for unlimited decks and AI generation
- 👤 Open a demo account with ready-made decks

<br/>

## 🚀 Technologies Used

| Technology | Description |
|------------|-------------|
| **Next.js 15.5 (App Router)** | ⚛️ Full-stack React framework for routes and server actions. |
| **TypeScript** | 🔒 Type-safe application code. |
| **Tailwind CSS** | 🎨 Utility-first styling. |
| **Shadcn UI** | 🧩 Accessible UI components. |
| **Clerk** | 🔐 Authentication and subscription billing. |
| **Neon PostgreSQL** | 🗃️ Serverless database. |
| **Drizzle ORM** | 📝 Type-safe schema, indexes, and queries. |
| **OpenAI** | 🧠 AI flashcard generation for Pro users. |

<br/>

## 📸 Project Screenshot

![FlashCards Preview](https://online-project-images.s3.us-east-2.amazonaws.com/flashcards/FlashCards-1.png)

*A clean, responsive SaaS platform for studying with flashcards.*

<br/>

## 📑 Key Features

- 🏠 **Marketing pages** – Public landing page with a sample flip card, plus a public pricing page.
- 🗂️ **Deck management** – Create, edit, and delete decks and cards.
- 🔎 **Search** – Filter dashboard decks by title or description, and filter cards by front or back.
- 🙈 **Hidden answers** – Deck pages keep card backs hidden until Reveal is clicked.
- 🃏 **Study mode** – Flip cards, shuffle, mark answers, finish on the last card, and save the last score.
- ✨ **AI generation** – Pro users can generate cards from a deck description, with toast feedback.
- 💳 **Free and Pro plans** – Free accounts can keep 3 decks. Pro unlocks unlimited decks and AI.
- 👤 **Demo account** – One-click demo sign-in with sample decks, plus a reset that restores the free plan.
- 📱 **Responsive UI** – Layouts for phone, tablet, and desktop, plus loading, error, and 404 pages.

<br/>

## 👤 Demo Account

Use **Try the demo** on the homepage, or sign in with:

```
Email: demo@flashcards.dev
Password: FlashCardsDemo2026!
```

The demo account is seeded with Spanish Basics, World Capitals, and Study Skills decks.

Each **Try the demo** sign-in resets the account to the free plan and original sample decks. While signed in as the demo user, use **Reset demo** to do the same without leaving the session. This keeps Pro, extra decks, and study scores from carrying over to the next visitor.

<br/>

## 🔧 Installation & Setup 🔧

1. **Clone the repository**:
```bash
git clone https://github.com/isaiahpeoples/FlashCards.git
cd FlashCards
```

2. **Install dependencies**:
```bash
npm install
```

3. **Environment variables**: copy `.env.example` to `.env` and fill in the keys.

```
# Clerk
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=
CLERK_SECRET_KEY=

# Optional demo account
DEMO_USER_EMAIL=demo@flashcards.dev
NEXT_PUBLIC_DEMO_USER_EMAIL=demo@flashcards.dev

# Database (Neon + Drizzle)
DATABASE_URL=

# OpenAI
OPENAI_API_KEY=

# App Config
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

4. **Apply the database schema**:
```bash
npx drizzle-kit push
```

Or, if you prefer committed migrations:

```bash
npm run db:migrate
```

The schema includes indexes on `decks.user_id` and `cards.deck_id`, plus last-study score fields on each deck.

5. **Start the development server**:
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

<br/>

## 📂 Project Structure 📂

- **`src/app`**: Routes, server actions, and the demo login API
- **`src/components`**: Header, footer, demo sign-in, landing preview, and UI primitives
- **`src/db`**: Drizzle schema and queries
- **`src/lib`**: AI generation, demo seed data, Clerk styling, and public error messages
- **`drizzle`**: Generated SQL migrations
- **`public`**: Static assets

<br/>

## 📌 Learn More 📌

- [Next.js Documentation](https://nextjs.org/docs)
- [TypeScript Documentation](https://www.typescriptlang.org/docs/)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [Shadcn UI Documentation](https://ui.shadcn.com/docs)
- [Clerk Documentation](https://clerk.com/docs)
- [Neon PostgreSQL Docs](https://neon.tech/docs/introduction)
- [Drizzle ORM Docs](https://orm.drizzle.team/docs/overview)
- [OpenAI Documentation](https://platform.openai.com/docs)

<br/>

## 🌐 Live Demo

Check out the live version:  
👉 [Flash Cards Live Demo](https://flash-cards-six-brown.vercel.app/)

<br/>

### ⭐️ Support ⭐️
If you found this project helpful or interesting, please give it a ⭐️! Your support helps to grow the project and boosts visibility. Thank you!
