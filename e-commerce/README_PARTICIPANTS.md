# 🐛 Backend Debugging Challenge: The "Broken" Inventory System

## 📖 Scenario
You have just joined the team as a Senior Backend Engineer. Your predecessor shipped a critical **Order & Inventory Management Service** right before leaving the company.

Management thinks it works because "the server starts" and "PRs were merged".
**The reality? It's a disaster.**

Data is getting corrupted, inventory is drifting, security is a joke, and customers are angry. Your job is to save the day.

## 🎯 Your Mission
You have **[Time Limit]** to find and fix as many logical, security, and concurrency bugs as possible.

**The system MUST:**
1.  Create orders and products reliably.
2.  Manage inventory correctly (deduct on confirmation, restore on cancellation).
3.  Prevent race conditions (what if two people buy the last item at the exact same time?).
4.  Secure API endpoints properly.
5.  Handle errors gracefully without crashing or leaking info.

## 🛠️ Tech Stack
- **Node.js**: Runtime
- **Express.js**: API Framework
- **PostgreSQL**: Database
- **Prisma**: ORM

## ❌ What is Broken?
We don't know the full extent, but we've seen reports of:
- **Negative Inventory**: We somehow sold stock we didn't have.
- **Lost Money**: Orders "calculated" totals that don't match product prices.
- **Ghost Orders**: Users accessing data they shouldn't.
- **System Crashes**: Random API failures.

## ✅ Definition of Done
To complete the challenge, you must ensure:
1.  **Inventory Integrity**: Stock never goes below zero.
2.  **Order Flow**: Created -> Confirmed -> Cancelled state transitions are strictly enforced.
3.  **Financial Accuracy**: Order totals are calculated correctly based on snapshot prices.
4.  **Security**: Only authenticated users can create orders; tokens are validated properly.
5.  **Stability**: The server stays up under load and invalid inputs.

## 🚀 How to Start
1.  `npm install`
2.  Setup your `.env` (DB credentials).
3.  `npx prisma db push`
4.  `npm run dev`
5.  **Start Hunting!**

Good luck. You'll need it.
