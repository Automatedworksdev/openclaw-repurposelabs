# RepurposeLabs

AI‑powered content repurposing tool that turns one piece of content into 10+ SEO‑optimised formats.

## Features

- **URL/Text Input**: Paste blog links, YouTube URLs, or raw text
- **10+ Output Formats**: Twitter threads, LinkedIn posts, newsletter, script, carousel, FAQ, etc.
- **AI‑Powered**: Context‑aware repurposing preserving core message
- **SEO Optimization**: Includes keywords, meta descriptions, answer‑engine formatting
- **Export Options**: Canva, Buffer, HubSpot, PDF, CSV
- **Analytics**: Track performance across platforms

## Tech Stack

- **Frontend**: Next.js 15 (App Router), React 19, TypeScript
- **Styling**: Tailwind CSS
- **AI**: OpenAI API (GPT‑4)
- **Database**: Supabase (PostgreSQL)
- **Hosting**: Vercel

## Getting Started

### Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Environment Variables

Create `.env.local`:

```bash
OPENAI_API_KEY=your_openai_key
SUPABASE_URL=your_supabase_url
SUPABASE_KEY=your_supabase_key
```

## Project Structure

```
app/
  layout.tsx        # Root layout
  page.tsx          # Home page
  api/              # API routes
components/         # React components
lib/               # Utilities & AI logic
public/            # Static assets
```

## Pricing Plans

- **Starter**: £19/month – 5 repurposes, 5 formats
- **Pro**: £49/month – Unlimited repurposes, all formats, API
- **Team**: £99/month – White‑label, advanced analytics, SLA

## License

Proprietary – All rights reserved.