<p align="center">
  <img src="https://online-project-images.s3.us-east-2.amazonaws.com/flashcards/FlashCards+Logo.svg" height="55%" width="55%" alt="FlashCards Logo"/>
</p>

<div align="center" id="toc">
  <ul style="list-style: none">
    <summary>
      <h1>Flash Cards – AI-Powered Flashcards</h1>
    </summary>
  </ul>
</div>

<div align="center">

[![Version](https://img.shields.io/badge/version-1.0.0-blue.svg)](https://github.com/isaiahpeoples/FlashCards)
[![Built With](https://img.shields.io/badge/Built_with-Next.js_15-blue)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/Language-TypeScript-blue)](https://www.typescriptlang.org/)
[![UI](https://img.shields.io/badge/UI-TailwindCSS_+_Shadcn_UI-blue)](https://ui.shadcn.com/)
[![Auth](https://img.shields.io/badge/Auth-Clerk-blue)](https://clerk.com/)
[![Database](https://img.shields.io/badge/Database-Neon_PostgreSQL_+_Drizzle-blue)](https://neon.tech/)
[![AI](https://img.shields.io/badge/AI-OpenAI-blue)](https://platform.openai.com/)

[![Deploy](https://img.shields.io/badge/Deploy-Vercel-brightgreen)](https://vercel.com/)
[![Live](https://img.shields.io/badge/Live-Demo-brightgreen)](https://flash-cards-six-brown.vercel.app/)

</div>
<br/>

## Project Overview

**Flash Cards** is a study SaaS for creating decks, generating cards with AI, and reviewing them in a focused study session.

Users can:
- Create an account, sign in, and manage decks
- Add cards by hand or generate a set with Pro AI
- Study with flip, shuffle, and session scoring
- Upgrade through Clerk billing for unlimited decks and AI generation
- Open a demo account with ready-made decks

<br/>

## Technologies Used

| Technology | Description |
|------------|-------------|
| **Next.js 15 (App Router)** | Full-stack React framework for routes and server actions. |
| **TypeScript** | Type-safe application code. |
| **Tailwind CSS** | Utility-first styling. |
| **Shadcn UI** | Accessible UI components. |
| **Clerk** | Authentication and subscription billing. |
| **Neon PostgreSQL** | Serverless database. |
| **Drizzle ORM** | Type-safe schema and queries. |
| **OpenAI** | AI flashcard generation for Pro users. |

<br/>

## Key Features

- **Deck management** – Create, edit, and delete decks and cards.
- **Study mode** – Flip cards, shuffle, mark answers, and save the last score.
- **AI generation** – Pro users can generate cards from a deck description.
- **Free and Pro plans** – Free accounts can keep 3 decks. Pro unlocks unlimited decks and AI.
- **Demo account** – One-click demo sign-in with sample decks.
- **Responsive UI** – Layouts for phone, tablet, and desktop.

<br/>

## Demo Account

Use **Try the demo** on the homepage, or sign in with:

```
Email: demo@flashcards.dev
Password: FlashCardsDemo2026!
```

The demo account is seeded with Spanish, capitals, and study-skills decks.

<br/>

## Installation & Setup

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

5. **Start the development server**:
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

<br/>

## Project Structure

- **`src/app`**: Routes, server actions, and the demo login API
- **`src/components`**: Header, footer, demo sign-in, and UI primitives
- **`src/db`**: Drizzle schema and queries
- **`src/lib`**: AI generation, demo seed data, Clerk styling, and public error messages
- **`drizzle`**: Generated SQL migrations
- **`public`**: Static assets

<br/>

## Live Demo

[Flash Cards Live Demo](https://flash-cards-six-brown.vercel.app/)

<br/>

### Support
If you found this project helpful, please give it a star.
