# KrishAI

A Next.js multi-provider AI chat starter with a premium dark interface.

## Included

- Next.js App Router + TypeScript + Tailwind CSS
- Responsive landing page and streaming chat interface
- OpenRouter streaming integration
- Google Gemini streaming integration
- Provider keys kept on the server
- Model/provider selector
- Markdown rendering
- Vercel-ready environment variable template

## Important scope note

This ZIP is a working starter, not the entire advanced platform blueprint. Supabase authentication, database-backed conversation history, usage metering, admin controls, file uploads, and production-grade rate limiting are not implemented yet. The SQL directory is included as a starting point for the next phase. Do not launch publicly with unrestricted API access: add authentication, rate limiting, and spend/quota controls first.

## Requirements

- Node.js 20.9 or newer
- npm
- An OpenRouter API key and/or Gemini API key

## Run on Windows PowerShell

1. Extract the ZIP.
2. Open PowerShell in the extracted `krishai` folder.
3. Install dependencies:

```powershell
npm install
```

4. Create your local environment file:

```powershell
Copy-Item .env.example .env.local
```

5. Open `.env.local` and add at least one provider key:

```env
OPENROUTER_API_KEY=your_key_here
OPENROUTER_MODEL=openrouter/free
```

Or configure Gemini:

```env
GOOGLE_GENERATIVE_AI_API_KEY=your_gemini_key_here
GEMINI_MODEL=gemini-2.5-flash
```

6. Start the development server:

```powershell
npm run dev
```

7. Open http://localhost:3000

## Vercel deployment

1. Push the extracted project to a private GitHub repository.
2. Import the repository into Vercel.
3. Add the same provider environment variables in Vercel → Project → Settings → Environment Variables.
4. Deploy.
5. Redeploy after changing environment variables.

Never commit `.env.local` or paste API keys into source files. If a key is exposed, revoke it and create a new one.

## Provider notes

- OpenRouter model availability, pricing, and free quotas can change. `openrouter/free` selects from eligible free models where supported by the account.
- Gemini free-tier eligibility and quotas depend on region, account, model, and current Google terms.
- This application does not guarantee unlimited free AI usage.
- The Gemini model name is configurable through `GEMINI_MODEL`.

## Build check

Run:

```powershell
npm run build
```

This package has been generated as source code in this environment. Run the command locally and share the full terminal output if you need help fixing an environment-specific issue.
