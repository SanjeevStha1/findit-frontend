# FindIt — Frontend

React (Vite) + Tailwind CSS frontend for FindIt, an AI-powered Lost &
Found platform for Kathmandu.

**Full project documentation, AI/ML methodology, and architecture details
are in the backend repository:**
[github.com/SanjeevStha1/findit](https://github.com/SanjeevStha1/findit)

## Setup

```bash
git clone https://github.com/SanjeevStha1/findit-frontend.git
cd findit-frontend
npm install
npm run dev
```

Update the `API_BASE` constant in `src/api.js` to point to your running
backend instance.

## Key Pages
- `/` — Landing
- `/register`, `/login` — Auth
- `/dashboard` — User home: reports, notifications, quick actions
- `/report` — Report a lost or found item (map picker, photo upload)
- `/browse` — List/map browse with filters
- `/items/:id` — Report detail
- `/items/:id/matches` — AI-scored match candidates with breakdown
- `/items/:id/claim` — Submit a claim
- `/claims/received` — Review claims on your own reports
- `/notifications` — Notification inbox 