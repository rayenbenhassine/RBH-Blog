# 🚀 RBH Blog: The Ultimate Multi-Tenant Blogging Platform

**RBH Blog** is a high-performance, feature-rich multi-tenant blogging platform designed for the modern web. Leveraging the very best in contemporary web development, this application allows multiple customers (tenants) to host their blogs from a single, highly-optimized codebase, complete with custom domains and secure authentication.

## ✨ Tech Stack & Features

We didn't just pick good tech; we picked the _best_ tech and combined it to create a powerhouse application.

### 🌐 Core Technologies

- **Next.js 15:** The foundation for a fast, full-stack application using the cutting-edge **App Router**.
- **Vercel:** Seamless, performance-optimized deployment.
- **Supabase (Postgres):** A scalable and reliable database solution for tenant data.
- **Prisma:** The next-generation ORM for simplified database access and schema management.
- **Tailwind CSS & shadcn/ui:** For a beautiful, accessible, and highly customizable UI.

### 🔐 Authentication & Security

We've integrated a top-tier authentication system to ensure all tenants and users are secure.

- **Kinde Authentication:** Enterprise-grade auth with essential features:
  - **MFA (Multi-Factor Authentication)**
  - **Passwordless Authentication**
  - **OAuth (Google and GitHub)**

### 💰 Payments & E-commerce

Monetization and subscription management are built right in.

- **Stripe Integration:** Handle subscriptions and payments.
- **Stripe Webhooks:** Reliable real-time updates for subscription status changes.

### ✅ Development & Performance

Focused on a clean codebase and maximum performance.

- **Server Side Implementation:** Optimized for speed and SEO.
- **Zod and Conform:** Robust, server-side data validation.
- **Unique Subdirectory Validation:** Critical for a secure and functional multi-tenant architecture.
- **Uploadthing:** Simple and reliable file uploads.
- **Clean Code & Performance Optimized:** Ready for production at scale.

## 🛠️ Getting Started

Follow these steps to get a local copy of the project up and running. **(Don't worry, we're using npm like the good ol' days.)**

### Prerequisites

- Node.js (v18+)
- npm (pre-installed with Node.js)
- A Supabase project
- Kinde, Stripe, and Uploadthing accounts for API keys

### Installation

1.  **Install dependencies:**

    ```bash
    npm install
    ```

2.  **Set up Environment Variables:**
    Create a `.env.local` file in the root and add your API keys and database URL.

    > **Heads Up:** See `.env.example` for a list of all required variables (Supabase URL, Kinde keys, Stripe secrets, etc.).

3.  **Database Migration:**
    Push your schema to Supabase using Prisma:

    ```bash
    npx prisma db push
    ```

4.  **Run the Development Server:**
    ```bash
    npm run dev
    ```

The application should now be running at `http://localhost:3000`. Time to start blogging!
