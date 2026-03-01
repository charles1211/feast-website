export interface FeastLocation {
  id: string;
  name: string;
  city: string;
  country: string;
  schedule: string;
  time: string;
  venue: string;
  builder: string;
  lat: number;
  lng: number;
  image?: string;
  website?: string;
}

export interface Talk {
  id: string;
  title: string;
  speaker: string;
  series?: string;
  category: "series" | "big-talks" | "devotionals" | "youth";
  duration: string;
  thumbnail: string;
  date: string;
  views?: string;
  description?: string;
  videoUrl?: string;
}

export interface Testimony {
  id: string;
  name: string;
  location: string;
  content: string;
  image?: string;
  type: "quote" | "photo" | "video";
  date: string;
}

export interface NewsItem {
  id: string;
  title: string;
  excerpt: string;
  category: string;
  author: string;
  date: string;
  image: string;
  slug: string;
}

export interface PrayerRequest {
  name?: string;
  prayer: string;
  anonymous: boolean;
  category?: string;
}

export interface DonationOption {
  label: string;
  amount: number;
  description?: string;
}
