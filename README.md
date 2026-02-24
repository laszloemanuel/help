# HunPlanner – Magyar Calendar + Task Tracker (Next.js + Supabase + Google Calendar)

## Áttekintés
Ez a repository egy Next.js (App Router) alapú, magyar nyelvű munkaszervező app scaffoldját tartalmazza:
- Workspace-ek (owner/editor/viewer szerepkör)
- Feladatkezelés (Inbox, Today, Next 7 days, Someday)
- Google Calendar szinkron végpontok (lista + esemény CRUD helye)
- AI Quick Add parser endpoint + naplózási séma
- Supabase Postgres + RLS migráció
- PWA alapfájlok helye
- Alap tesztek a parser és jogosultság logikára

## Milestone progress notes (commit-style)
- `feat(scaffold): initialize Next.js app-router style structure with TypeScript folders`
- `feat(auth): add Google OAuth + NextAuth integration notes and environment template`
- `feat(db): add Supabase migration with workspace, tasks, invites, AI logs, and RLS`
- `feat(api): add route handler stubs for workspaces/tasks/calendar/ai`
- `feat(ai): add conversational parse schema and parser service`
- `test(core): add parser validation and permission integration tests`
- `docs(runbook): add local setup, Supabase + Google Cloud instructions`

## 1) Előfeltételek
- Node.js 20+
- npm 10+
- Supabase projekt
- Google Cloud projekt (OAuth consent + credentials)
- OpenAI API kulcs

## 2) Környezeti változók
Másold:
```bash
cp .env.example .env.local
```
Majd töltsd ki:
- `NEXTAUTH_URL`, `NEXTAUTH_SECRET`
- `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`
- `SUPABASE_URL`, `SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`
- `OPENAI_API_KEY`

## 3) Supabase SQL migráció
1. Nyisd meg Supabase SQL editort.
2. Futtasd: `supabase/migrations/202602241950_init.sql`
3. Ellenőrizd a táblákat és policy-ket.

## 4) Google Cloud OAuth beállítás
1. APIs & Services > OAuth consent screen: External/Internal beállítás.
2. Scopes:
   - `openid`, `email`, `profile`
   - `https://www.googleapis.com/auth/calendar`
   - `https://www.googleapis.com/auth/calendar.events`
3. Credentials > OAuth Client ID (Web app)
4. Redirect URI-k:
   - `http://localhost:3000/api/auth/callback/google`

## 5) Lokális futtatás
> Megjegyzés: ebben a környezetben npm package telepítés policy tiltás miatt blokkolt lehet.

Normál környezetben:
```bash
npm install
npx next dev
```

Ebben a sandboxban fallback:
```bash
npm run dev
```
(placeholder szerver indul)

## 6) Teszt futtatás
```bash
npm run test
```

## 7) Fő mappák
- `src/app/*` – App Router oldalak és API route handlerek
- `src/lib/*` – séma, AI parser, auth/supabase/google helper
- `supabase/migrations/*` – SQL migráció + RLS
- `tests/*` – unit + permission ellenőrzés

## 8) Következő lépések
- NextAuth teljes implementáció route handlerrel
- Valós Supabase kliens + server actions
- FullCalendar komponens bekötése
- shadcn/ui komponensek generálása
- OpenAI structured output (function calling) éles bekötése
- Service worker + manifest teljesítése
