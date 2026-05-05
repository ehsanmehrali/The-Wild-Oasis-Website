# The Wild Oasis Website

A modern luxury cabin reservation platform built with Next.js 14, React, and Supabase. This full-stack application allows users to browse available cabins, make reservations, and manage their bookings with a seamless user experience.

## 🌟 Features

- **Cabin Discovery**: Browse and filter luxury cabins with detailed information and pricing
- **User Authentication**: Secure Google OAuth authentication with NextAuth.js
- **Reservation Management**: Create, view, update, and cancel cabin reservations
- **User Profiles**: Manage guest information and view reservation history
- **Responsive Design**: Mobile-friendly interface built with Tailwind CSS
- **Real-time Data**: Supabase backend for real-time database operations
- **Server-side Rendering**: Optimized performance with Next.js App Router

## 🛠️ Tech Stack

- **Framework**: [Next.js 14](https://nextjs.org/)
- **Frontend**: React 18 with Server Components
- **Authentication**: [NextAuth.js 5](https://authjs.dev/)
- **Database**: [Supabase](https://supabase.com/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **UI Components**: [Heroicons](https://heroicons.com/), [React Day Picker](https://react-day-picker.js.org/)
- **Date Handling**: [date-fns](https://date-fns.org/)
- **Deployment**: Vercel (recommended for Next.js)

## 📋 Prerequisites

- Node.js 18+ and npm/yarn
- Supabase account and project
- Google OAuth credentials
- Environment variables configured

## 🚀 Getting Started

### 1. Clone the Repository

```bash
git clone <repository-url>
cd the-wild-oasis-website
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Environment Variables

Create a `.env.local` file in the root directory and add:

```env
# Supabase
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key

# NextAuth & Google OAuth
AUTH_GOOGLE_ID=your_google_client_id
AUTH_GOOGLE_SECRET=your_google_client_secret
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your_nextauth_secret
```

### 4. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📁 Project Structure

```
app/
├── _components/        # Reusable React components
├── _lib/              # Utility functions and services
│   ├── actions.js     # Server actions
│   ├── auth.js        # Authentication configuration
│   ├── data-service.js # Database operations
│   └── supabase.js    # Supabase client setup
├── _styles/           # Global styles
├── api/               # API routes
├── cabins/            # Cabin listing and details pages
├── account/           # User account pages (reservations, profile)
├── about/             # About page
├── login/             # Login page
└── layout.js          # Root layout
```

## 🔧 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run prod` - Build and start production server
- `npm run lint` - Run ESLint

## 🔐 Authentication

The app uses **Google OAuth** via NextAuth.js for secure authentication. When a user signs in:

1. Google OAuth flow is initiated
2. User data is verified
3. Guest profile is created in Supabase if new
4. User is redirected to the application

## 💾 Database Schema

The Supabase database includes tables for:

- **Guests**: User information and profiles
- **Cabins**: Cabin details, pricing, and availability
- **Bookings**: Reservation information and status

## 🎨 Styling

The project uses **Tailwind CSS** for styling with custom configuration in `tailwind.config.js`. All components use utility classes for consistent, responsive design.

## 📱 Key Pages

| Page          | Route                   | Description                      |
| ------------- | ----------------------- | -------------------------------- |
| Home          | `/`                     | Landing page with cabin showcase |
| Cabins        | `/cabins`               | List of available cabins         |
| Cabin Details | `/cabins/[cabinId]`     | Individual cabin information     |
| Login         | `/login`                | Google authentication page       |
| Account       | `/account`              | User dashboard                   |
| Reservations  | `/account/reservations` | View and manage bookings         |
| Profile       | `/account/profile`      | Edit user information            |
| About         | `/about`                | About the company                |

## 🚦 Middleware

The app includes middleware (`middleware.js`) for route protection and authentication checks.

## 📦 Deployment

### Deploy to Vercel (Recommended)

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Add environment variables in Vercel project settings
4. Deploy with one click

```bash
# Or deploy using Vercel CLI
npm i -g vercel
vercel
```

## 🐛 Troubleshooting

- **Authentication fails**: Verify Google OAuth credentials in `.env.local`
- **Database errors**: Check Supabase connection and table permissions
- **Build errors**: Clear `.next` folder and reinstall dependencies

## 📝 License

This project is private and for educational purposes.

## 🤝 Contributing

Contributions are welcome! Please follow the existing code structure and style guidelines.

---

Built as part of The Ultimate React Course by Jonas Schmedtmann
