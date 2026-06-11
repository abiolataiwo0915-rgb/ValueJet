# ValueJet Airline Booking Experience & Operations Platform

Production-ready Next.js 15 + TypeScript + Tailwind CSS application matching the uploaded airline UI direction: passenger dashboard, operations dashboard, booking tracker, support center, KPI cards, tables, charts, loading/empty/error states, responsive navigation and scalable component architecture.

## Install
```bash
npm install
npm run dev
```

## Shadcn/UI setup
This project includes lightweight Shadcn-style primitives under `components/ui`. To use the official registry, run:
```bash
npx shadcn@latest init
npx shadcn@latest add card button badge tabs dropdown-menu progress table input skeleton
```

## API integration points
- `lib/data.ts` is the mock data boundary. Replace with server actions, route handlers, or React Query calls.
- Connect booking engine APIs for reservation creation, ticket issuance, seat assignment, notification delivery, and payment status.
- Connect WebSocket/SSE for real-time operations monitoring.
- Add auth middleware for staff/admin/passenger role-based dashboards.
