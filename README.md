# Rokto – Blood Donation Application (Client)

**Purpose:** A platform that connects blood donors with people in need. Donors register, answer pending requests and manage their own; volunteers update request status; admins manage users, requests and see platform stats.

**Live URL:** _add your deployed client URL_
**Server repo / API:** _add links_

## Key features
- Role-based dashboards (admin, volunteer, donor) with a responsive sidebar layout
- JWT session restore on reload – logged-in users are never bounced to login from a private route
- Registration with avatar upload (imgBB), district/upazila selectors (Bangladesh geocode data)
- Donation requests: create, edit, delete (confirm modal), filter by status, pagination, donate modal (pending → inprogress), done / canceled
- Admin: all users (block/unblock, make volunteer/admin), stat cards, daily/weekly/monthly request chart
- Public: home, pending requests, donor search with PDF download, AI blood-donation chatbot
- Funding page with Stripe Checkout

## Tech & npm packages
next (App Router), react, typescript, tailwindcss, shadcn/ui pattern (radix-ui primitives, class-variance-authority, clsx, tailwind-merge), lucide-react, sonner, recharts, jspdf, jspdf-autotable, @fontsource-variable/bricolage-grotesque, @fontsource-variable/public-sans

## Setup
```bash
npm install
cp .env.example .env.local   # fill in values
npm run dev
```
Environment variables: `NEXT_PUBLIC_API_URL` (server base URL, no trailing slash) and `NEXT_PUBLIC_IMGBB_KEY`.
