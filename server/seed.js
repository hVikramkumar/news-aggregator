const axios = require('axios');
const Article = require('./models/Article');
const SearchCache = require('./models/SearchCache');
require('dotenv').config();
const connectDB = require('./config/db');

// Seed database with sample data
const seedDatabase = async () => {
  try {
    await connectDB();
    console.log('Connected to MongoDB');

    // Clear existing data
    await Article.deleteMany({});
    await SearchCache.deleteMany({});
    console.log('Cleared existing cache');

    // Sample article data
    const sampleArticles = [
      {
        source: { id: null, name: 'TechCrunch' },
        author: 'Sarah Chen',
        title: 'AI Revolution: New Breakthroughs in Machine Learning',
        description: 'Latest developments in artificial intelligence technology.',
        url: 'https://example.com/ai-breakthrough',
        urlToImage: 'https://images.unsplash.com/photo-1677442d019cecf482f31a82ebc37b2e3e0cb39f?w=500',
        publishedAt: new Date('2024-02-14'),
        content: 'Full content about AI breakthroughs...',
        keyword: 'AI',
        category: 'technology'
      },
      {
        source: { id: null, name: 'Business Today' },
        author: 'John Smith',
        title: 'Tech Giants Report Record Earnings',
        description: 'Major technology companies announce record quarterly earnings.',
        url: 'https://example.com/tech-earnings',
        urlToImage: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=500',
        publishedAt: new Date('2024-02-13'),
        content: 'Tech companies report earnings...',
        keyword: 'technology',
        category: 'business'
      },
      {
        source: { id: null, name: 'Science News' },
        author: 'Dr. Emily Watson',
        title: 'Medical Researchers Discover New Treatment',
        description: 'Breakthrough in medical science offers new hope.',
        url: 'https://example.com/medical-breakthrough',
        urlToImage: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=500',
        publishedAt: new Date('2024-02-12'),
        content: 'Medical researchers announce breakthrough...',
        keyword: 'medicine',
        category: 'health'
      },
      {
        source: { id: null, name: 'Sports Weekly' },
        author: 'Mike Johnson',
        title: 'Championship Team Secures Victory',
        description: 'Local sports team wins championship game.',
        url: 'https://example.com/sports-championship',
        urlToImage: 'https://images.unsplash.com/photo-1511379938547-c1f69b13d835?w=500',
        publishedAt: new Date('2024-02-11'),
        content: 'Sports team wins championship...',
        keyword: 'sports',
        category: 'sports'
      },
      {
        source: { id: null, name: 'Entertainment Now' },
        author: 'Lisa Brown',
        title: 'Blockbuster Movie Breaks Box Office Records',
        description: 'New film achieves unprecedented success.',
        url: 'https://example.com/movie-success',
        urlToImage: 'https://images.unsplash.com/photo-1598899134739-24c46f58b8c0?w=500',
        publishedAt: new Date('2024-02-10'),
        content: 'Movie breaks box office records...',
        keyword: 'movies',
        category: 'entertainment'
      }
    ];

    // Insert sample articles
    const insertedArticles = await Article.insertMany(sampleArticles);
    console.log(`✓ Inserted ${insertedArticles.length} sample articles`);

    // Create cache entry for technology searches
    const techCache = {
      keyword: 'technology',
      category: null,
      results: insertedArticles.slice(0, 2),
      totalResults: 2
    };

    await SearchCache.create(techCache);
    console.log('✓ Created sample cache entry for "technology" keyword');

    console.log('\n✅ Database seeded successfully!');
    console.log('Sample data is cached and will expire in 1 hour');

    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    process.exit(1);
  }
};

seedDatabase();
