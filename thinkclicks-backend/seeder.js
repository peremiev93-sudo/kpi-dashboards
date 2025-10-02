const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('./models/User');
const Content = require('./models/Content');
require('dotenv').config();

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log('MongoDB Connected');
  } catch (error) {
    console.error('Database connection error:', error);
    process.exit(1);
  }
};

const seedData = async () => {
  try {
    // Clear existing data
    await User.deleteMany();
    await Content.deleteMany();

    // Create admin user
    const adminUser = await User.create({
      name: 'Admin User',
      email: process.env.ADMIN_EMAIL || 'admin@thinkclicks.biz',
      password: process.env.ADMIN_PASSWORD || 'admin123',
      role: 'admin',
      status: 'active'
    });

    console.log('Admin user created:', adminUser.email);

    // Create sample content
    const sampleContent = [
      {
        title: 'Welcome to ThinkClicks',
        content: `
          <h2>Your Digital Success Partner</h2>
          <p>At ThinkClicks, we specialize in helping businesses thrive in the digital world. Our comprehensive suite of services includes digital marketing, web development, SEO optimization, and social media management.</p>
          
          <h3>What We Offer</h3>
          <ul>
            <li>Digital Marketing Strategies</li>
            <li>Custom Web Development</li>
            <li>Search Engine Optimization</li>
            <li>Social Media Management</li>
            <li>Content Creation</li>
            <li>Analytics and Reporting</li>
          </ul>
          
          <p>Our team of experts is dedicated to delivering results that matter to your business. We combine creativity, technology, and data-driven insights to create solutions that drive growth and engagement.</p>
        `,
        excerpt: 'Discover how ThinkClicks can help your business succeed in the digital landscape with our comprehensive suite of services.',
        type: 'page',
        status: 'published',
        author: adminUser._id,
        metaTitle: 'Welcome to ThinkClicks - Digital Marketing & Web Development',
        metaDescription: 'Professional digital marketing and web development services to help your business grow online. Get started today!'
      },
      {
        title: 'Digital Marketing Trends for 2024',
        content: `
          <h2>The Future of Digital Marketing</h2>
          <p>As we move into 2024, the digital marketing landscape continues to evolve at a rapid pace. Here are the key trends that will shape the industry:</p>
          
          <h3>1. AI-Powered Personalization</h3>
          <p>Artificial intelligence is revolutionizing how businesses personalize their marketing efforts. From chatbots to predictive analytics, AI is helping companies deliver more relevant experiences to their customers.</p>
          
          <h3>2. Voice Search Optimization</h3>
          <p>With the growing popularity of voice assistants, optimizing for voice search is becoming increasingly important. Businesses need to adapt their SEO strategies to capture voice-based queries.</p>
          
          <h3>3. Video Content Dominance</h3>
          <p>Video content continues to dominate social media platforms and websites. Short-form videos, live streaming, and interactive video content are driving higher engagement rates.</p>
          
          <h3>4. Privacy-First Marketing</h3>
          <p>With increasing privacy regulations and consumer awareness, marketers must adopt privacy-first approaches while still delivering personalized experiences.</p>
          
          <p>Stay ahead of the curve by partnering with ThinkClicks for your digital marketing needs.</p>
        `,
        excerpt: 'Explore the top digital marketing trends that will dominate 2024 and learn how to stay ahead of the competition.',
        type: 'blog',
        status: 'published',
        author: adminUser._id,
        tags: ['digital marketing', 'trends', '2024', 'AI', 'video marketing'],
        metaTitle: 'Digital Marketing Trends for 2024 - ThinkClicks Blog',
        metaDescription: 'Discover the top digital marketing trends for 2024 including AI personalization, voice search, and privacy-first marketing strategies.'
      },
      {
        title: 'Web Development Services',
        content: `
          <h2>Custom Web Development Solutions</h2>
          <p>Our web development team creates stunning, functional websites that drive results for your business. We specialize in modern technologies and best practices to ensure your website performs optimally.</p>
          
          <h3>Our Development Process</h3>
          <ol>
            <li><strong>Discovery & Planning:</strong> We understand your business goals and target audience</li>
            <li><strong>Design & Prototyping:</strong> Create wireframes and visual designs</li>
            <li><strong>Development:</strong> Build your website using modern technologies</li>
            <li><strong>Testing & Launch:</strong> Thorough testing before going live</li>
            <li><strong>Maintenance & Support:</strong> Ongoing support and updates</li>
          </ol>
          
          <h3>Technologies We Use</h3>
          <ul>
            <li>React & Next.js</li>
            <li>Node.js & Express</li>
            <li>MongoDB & PostgreSQL</li>
            <li>AWS & Cloud Services</li>
            <li>WordPress & Custom CMS</li>
          </ul>
          
          <p>Ready to transform your online presence? Contact us today for a free consultation.</p>
        `,
        excerpt: 'Professional web development services using modern technologies to create websites that drive business results.',
        type: 'service',
        status: 'published',
        author: adminUser._id,
        tags: ['web development', 'react', 'nodejs', 'custom websites'],
        metaTitle: 'Professional Web Development Services - ThinkClicks',
        metaDescription: 'Custom web development services using React, Node.js, and modern technologies. Get a professional website that drives results.'
      }
    ];

    const createdContent = await Content.insertMany(sampleContent);
    console.log(`Created ${createdContent.length} content items`);

    console.log('Database seeded successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Seeding error:', error);
    process.exit(1);
  }
};

const runSeeder = async () => {
  await connectDB();
  await seedData();
};

runSeeder();