
# 📚 The Reading Circle - Book Club Website

A beautiful, modern Next.js website for book clubs featuring curated literature, discussion questions, and community engagement. Built with TypeScript, React, and PostgreSQL.

![Next.js](https://img.shields.io/badge/Next.js-14.2-black)
![TypeScript](https://img.shields.io/badge/TypeScript-5.2-blue)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-Database-blue)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.3-38bdf8)

## ✨ Features

- **📖 12 Curated Books** - Diverse collection spanning multiple genres including historical fiction, memoir, contemporary fiction, classics, and more
- **💬 Discussion Questions** - Each book includes thoughtful discussion questions designed to spark meaningful conversations
- **🎨 Beautiful UI** - Warm, literary-themed design with smooth animations and responsive layout
- **📝 Contact Form** - Integrated contact form with PostgreSQL database storage
- **🔍 Individual Book Pages** - Detailed pages for each book with descriptions, author information, and why it's perfect for book clubs
- **📱 Fully Responsive** - Optimized for all devices from mobile to desktop
- **⚡ Fast Performance** - Server-side rendering and static generation for optimal speed

## 📚 Featured Books

1. **The Nightingale** by Kristin Hannah - Historical Fiction
2. **Educated** by Tara Westover - Memoir
3. **Where the Crawdads Sing** by Delia Owens - Contemporary Fiction / Mystery
4. **The Kite Runner** by Khaled Hosseini - Literary Fiction
5. **Born a Crime: Stories from a South African Childhood** by Trevor Noah - Memoir / Humor
6. **The Silent Patient** by Alex Michaelides - Psychological Thriller
7. **The Vanishing Half** by Brit Bennett - Contemporary Fiction
8. **Beloved** by Toni Morrison - Literary Fiction / Classic
9. **Sapiens: A Brief History of Humankind** by Yuval Noah Harari - Non-Fiction
10. **All the Light We Cannot See** by Anthony Doerr - Historical Fiction
11. **The Great Gatsby** by F. Scott Fitzgerald - Classic Literature
12. **The Book Thief** by Markus Zusak - Historical Fiction

## 🛠️ Tech Stack

- **Framework:** [Next.js 14](https://nextjs.org/) with App Router
- **Language:** [TypeScript](https://www.typescriptlang.org/)
- **Styling:** [Tailwind CSS](https://tailwindcss.com/)
- **UI Components:** [Radix UI](https://www.radix-ui.com/) & [Shadcn/ui](https://ui.shadcn.com/)
- **Animations:** [Framer Motion](https://www.framer.com/motion/)
- **Database:** [PostgreSQL](https://www.postgresql.org/)
- **ORM:** [Prisma](https://www.prisma.io/)
- **Icons:** [Lucide React](https://lucide.dev/)
- **Forms:** [React Hook Form](https://react-hook-form.com/)
- **Package Manager:** Yarn

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ 
- Yarn package manager
- PostgreSQL database

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/PranshuS007/book-club-website.git
   cd book-club-website
   ```

2. **Navigate to the Next.js workspace**
   ```bash
   cd nextjs_space
   ```

3. **Install dependencies**
   ```bash
   yarn install
   ```

4. **Set up environment variables**
   
   Create a `.env` file in the `nextjs_space` directory:
   ```env
   DATABASE_URL="postgresql://username:password@localhost:5432/book_club?schema=public"
   ```

5. **Set up the database**
   ```bash
   # Generate Prisma client
   yarn prisma generate
   
   # Run database migrations
   yarn prisma db push
   
   # (Optional) Seed the database if you have seed data
   yarn prisma db seed
   ```

6. **Run the development server**
   ```bash
   yarn dev
   ```

7. **Open your browser**
   
   Visit [http://localhost:3000](http://localhost:3000) to see the website

## 📁 Project Structure

```
book-club-website/
├── nextjs_space/
│   ├── app/                    # Next.js App Router
│   │   ├── page.tsx           # Homepage
│   │   ├── layout.tsx         # Root layout
│   │   ├── globals.css        # Global styles
│   │   ├── about/             # About page
│   │   ├── books/             # Books listing and individual book pages
│   │   ├── contact/           # Contact page
│   │   └── api/               # API routes
│   │       └── contact/       # Contact form submission endpoint
│   ├── components/            # React components
│   │   ├── ui/               # Shadcn UI components
│   │   └── theme-provider.tsx
│   ├── lib/                   # Utility functions and data
│   │   ├── books-data.ts     # Book collection data
│   │   ├── db.ts             # Database connection
│   │   └── utils.ts          # Helper functions
│   ├── prisma/               # Database schema and migrations
│   │   └── schema.prisma     # Prisma schema
│   ├── public/               # Static assets
│   ├── hooks/                # Custom React hooks
│   ├── package.json
│   ├── tailwind.config.ts    # Tailwind configuration
│   └── tsconfig.json         # TypeScript configuration
└── README.md                  # This file
```

## 🗄️ Database Schema

The application uses PostgreSQL with Prisma ORM. The main model is:

**ContactSubmission**
- `id` - Unique identifier (CUID)
- `name` - Sender's name
- `email` - Sender's email
- `subject` - Message subject
- `message` - Message content
- `status` - Submission status (default: "new")
- `createdAt` - Timestamp of submission
- `updatedAt` - Last update timestamp

## 🎨 Customization

### Adding New Books

Edit `/nextjs_space/lib/books-data.ts` and add a new book object:

```typescript
{
  title: "Book Title",
  author: "Author Name",
  genre: "Genre",
  coverImage: "https://i.pinimg.com/564x/dc/2f/0d/dc2f0df1483ba3a62635a9d12bae1320.jpg",
  description: "Book description...",
  whyGoodForBookClub: "Why this book is great for discussions...",
  discussionQuestions: [
    "Question 1?",
    "Question 2?",
    // ...
  ]
}
```

### Customizing Theme Colors

Edit `/nextjs_space/tailwind.config.ts` to modify the color scheme:

```typescript
colors: {
  brown: {
    // Custom brown shades
  },
  cream: {
    // Custom cream shades
  },
  accent: '#d97706', // Change accent color
}
```

## 📦 Building for Production

```bash
cd nextjs_space
yarn build
yarn start
```

## 🚢 Deployment

This Next.js application can be deployed to:

- **Vercel** (Recommended) - Zero configuration deployment
- **Netlify** - Git-based deployment
- **AWS** - Using EC2, Elastic Beanstalk, or Amplify
- **Docker** - Containerized deployment
- **Any Node.js hosting platform**

### Environment Variables for Production

Ensure your production environment has:
- `DATABASE_URL` - Production PostgreSQL connection string
- `NODE_ENV=production`

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 👤 Author

**PranshuS007**
- GitHub: [@PranshuS007](https://github.com/PranshuS007)

## 🙏 Acknowledgments

- Book cover images sourced from Abacus AI CDN
- UI components from [Shadcn/ui](https://ui.shadcn.com/)
- Icons from [Lucide](https://lucide.dev/)

---

Made with ❤️ for book lovers everywhere
