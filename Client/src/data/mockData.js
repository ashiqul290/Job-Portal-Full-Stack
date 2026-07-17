export const categories = [
  {
    id: "cat_1",
    name: "Technology",
    slug: "technology",
    color: "#2563EB", // blue
    description: "The latest in tech trends, software development, and modern hardware innovations.",
  },
  {
    id: "cat_2",
    name: "Business",
    slug: "business",
    color: "#10B981", // green
    description: "Expert advice, entrepreneur stories, market trends, and economic reports.",
  },
  {
    id: "cat_3",
    name: "Lifestyle",
    slug: "lifestyle",
    color: "#EF4444", // red
    description: "Travel, health tips, personal finance, culinary adventures, and modern living.",
  },
  {
    id: "cat_4",
    name: "Health",
    slug: "health",
    color: "#F59E0B", // amber
    description: "Stay updated with expert fitness plans, nutritional guidelines, and mental health studies.",
  },
  {
    id: "cat_5",
    name: "Design",
    slug: "design",
    color: "#8B5CF6", // purple
    description: "UI/UX practices, graphic design highlights, fonts, and creative inspirations.",
  },
];

export const articles = [
  {
    id: "art_1",
    title: "The Rise of Artificial Intelligence in Software Engineering",
    slug: "rise-of-ai-in-software-engineering",
    summary: "How LLMs and AI coding assistants are shaping the future of software development.",
    content: `
      <p>Artificial Intelligence is no longer just a futuristic concept. In recent years, generative AI models have become an integral part of the developer workflow. From writing boilerplate code to identifying complex bugs, AI assistants are changing the speed and scope of software engineering.</p>
      
      <h3>The Current Landscape</h3>
      <p>Today's AI engines, powered by Large Language Models (LLMs), act as pair programmers. They excel at code completion, documentation generation, and unit test writing. Developers using these systems report up to a 50% increase in productivity for repetitive coding tasks.</p>
      
      <h3>Challenges and Limits</h3>
      <p>Despite their power, AI coding assistants are not flawless. They lack deep contextual understanding of enterprise architectures and can introduce subtle security vulnerabilities. The responsibility of verification and critical architectural decisions still rests entirely on human software engineers.</p>

      <h3>Looking Ahead</h3>
      <p>As these tools evolve, the role of developers will shift from manual syntax writing to high-level system design, prompt orchestration, and rigorous verification. Embracing AI will be key to staying competitive in the future tech landscape.</p>
    `,
    coverImage: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=1200&h=600&fit=crop&auto=format",
    category: "technology",
    author: {
      name: "Ashiful Islam",
      avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&h=100&fit=crop&auto=format",
      bio: "Lead Tech Writer and Software Architect interested in AI systems.",
    },
    views: 1240,
    likes: 45,
    comments: [
      { id: "c_1", user: { name: "John Doe" }, content: "Excellent insights! AI tools are definitely a booster.", date: "2026-07-15" },
      { id: "c_2", user: { name: "Alice Smith" }, content: "We must be careful with copyright issues in AI code.", date: "2026-07-16" }
    ],
    featured: true,
    trending: true,
    createdAt: "2026-07-15T12:00:00.000Z",
  },
  {
    id: "art_2",
    title: "Mastering TailwindCSS v4: Key New Features and Upgrades",
    slug: "mastering-tailwindcss-v4",
    summary: "A deep dive into Tailwind CSS v4's new CSS-first configuration and lightning-fast engine.",
    content: `
      <p>Tailwind CSS v4 introduces Oxide, a brand-new rust-based compiler that builds stylesheets up to 10x faster. Along with the performance gains, it changes how custom styling variables are managed, switching to a CSS-first approach.</p>
      
      <h3>CSS-First Configuration</h3>
      <p>Instead of configuring options in a tailwind.config.js file, v4 uses standard CSS rules inside your stylesheet. You can define theme variables using the @theme directive, directly mapping CSS variables to tailwind classes.</p>
      
      <h3>Simplified Setup</h3>
      <p>With Vite integration, setting up Tailwind v4 is simpler than ever. The compiler automatically detects source files, resolving content paths without manual glob array declarations.</p>
    `,
    coverImage: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?w=800&h=450&fit=crop&auto=format",
    category: "design",
    author: {
      name: "Sarah Chen",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&auto=format",
      bio: "Senior Frontend Developer specialized in CSS systems.",
    },
    views: 890,
    likes: 38,
    comments: [],
    featured: false,
    trending: true,
    createdAt: "2026-07-16T14:30:00.000Z",
  },
  {
    id: "art_3",
    title: "10 Essential Tips for Building a Successful Startup in 2026",
    slug: "ten-essential-tips-for-startup-success",
    summary: "Navigate the current venture landscape, raise funding, and build a high-performance team.",
    content: `
      <p>Building a startup in 2026 requires adaptability, lean planning, and early profitability. Venture Capital markets have shifted focus from raw user growth to strong unit economics and sustainable business models.</p>
      
      <h3>1. Solve a Real Problem</h3>
      <p>Always build something people need. Validate your hypothesis before writing code or renting offices.</p>
      
      <h3>2. Focus on Cash Flow</h3>
      <p>Raise capital strategically, but build your model to achieve breakeven early. Having positive cash flow guarantees survival.</p>
    `,
    coverImage: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=800&h=450&fit=crop&auto=format",
    category: "business",
    author: {
      name: "David Miller",
      avatar: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=100&h=100&fit=crop&auto=format",
      bio: "Co-founder of GrowthSpace and VC advisor.",
    },
    views: 1560,
    likes: 92,
    comments: [],
    featured: false,
    trending: true,
    createdAt: "2026-07-14T09:15:00.000Z",
  },
  {
    id: "art_4",
    title: "The Ultimate Guide to Modern Minimalist Living",
    slug: "ultimate-guide-to-minimalist-living",
    summary: "Clear your physical clutter, focus on wellness, and optimize your schedule for happiness.",
    content: `
      <p>Minimalism isn't just about owning fewer things—it's a mindset that prioritizes experiences, relationships, and mental clarity over consumerism.</p>
    `,
    coverImage: "https://images.unsplash.com/photo-1513694203232-719a280e022f?w=800&h=450&fit=crop&auto=format",
    category: "lifestyle",
    author: {
      name: "Emma Watson",
      avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop&auto=format",
      bio: "Lifestyle coach and wellness author.",
    },
    views: 450,
    likes: 12,
    comments: [],
    featured: false,
    trending: false,
    createdAt: "2026-07-17T08:00:00.000Z",
  }
];
