# Gift Diary 💝

A wholesome, kawaii-inspired web app to log and celebrate the gifts you give and receive.

## Features

- 🎁 Log gifts with photos, notes, and dates
- 💝 Beautiful timeline of your generosity
- 🌍 Share public gift lists via unique links
- 🌙 Gorgeous light/dark mode
- ✨ Delightful animations & confetti celebrations
- 🔐 Secure authentication with Supabase

## Tech Stack

- **Frontend:** React 18, TypeScript, Vite
- **Styling:** Tailwind CSS, shadcn/ui
- **Backend:** Supabase (Auth + PostgreSQL)
- **Libraries:** React Router, React Hook Form, Zod, date-fns, Sonner, Lucide React

## Setup

### 1. Prerequisites

- Node.js 18+ and npm/yarn/pnpm
- Supabase account ([supabase.com](https://supabase.com))

### 2. Clone & Install
```bash
git clone <your-repo>
cd gift-diary
npm install
```

### 3. Supabase Setup

Create a new Supabase project, then run these SQL commands:
```sql
-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- Create profiles table
create table profiles (
  id uuid references auth.users on delete cascade primary key,
  username text,
  is_public boolean default false,
  created_at timestamptz default now()
);

-- Create gifts table
create table gifts (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references auth.users on delete cascade not null,
  recipient text not null,
  description text not null,
  note text,
  gift_date date not null,
  is_public boolean default false,
  image_url text,
  created_at timestamptz default now()
);

-- Enable Row Level Security
alter table profiles enable row level security;
alter table gifts enable row level security;

-- Profiles policies
create policy "Users can view their own profile"
  on profiles for select
  using (auth.uid() = id);

create policy "Users can update their own profile"
  on profiles for update
  using (auth.uid() = id);

create policy "Users can insert their own profile"
  on profiles for insert
  with check (auth.uid() = id);

-- Gifts policies
create policy "Users can view their own gifts"
  on gifts for select
  using (auth.uid() = user_id);

create policy "Anyone can view public gifts"
  on gifts for select
  using (is_public = true);

create policy "Users can insert their own gifts"
  on gifts for insert
  with check (auth.uid() = user_id);

create policy "Users can update their own gifts"
  on gifts for update
  using (auth.uid() = user_id);

create policy "Users can delete their own gifts"
  on gifts for delete
  using (auth.uid() = user_id);

-- Create indexes
create index gifts_user_id_idx on gifts(user_id);
create index gifts_is_public_idx on gifts(is_public);
create index gifts_gift_date_idx on gifts(gift_date desc);
```

### 4. Environment Variables

Create `.env` file:
```env
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

### 5. Run Development Server
```bash
npm run dev
```

Visit `http://localhost:5173`

## Authentication Setup

In your Supabase dashboard:

1. Go to Authentication → Providers
2. Enable **Email** provider
3. Enable **Google** OAuth (optional but recommended)
   - Add authorized redirect URLs: `http://localhost:5173/**` and your production URL

## Deployment

Build for production:
```bash
npm run build
```

Deploy the `dist` folder to Vercel, Netlify, or your preferred host.

## Future Enhancements

- [ ] Solana wallet integration for NFT gifts
- [ ] Gift categories & tags
- [ ] Search & filtering
- [ ] Gift reminders
- [ ] Social features (reactions, comments)

## License

MIT

---

Made with 💖 by [Your Name]