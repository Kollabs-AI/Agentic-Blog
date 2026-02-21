# 🤖 Agentic Blog System

> A modern, agent-friendly blog engine built for the AI era.

Born from the need to create content that serves both humans and AI agents, this blog system combines the power of MDX with structured metadata to enable semantic search, intelligent filtering, and AI-powered content discovery.

## ✨ Features

- **📝 MDX-Powered**: Write rich content with React components
- **🔍 Full-Text Search**: Search across titles, excerpts, and content
- **🏷️ Smart Filtering**: Filter by tags, categories, and technologies
- **🌐 Internationalization**: Built-in i18n support (English/Spanish)
- **🤖 Agent-Friendly**: Structured metadata for AI tools
- **⚡ Fast API**: Express + Prisma for blazing-fast queries
- **📱 Responsive**: Beautiful UI that works everywhere
- **🎨 Customizable**: Easy to theme and extend

## 🚀 Quick Start

### Prerequisites

- Node.js 20+
- PostgreSQL database
- npm or pnpm

### Installation

```bash
# Clone the repository
git clone https://github.com/YOUR_USERNAME/agentic-blog-system.git
cd agentic-blog-system

# Install dependencies
npm install

# Set up environment variables
cp .env.example .env
# Edit .env with your database URL

# Set up database
npx prisma migrate dev

# Start development
npm run dev:api      # API server on :3001
npm run dev:frontend # Frontend on :3000
```

## 📖 Documentation

- [Setup Guide](docs/SETUP.md) - Complete installation instructions
- [API Reference](docs/API.md) - API endpoints and usage
- [Writing Posts](docs/WRITING.md) - How to create blog posts
- [Deployment](docs/DEPLOYMENT.md) - Deploy to production

## 🏗️ Architecture

```
agentic-blog-system/
├── frontend/          # React + TypeScript frontend
│   ├── components/    # Blog UI components
│   ├── pages/         # Blog list & detail pages
│   └── lib/           # Utilities (URL helpers, i18n)
│
├── api/               # Express API server
│   ├── routes/        # API routes
│   ├── controllers/   # Request handlers
│   ├── services/      # Business logic
│   └── schemas/       # Validation schemas
│
├── database/          # Prisma schema
│   └── schema.prisma  # Database models
│
└── examples/          # Example blog posts
    └── posts/         # Sample MDX files
```

## 🎯 Use Cases

- **Personal Blog**: Share your thoughts and ideas
- **Technical Documentation**: Document your projects
- **Content Marketing**: SEO-friendly blog for your product
- **Knowledge Base**: Searchable internal wiki
- **AI Training Data**: Agent-friendly structured content

## 🤝 Who Uses This?

This blog system powers:
- [Kuality.design](https://kuality.design/blog) - Personal portfolio blog
- *Add your site here!*

## 💡 Philosophy

### Designed for Agents from Day One

Traditional blogs are designed for humans reading in browsers. We live in a world where AI agents need to discover, understand, and reason about content. This system provides:

- **Structured Metadata**: Tags, categories, technologies, key takeaways
- **Semantic Keywords**: Enable agent search and discovery
- **Agent Context Flag**: Mark posts that should be included in agent context
- **JSON API**: Clean, predictable data access

### Human-in-the-Loop

While optimized for AI, we never forget the human reader:
- Beautiful, responsive UI
- Fast full-text search
- Smart filtering
- Multilingual support

## 🛠️ Built With

- **Frontend**: React, TypeScript, TailwindCSS
- **Backend**: Express, Node.js
- **Database**: PostgreSQL, Prisma ORM
- **Content**: MDX (Markdown + JSX)
- **Search**: Full-text search with Prisma

## 📦 Related Projects

**Want AI-powered blog writing?**

Check out [AUSI](https://kollabs.ai/products/ausi) - an AI writing assistant that transforms your raw ideas into polished blog posts while keeping you in control.

AUSI handles:
- Drafting and structuring
- Image generation
- Translation
- SEO optimization
- Publishing automation

*The blog system is MIT licensed and free. AUSI is a commercial product.*

## 🤔 FAQ

**Q: Do I need AUSI to use this blog system?**  
A: No! This is a standalone blog engine. AUSI is an optional AI writing assistant.

**Q: Can I use this for commercial projects?**  
A: Yes! MIT license means you can use it however you want.

**Q: How do I add features like comments or analytics?**  
A: Check out the customization guide in the docs.

**Q: Does this work with [my framework]?**  
A: The API is framework-agnostic. The frontend is React, but you can use the API with Next.js, Vue, Svelte, etc.

## 📄 License

MIT © [Your Name]

## 🙏 Acknowledgments

Built with inspiration from:
- The MDX community
- Modern blogging platforms
- AI agent developers building the future

---

**⭐ If you find this useful, give it a star!**

Want to see it in action? Check out the [live demo](https://demo.agentic-blog.com) →
