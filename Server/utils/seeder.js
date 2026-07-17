const Category = require("../models/Category");
const Article = require("../models/Article");
const User = require("../models/User");
const Comment = require("../models/Comment");

const seedData = async () => {
  // Check if seeding is already done
  const categoryCount = await Category.countDocuments();
  if (categoryCount > 0) {
    console.log("Database already has categories. Skipping seeding...");
    return;
  }

  console.log("Seeding database with initial mock data...");

  // 1. Seed Authors/Users
  const password = "password123"; // default password for seeded accounts
  const authorsData = [
    {
      name: "Ashiful Islam",
      email: "ashiful@insightink.com",
      password,
      bio: "Lead Tech Writer and Software Architect interested in AI systems.",
      avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&h=100&fit=crop&auto=format",
    },
    {
      name: "Sarah Chen",
      email: "sarah@insightink.com",
      password,
      bio: "Senior Frontend Developer specialized in CSS systems.",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&auto=format",
    },
    {
      name: "David Miller",
      email: "david@insightink.com",
      password,
      bio: "Co-founder of GrowthSpace and VC advisor.",
      avatar: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=100&h=100&fit=crop&auto=format",
    },
    {
      name: "Emma Watson",
      email: "emma@insightink.com",
      password,
      bio: "Lifestyle coach and wellness author.",
      avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop&auto=format",
    },
    // Seed standard commenters
    {
      name: "John Doe",
      email: "john@example.com",
      password,
      bio: "An avid tech reader and software hobbyist.",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop&auto=format",
    },
    {
      name: "Alice Smith",
      email: "alice@example.com",
      password,
      bio: "A product designer who loves layout design and typography.",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&auto=format",
    },
  ];

  const createdUsers = [];
  for (const auth of authorsData) {
    let user = await User.findOne({ email: auth.email });
    if (!user) {
      user = await User.create(auth);
      console.log(`Created user: ${user.name}`);
    }
    createdUsers.push(user);
  }

  const findUserByName = (name) => createdUsers.find((u) => u.name === name);

  // 2. Seed Categories
  const categoriesData = [
    {
      name: "Technology",
      color: "#2563EB",
      description: "The latest in tech trends, software development, and modern hardware innovations.",
    },
    {
      name: "Business",
      color: "#10B981",
      description: "Expert advice, entrepreneur stories, market trends, and economic reports.",
    },
    {
      name: "Lifestyle",
      color: "#EF4444",
      description: "Travel, health tips, personal finance, culinary adventures, and modern living.",
    },
    {
      name: "Health",
      color: "#F59E0B",
      description: "Stay updated with expert fitness plans, nutritional guidelines, and mental health studies.",
    },
    {
      name: "Design",
      color: "#8B5CF6",
      description: "UI/UX practices, graphic design highlights, fonts, and creative inspirations.",
    },
  ];

  const createdCategories = [];
  for (const cat of categoriesData) {
    let category = await Category.findOne({ name: cat.name });
    if (!category) {
      category = await Category.create(cat);
      console.log(`Created category: ${category.name}`);
    }
    createdCategories.push(category);
  }

  const findCategoryBySlug = (slug) => createdCategories.find((c) => c.slug === slug);

  // 3. Seed Articles
  const articlesData = [
    {
      title: "The Rise of Artificial Intelligence in Software Engineering",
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
      categorySlug: "technology",
      authorName: "Ashiful Islam",
      views: 1240,
      featured: true,
      trending: true,
      createdAt: "2026-07-15T12:00:00.000Z",
    },
    {
      title: "Mastering TailwindCSS v4: Key New Features and Upgrades",
      summary: "A deep dive into Tailwind CSS v4's new CSS-first configuration and lightning-fast engine.",
      content: `
        <p>Tailwind CSS v4 introduces Oxide, a brand-new rust-based compiler that builds stylesheets up to 10x faster. Along with the performance gains, it changes how custom styling variables are managed, switching to a CSS-first approach.</p>
        
        <h3>CSS-First Configuration</h3>
        <p>Instead of configuring options in a tailwind.config.js file, v4 uses standard CSS rules inside your stylesheet. You can define theme variables using the @theme directive, directly mapping CSS variables to tailwind classes.</p>
        
        <h3>Simplified Setup</h3>
        <p>With Vite integration, setting up Tailwind v4 is simpler than ever. The compiler automatically detects source files, resolving content paths without manual glob array declarations.</p>
      `,
      coverImage: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?w=800&h=450&fit=crop&auto=format",
      categorySlug: "design",
      authorName: "Sarah Chen",
      views: 890,
      featured: false,
      trending: true,
      createdAt: "2026-07-16T14:30:00.000Z",
    },
    {
      title: "10 Essential Tips for Building a Successful Startup in 2026",
      summary: "Navigate the current venture landscape, raise funding, and build a high-performance team.",
      content: `
        <p>Building a startup in 2026 requires adaptability, lean planning, and early profitability. Venture Capital markets have shifted focus from raw user growth to strong unit economics and sustainable business models.</p>
        
        <h3>1. Solve a Real Problem</h3>
        <p>Always build something people need. Validate your hypothesis before writing code or renting offices.</p>
        
        <h3>2. Focus on Cash Flow</h3>
        <p>Raise capital strategically, but build your model to achieve breakeven early. Having positive cash flow guarantees survival.</p>
      `,
      coverImage: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=800&h=450&fit=crop&auto=format",
      categorySlug: "business",
      authorName: "David Miller",
      views: 1560,
      featured: false,
      trending: true,
      createdAt: "2026-07-14T09:15:00.000Z",
    },
    {
      title: "The Ultimate Guide to Modern Minimalist Living",
      summary: "Clear your physical clutter, focus on wellness, and optimize your schedule for happiness.",
      content: `
        <p>Minimalism isn't just about owning fewer things—it's a mindset that prioritizes experiences, relationships, and mental clarity over consumerism.</p>
      `,
      coverImage: "https://images.unsplash.com/photo-1513694203232-719a280e022f?w=800&h=450&fit=crop&auto=format",
      categorySlug: "lifestyle",
      authorName: "Emma Watson",
      views: 450,
      featured: false,
      trending: false,
      createdAt: "2026-07-17T08:00:00.000Z",
    },
  ];

  const createdArticles = [];
  for (const art of articlesData) {
    const categoryObj = findCategoryBySlug(art.categorySlug);
    const authorObj = findUserByName(art.authorName);

    if (!categoryObj || !authorObj) {
      console.warn(`Skipping article "${art.title}" due to missing category or author`);
      continue;
    }

    const articleData = {
      title: art.title,
      summary: art.summary,
      content: art.content,
      coverImage: art.coverImage,
      category: categoryObj._id,
      author: authorObj._id,
      views: art.views,
      featured: art.featured,
      trending: art.trending,
      likes: [],
      createdAt: new Date(art.createdAt),
    };

    let article = await Article.findOne({ title: art.title });
    if (!article) {
      article = await Article.create(articleData);
      console.log(`Created article: ${article.title}`);
    }
    createdArticles.push(article);
  }

  // 4. Seed Comments
  const firstArticle = createdArticles.find((a) => a.title.includes("Rise of Artificial Intelligence"));
  if (firstArticle) {
    const johnUser = findUserByName("John Doe");
    const aliceUser = findUserByName("Alice Smith");

    const commentsData = [
      {
        article: firstArticle._id,
        user: johnUser._id,
        content: "Excellent insights! AI tools are definitely a booster.",
        createdAt: new Date("2026-07-15T14:00:00.000Z"),
      },
      {
        article: firstArticle._id,
        user: aliceUser._id,
        content: "We must be careful with copyright issues in AI code.",
        createdAt: new Date("2026-07-16T10:00:00.000Z"),
      },
    ];

    for (const comm of commentsData) {
      const commentExists = await Comment.findOne({
        article: comm.article,
        user: comm.user,
        content: comm.content,
      });

      if (!commentExists) {
        await Comment.create(comm);
        console.log(`Created comment on "${firstArticle.title}"`);
      }
    }
  }

  console.log("Seeding process completed successfully!");
};

module.exports = seedData;
