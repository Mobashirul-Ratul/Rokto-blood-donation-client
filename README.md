# 🩸 Rokto | Blood Donation Application

**Give blood. Save a life.**

Rokto is a blood donation web application that connects people who need blood with donors in the same district. Donors can register, answer pending requests and manage their own, volunteers keep request statuses up to date, and admins manage users and see platform statistics.

🌐 **Live Demo:** [rokto-blood-donation-plum.vercel.app](https://rokto-blood-donation-plum.vercel.app)

🖥️ **Server Repository:** [https://rokto-blood-donation-backend.vercel.app](https://rokto-blood-donation-backend.vercel.app)

## ✨ Key Features

- 🔐 **Authentication:** Register and log in with JWT-based sessions. The session is restored on reload, so logged-in users are never sent back to the login page.
- 👥 **Role-Based Access:** Three roles with their own dashboards: Admin, Volunteer and Donor.
- 🩸 **Donation Requests:** Create, edit and delete requests, with a confirmation modal before deleting.
- 🤝 **Donate Flow:** Open a request and confirm your donation to move it from pending to in progress, then mark it done or canceled.
- 🔎 **Search Donors:** Find donors by blood group, district and upazila, and download the results as a PDF.
- 📋 **Filters & Pagination:** Filter requests by status and users by active or blocked, with paginated tables.
- 🛡️ **User Management:** Admins can block or unblock users and make them volunteers or admins.
- 📊 **Dashboard Charts:** Stat cards and a daily, weekly and monthly requests chart for admins and volunteers.
- 💳 **Funding:** Give funds through Stripe Checkout and view all contributions in a table.
- 🤖 **AI Chatbot:** Ask general questions about donor eligibility, preparation, the donation process and aftercare. It always reminds users to consult a healthcare professional.
- 🖼️ **Avatar Upload:** Profile images are uploaded through imgBB.
- 🇧🇩 **Bangladesh Locations:** District and upazila selectors using the bangladesh-geocode data.
- 📱 **Responsive Design:** A user-friendly interface on mobile, tablet and desktop, with a sidebar dashboard.

## 🛠️ Technologies Used

- **Next.js** — React framework (App Router)
- **React & TypeScript** — Component-based, typed user interfaces
- **Tailwind CSS** — Responsive styling
- **shadcn/ui** — UI components built on Radix UI primitives
- **Express.js & MongoDB** — Backend API and database (see the server repository)
- **Stripe** — Payment processing for funding
- **Vercel** — Deployment and hosting

### 📦 npm Packages

`next`, `react`, `react-dom`, `typescript`, `tailwindcss`, `@radix-ui/react-*`, `class-variance-authority`, `clsx`, `tailwind-merge`, `lucide-react`, `sonner`, `recharts`, `jspdf`, `jspdf-autotable`, `@fontsource-variable/bricolage-grotesque`, `@fontsource-variable/public-sans`

## 🚀 Getting Started

### Prerequisites

- Node.js (18.18 or newer)
- npm
- Git
- The Rokto server running locally or deployed (see the server repository)

### 1. Clone the repository

```bash
git clone https://github.com/your-username/blood-donation-client.git
```

### 2. Navigate to the project

```bash
cd blood-donation-client
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure environment variables

Create a `.env.local` file in the project root (next to `package.json`, not inside `src`):

```bash
NEXT_PUBLIC_API_URL=http://localhost:5000
NEXT_PUBLIC_IMGBB_KEY=your-imgbb-api-key
```

> **Note:** Never commit your secret keys or `.env.local` file to GitHub. Use your deployed server URL for `NEXT_PUBLIC_API_URL` in production, with no trailing slash.

### 5. Start the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 6. Build the project

```bash
npm run build
```

## 📁 Routes

| Route | Access | Description |
| --- | --- | --- |
| `/` | Public | Home page with hero, latest requests and contact form |
| `/login` | Public | Log in |
| `/register` | Public | Create a donor account |
| `/donation-requests` | Public | All pending donation requests |
| `/donation-requests/[id]` | Private | Request details and donate modal |
| `/search` | Public | Search donors by blood group and location |
| `/funding` | Private | View funds and give funding |
| `/dashboard` | Private | Role-based dashboard home |
| `/dashboard/profile` | Private | View and edit your profile |
| `/dashboard/my-donation-requests` | Private | Your own requests with filter and pagination |
| `/dashboard/create-donation-request` | Private | Create a new request |
| `/dashboard/edit-donation-request/[id]` | Private | Edit a request |
| `/dashboard/all-users` | Admin | Manage users |
| `/dashboard/all-blood-donation-request` | Admin, Volunteer | Manage all requests |

## 🌐 Deployment

The application is deployed on Vercel.

**Live Demo:** https://rokto-blood-donation-plum.vercel.app/

To deploy your own copy:

1. Push the project to GitHub and import it in Vercel.
2. Add `NEXT_PUBLIC_API_URL` and `NEXT_PUBLIC_IMGBB_KEY` under **Project → Settings → Environment Variables**.
3. Redeploy after changing environment variables.
4. In the server project, set `CLIENT_URL` to your client URL so CORS allows it.

## 🙏 Credits

District and upazila data comes from [nuhil/bangladesh-geocode](https://github.com/nuhil/bangladesh-geocode). Icons are from [Lucide](https://lucide.dev). This project is built for learning and demonstration purposes.

## 🎯 Project Purpose

Rokto aims to make finding and giving blood simpler by connecting donors and recipients through a fast, responsive and easy-to-use web application.

---

Developed with ❤️ using Next.js
