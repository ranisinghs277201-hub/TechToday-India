import { Article, Video } from "./types";

export const LEAD_STORY: Article = {
  id: "lead-1",
  headline: "OpenAI Launches Next-Gen 'Orion' Model in India: What It Means for Local Enterprises",
  summary: "The highly anticipated AI model promises 10x performance gains for Indic languages. Major Indian IT firms are already piloting the technology for enterprise solutions.",
  category: "AI",
  timestamp: "Updated 1 hour ago",
  source: "TechToday Exclusive",
  imageUrl: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=1200&q=80",
  isLead: true,
  videoId: "tF11jT1x48Y" // Sam Altman / OpenAI related video ID
};

export const TRENDING_STORIES: Article[] = [
  {
    id: "trend-1",
    headline: "Govt Issues New Advisory on Deepfakes: Platforms Must Comply in 24 Hours",
    summary: "Strict compliance measures mandated to curb misinformation ahead of the festive season.",
    category: "Policy & Regulation",
    timestamp: "Updated 3 hours ago",
    source: "PTI",
  },
  {
    id: "trend-2",
    headline: "Bhavish Aggarwal's Krutrim Unveils New Cloud Infrastructure for AI Developers",
    summary: "The AI startup aims to provide a localized, cost-effective alternative to AWS and Azure.",
    category: "India-specific Tech",
    timestamp: "Updated 4 hours ago",
    source: "TechToday",
  },
  {
    id: "trend-3",
    headline: "Apple to Manufacture iPhone 16 Pro Models in India for the First Time",
    summary: "A massive boost to 'Make in India' as Apple shifts premium production.",
    category: "Gadgets",
    timestamp: "Updated 5 hours ago",
    source: "Reuters",
  },
  {
    id: "trend-4",
    headline: "Google DeepMind's New Medical AI Aces Local Board Exams",
    summary: "The model was tested across multiple Indian medical institution data sets.",
    category: "AI",
    timestamp: "Updated 7 hours ago",
    source: "TechToday AI Desk",
  },
  {
    id: "trend-5",
    headline: "Zomato's Blinkit Now Delivers Laptops in 10 Minutes: A Game Changer?",
    summary: "Quick commerce reaches electronics as delivery wars intensify.",
    category: "Startups",
    timestamp: "Updated 8 hours ago",
    source: "TechToday",
  }
];

export const SECONDARY_STORIES: Article[] = [
  {
    id: "sec-1",
    headline: "Nvidia CEO Jensen Huang Visits Bengaluru, Teases Supercomputer Partnership",
    summary: "The chipmaker is looking to deepen ties with Indian data center giants.",
    category: "Big Tech",
    timestamp: "Updated 2 hours ago",
    source: "TechToday",
    imageUrl: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "sec-2",
    headline: "Is The AI Bubble Bursting? What Top VC Firms in Mumbai Are Saying",
    summary: "Investors are demanding clear monetization paths from AI startups as funding cools.",
    category: "Startups",
    timestamp: "Updated 6 hours ago",
    source: "TechToday Finance",
    imageUrl: "https://images.unsplash.com/photo-1590283603385-17ffb3a7f29f?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "sec-3",
    headline: "Samsung Galaxy S24 Ultra vs iPhone 15 Pro Max: The Ultimate AI Camera Shootout",
    summary: "We tested both flagships in Delhi's challenging night light conditions.",
    category: "Gadgets",
    timestamp: "Updated 9 hours ago",
    source: "TechToday Reviews",
    imageUrl: "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "sec-4",
    headline: "RBI's New Framework for AI in Banking: Security First",
    summary: "The central bank outlines strict data privacy norms for generative AI adoption.",
    category: "Policy & Regulation",
    timestamp: "Updated 10 hours ago",
    source: "PTI",
    imageUrl: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "sec-5",
    headline: "Meta Rolls Out 'Meta AI' in Hindi on WhatsApp",
    summary: "The conversational assistant is now fluent in India's most spoken language.",
    category: "AI",
    timestamp: "Updated 12 hours ago",
    source: "TechToday",
    imageUrl: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "sec-6",
    headline: "ISRO's Next Frontier: Using AI for Space Debris Tracking",
    summary: "The space agency unveils a machine learning algorithm to predict orbital collisions.",
    category: "India-specific Tech",
    timestamp: "Updated 14 hours ago",
    source: "ISRO Press",
    imageUrl: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=600&q=80"
  }
];

export const TOP_VIDEOS: Video[] = [
  {
    id: "vid-1",
    title: "Understanding OpenAI's New 'Orion' Architecture",
    youtubeId: "v=jMwZARIGhE4", // Dummy/Real format handling later
    category: "AI"
  },
  {
    id: "vid-2",
    title: "Nvidia CEO in Bengaluru: Full Speech",
    youtubeId: "V5Jc4aJ06Lg",
    category: "Big Tech"
  },
  {
    id: "vid-3",
    title: "Samsung S24 Ultra AI Features Tested",
    youtubeId: "v8q8c2H9Zc0",
    category: "Gadgets"
  },
  {
    id: "vid-4",
    title: "Bhavish Aggarwal on Krutrim Cloud Vision",
    youtubeId: "7R5BfXq_j1E",
    category: "Startups"
  }
];
