export interface Article {
  id: string;
  headline: string;
  summary: string;
  category: string;
  timestamp: string;
  source: string;
  imageUrl?: string;
  isLead?: boolean;
  videoId?: string; // YouTube Video ID for embedded clips
}

export interface Video {
  id: string;
  title: string;
  youtubeId: string;
  category: string;
}

export const CATEGORIES = [
  "AI",
  "Startups",
  "Big Tech",
  "Gadgets",
  "Policy & Regulation",
  "India-specific Tech"
];
