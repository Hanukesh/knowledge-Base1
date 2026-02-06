const mongoose = require("mongoose");
const Article = require("./models/Article");
require("dotenv").config();

// Sample articles data
const sampleArticles = [
  {
    title: "Getting Started with Knowledge Base",
    content: "Welcome to the Knowledge Base! This is a comprehensive guide to help you get started. Learn how to create, manage, and organize your articles effectively.",
    createdBy: "Admin",
    role: "Trainer",
    tags: ["getting-started", "tutorial", "basics"],
    status: "published"
  },
  {
    title: "Best Practices for Article Creation",
    content: "Learn the best practices for creating engaging and informative articles. This guide covers structure, formatting, SEO optimization, and user engagement strategies.",
    createdBy: "Sarah Johnson",
    role: "Trainer",
    tags: ["best-practices", "writing", "article-creation"],
    status: "published"
  },
  {
    title: "Advanced Search Features",
    content: "Master the advanced search features to find exactly what you need. Search by keywords, filter by tags, and use Boolean operators for precise results.",
    createdBy: "Mike Davis",
    role: "Developer",
    tags: ["search", "advanced-features", "documentation"],
    status: "published"
  },
  {
    title: "Managing Your Profile",
    content: "Learn how to customize your profile, manage preferences, and configure notifications. Keep your account secure and up to date.",
    createdBy: "Emily Chen",
    role: "Manager",
    tags: ["profile", "settings", "user-management"],
    status: "published"
  },
  {
    title: "Publishing Your First Article",
    content: "Step-by-step guide to publishing your first article. Understand the difference between drafts and published articles, and how to manage content lifecycle.",
    createdBy: "James Wilson",
    role: "Trainer",
    tags: ["publishing", "content-management", "tutorial"],
    status: "published"
  },
  {
    title: "Working with Tags and Categories",
    content: "Organize your content effectively using tags and categories. Learn how to create meaningful taxonomies and improve discoverability of your articles.",
    createdBy: "Lisa Anderson",
    role: "Trainer",
    tags: ["tags", "categories", "organization", "content-structure"],
    status: "published"
  },
  {
    title: "Collaboration Features Guide",
    content: "This article is still being written and will cover team collaboration features.",
    createdBy: "Robert Brown",
    role: "Manager",
    tags: ["collaboration", "team", "features"],
    status: "draft"
  },
  {
    title: "API Integration Guide",
    content: "Technical guide for developers integrating with the Knowledge Base API. Includes authentication, endpoints, and code examples.",
    createdBy: "David Martinez",
    role: "Developer",
    tags: ["api", "integration", "developers", "technical"],
    status: "published"
  },
  {
    title: "Analytics and Reporting",
    content: "Understanding your content performance with analytics. Track views, engagement, and user behavior to optimize your content strategy.",
    createdBy: "Jennifer Lee",
    role: "Manager",
    tags: ["analytics", "reporting", "metrics", "performance"],
    status: "draft"
  },
  {
    title: "Mobile App Guide",
    content: "Access the Knowledge Base on the go with our mobile app. Learn features, navigation, and tips for using the mobile platform effectively.",
    createdBy: "Thomas King",
    role: "Trainer",
    tags: ["mobile", "app", "on-the-go", "guides"],
    status: "published"
  }
];

const seedDatabase = async () => {
  try {
    // Connect to MongoDB
    const mongoURI = process.env.MONGODB_URI || "mongodb://localhost:27017/knowledge-base";
    await mongoose.connect(mongoURI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log("✅ MongoDB Connected");

    // Clear existing articles
    await Article.deleteMany({});
    console.log("🗑️  Cleared existing articles");

    // Insert sample articles
    const insertedArticles = await Article.insertMany(sampleArticles);
    console.log(`✅ Inserted ${insertedArticles.length} sample articles`);

    // Log sample data
    console.log("\n📊 Sample Articles Created:");
    insertedArticles.forEach((article, index) => {
      console.log(`  ${index + 1}. ${article.title} [${article.status.toUpperCase()}]`);
    });

    // Get statistics
    const stats = {
      total: await Article.countDocuments(),
      published: await Article.countDocuments({ status: "published" }),
      draft: await Article.countDocuments({ status: "draft" }),
      archived: await Article.countDocuments({ status: "archived" })
    };

    console.log("\n📈 Database Statistics:");
    console.log(`  Total: ${stats.total}`);
    console.log(`  Published: ${stats.published}`);
    console.log(`  Draft: ${stats.draft}`);
    console.log(`  Archived: ${stats.archived}`);

    console.log("\n✨ Database seeded successfully!");
    process.exit(0);
  } catch (error) {
    console.error("❌ Error seeding database:", error.message);
    process.exit(1);
  }
};

// Run seeder
seedDatabase();
