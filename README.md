# Buy the Hour

Convert **prices into hours of your life**.  
A salary-to-time cost calculator that shows how long you need to work for every purchase, helping you make smarter spending decisions over time.

Live Demo:

## Features

- **Google Authentication**  
  Secure login with Google to access personalised features.

- **Salary to Time Calculator**  
  Enter your monthly take-home pay and weekly working hours to see your true hourly rate.

- **Purchase Cost Calculator**  
  Instantly convert any purchase into the number of hours you need to work.

- **Inventory**  
  Save purchases with date and price to track your spending history.

- **Responsive UI**  
  Clean design with dark mode and a mobile-first approach. //better

---

## Tech Stack

- **Frontend**: Next.js, TypeScript, Tailwind CSS
- **UI Components**: shadcn/ui
- **Auth**: Firebase Authentication (Google)
- **Database**: Firebase Firestore
- **Styling**: Tailwind v4 with custom themes

---

## Screenshots

### Calculator

![Calculator Screenshot](./public/ReadmeCalculator.png)

### Inventory

![Inventory Screenshot](./public/ReadmeInventory.png)

---

## Getting Started

Clone the repo and install dependencies:

```bash
git clone https://github.com/mace-akkari/buy-the-hour.git
cd buy-the-hour
npm install
```

Create a new Firebase project in the Firebase Console.
Enable Authentication (Google provider) and Firestore Database.
Then copy your project’s config values into a .env.local file:

```env
NEXT_PUBLIC_FIREBASE_API_KEY=xxxx
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=xxxx
NEXT_PUBLIC_FIREBASE_PROJECT_ID=xxxx
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=xxxx
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=xxxx
NEXT_PUBLIC_FIREBASE_APP_ID=xxxx
```

Run the development server:

```bash
npm run dev
```

---

## Roadmap

- [ ] Export inventory data (PDF/Excel)
- [ ] Add premium plan with Stripe integration
- [ ] More authentication providers (GitHub, Email)
- [ ] Analytics dashboard for purchases
