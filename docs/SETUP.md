# Setup Guide

## Prerequisites

- Node.js 20 or higher
- PostgreSQL database (local or hosted)
- npm, pnpm, or yarn

## Step 1: Clone and Install

```bash
git clone https://github.com/YOUR_USERNAME/agentic-blog-system.git
cd agentic-blog-system
npm install
```

## Step 2: Database Setup

### Option A: Local PostgreSQL

```bash
# Install PostgreSQL (macOS)
brew install postgresql@16
brew services start postgresql@16

# Create database
createdb agentic_blog
```

### Option B: Hosted Database (Recommended)

Use [Neon](https://neon.tech), [Supabase](https://supabase.com), or [Railway](https://railway.app) for a managed PostgreSQL database.

## Step 3: Environment Variables

Create `.env` file:

```env
# Database
DATABASE_URL="postgresql://user:password@localhost:5432/agentic_blog"

# API
PORT=3001
NODE_ENV=development

# Frontend
VITE_API_BASE_URL=http://localhost:3001
```

## Step 4: Run Migrations

```bash
npx prisma migrate dev
```

## Step 5: Seed Data (Optional)

```bash
npm run seed
```

## Step 6: Start Development Servers

```bash
# Terminal 1 - API
npm run dev:api

# Terminal 2 - Frontend  
npm run dev:frontend
```

Visit:
- Frontend: http://localhost:3000
- API: http://localhost:3001

## Next Steps

- [Create your first post](WRITING.md)
- [Customize the theme](CUSTOMIZATION.md)
- [Deploy to production](DEPLOYMENT.md)
