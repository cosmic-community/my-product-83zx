# متجر الأعشاب الطبيعية (Herbal Products Store)

![App Preview](https://imgix.cosmicjs.com/da54a630-6b37-11f1-8dfe-457508ece1b8-autopilot-photo-1564890369478-c89ca6d9cde9-1781802305547.jpeg?w=1200&h=630&fit=crop&auto=format,compress)

A beautiful, modern, and fully responsive online store for selling natural herbal products (متجر لبيع المنتجات الأعشاب). Built with Next.js 16 and powered by [Cosmic](https://www.cosmicjs.com), this application showcases herbal products with their health benefits, usage instructions, pricing, and categories — all managed through your existing Cosmic content model.

## Features

- 🌿 **Beautiful Product Showcase** — Browse natural herbal products with rich imagery and detailed information
- 🏷️ **Category Browsing** — Organize and explore products by category
- 💚 **Health Benefits Display** — Highlight the health benefits of each herbal product
- 📖 **Usage Instructions** — Clear instructions on how to use each product
- 💰 **Pricing & Stock Status** — Real-time price display and in-stock indicators
- 🖼️ **Product Galleries** — Multiple product images with optimized loading
- 📱 **Fully Responsive** — Looks great on mobile, tablet, and desktop
- ⚡ **Fast & SEO-Optimized** — Server-rendered pages with Next.js App Router
- 🌐 **RTL-Ready** — Right-to-left layout support for Arabic content

## Clone this Project

Want to create your own version of this project with all the content and structure? Clone this Cosmic bucket and code repository to get started instantly:

[![Clone this Project](https://img.shields.io/badge/Clone%20this%20Project-29abe2?style=for-the-badge&logo=cosmic&logoColor=white)](https://app.cosmicjs.com/projects/new?clone_bucket=6a3424ed9f5d95ad199632e4&clone_repository=6a34262c9f5d95ad1996332a)

## Prompts

This application was built using the following prompts to generate the content structure and code:

### Content Model Prompt

> "Create content models for a SaaS product website with features, pricing tiers, documentation pages, and customer testimonials.
>
> User instructions: صفحة لبيع المنتجات الاعشاب"

### Code Generation Prompt

> Build a Next.js application for an online business called "My Product". The content is managed in Cosmic CMS with the following object types: categories, products. Create a beautiful, modern, responsive design with a homepage and pages for each content type.
>
> User instructions: صفحة لبيع المنتجات الاعشاب

The app has been tailored to work with your existing Cosmic content structure and includes all the features requested above.

## Technologies Used

- **Next.js 16** (App Router)
- **React 19**
- **TypeScript**
- **Tailwind CSS**
- **Cosmic** ([SDK](https://www.cosmicjs.com/docs))

## Getting Started

### Prerequisites

- Node.js 18+ or Bun
- A Cosmic account and bucket

### Installation

1. Clone the repository
2. Install dependencies:

```bash
bun install
```

3. Set up your environment variables (these are automatically provided when cloning from Cosmic):

```
COSMIC_BUCKET_SLUG=your-bucket-slug
COSMIC_READ_KEY=your-read-key
COSMIC_WRITE_KEY=your-write-key
```

4. Run the development server:

```bash
bun run dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Cosmic SDK Examples

```typescript
import { cosmic } from '@/lib/cosmic'

// Fetch all products with their categories
const response = await cosmic.objects
  .find({ type: 'products' })
  .props(['id', 'slug', 'title', 'metadata'])
  .depth(1)

const products = response.objects

// Fetch a single product by slug
const { object } = await cosmic.objects
  .findOne({ type: 'products', slug: 'chamomile-tea' })
  .depth(1)
```

## Cosmic CMS Integration

This application uses the following content types from your Cosmic bucket:

- **Categories** (`categories`): Organize products into groups with name, description, and featured image
- **Products** (`products`): Herbal products with name, description, health benefits, usage instructions, price, weight, stock status, product image, gallery, and category relationship

All data is fetched server-side using the Cosmic SDK with the `depth` parameter to resolve connected category objects. Learn more in the [Cosmic docs](https://www.cosmicjs.com/docs).

## Deployment Options

### Vercel (Recommended)

1. Push your code to a Git repository
2. Import the project in Vercel
3. Add your environment variables (`COSMIC_BUCKET_SLUG`, `COSMIC_READ_KEY`, `COSMIC_WRITE_KEY`)
4. Deploy

### Netlify

1. Connect your repository to Netlify
2. Set build command to `bun run build`
3. Add environment variables
4. Deploy

<!-- README_END -->