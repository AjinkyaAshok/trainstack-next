# SweatSync - Next.js App Router

A modern workout tracking application built with Next.js App Router, featuring AI-powered workout analysis.

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS
- **State Management**: Zustand
- **Data Fetching**: TanStack Query (React Query)
- **Authentication**: Firebase Auth
- **AI Integration**: Groq API (Llama 3)

## Features

- User authentication (sign in, sign up, password reset)
- Workout plans showcase
- Reviews and testimonials
- Free trial signup
- **AI Workout Analyzer** - Get AI-powered suggestions for your workouts

## Project Structure

```
sweatsync-next/
├── src/
│   ├── app/                    # Next.js App Router pages
│   │   ├── api/               # API routes
│   │   │   └── analyze-workout/
│   │   ├── forgot/            # Password reset page
│   │   ├── join/              # Auth page (sign in/up)
│   │   ├── reviews/           # Reviews page
│   │   ├── trials/            # Trials page
│   │   ├── workoutplans/      # Workout plans page
│   │   ├── globals.css        # Global styles
│   │   ├── layout.tsx         # Root layout
│   │   ├── page.tsx           # Home page
│   │   └── providers.tsx      # Client providers (React Query)
│   ├── components/            # React components
│   │   ├── Footer.tsx
│   │   ├── Header.tsx
│   │   ├── HeroVideo.tsx
│   │   ├── MiddleFeatures.tsx
│   │   ├── TextTransition.tsx
│   │   └── WorkoutAnalyzer.tsx
│   ├── hooks/                 # Custom hooks
│   │   ├── useAnalyzeWorkout.ts
│   │   └── useAuth.ts
│   ├── lib/                   # Utilities and config
│   │   └── firebase.ts
│   └── stores/                # Zustand stores
│       └── useAppStore.ts
├── public/                    # Static assets
├── .env.local                 # Environment variables
├── next.config.js
├── package.json
├── tailwind.config.ts
└── tsconfig.json
```

## Getting Started

### Prerequisites

- Node.js 18+ installed
- A Groq API key (get one at https://console.groq.com)

### Installation

1. Navigate to the project directory:
   ```bash
   cd sweatsync-next
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Set up environment variables:
   - Copy `.env.local.example` to `.env.local`
   - Add your Groq API key to `GROQ_API_KEY`

4. Run the development server:
   ```bash
   npm run dev
   ```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Environment Variables

| Variable | Description |
|----------|-------------|
| `NEXT_PUBLIC_FIREBASE_API_KEY` | Firebase API key |
| `NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN` | Firebase auth domain |
| `NEXT_PUBLIC_FIREBASE_PROJECT_ID` | Firebase project ID |
| `NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET` | Firebase storage bucket |
| `NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID` | Firebase messaging sender ID |
| `NEXT_PUBLIC_FIREBASE_APP_ID` | Firebase app ID |
| `GROQ_API_KEY` | Groq API key for workout analysis |

## AI Workout Analyzer

The Workout Analyzer is a small AI-powered feature that helps users get feedback on their workout routines:

1. User pastes their workout routine in the text area
2. Click "Analyze Workout" button
3. The app sends the workout to `/api/analyze-workout`
4. The API route calls Groq's Llama 3 model
5. Results are displayed with suggestions for improvement

### API Route

The workout analysis API is located at `src/app/api/analyze-workout/route.ts`. It:
- Validates the workout text input
- Calls Groq's chat completion API with Llama 3 model
- Returns structured feedback about the workout

## Key Files

| File | Purpose |
|------|---------|
| `src/stores/useAppStore.ts` | Zustand store for UI and auth state |
| `src/hooks/useAnalyzeWorkout.ts` | TanStack Query mutation for workout analysis |
| `src/components/WorkoutAnalyzer.tsx` | Main AI analyzer component |
| `src/app/api/analyze-workout/route.ts` | Groq API integration |

## Scripts

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run start    # Start production server
npm run lint     # Run ESLint
```

## License

MIT
