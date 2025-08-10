export interface TurfData {
  id: number;
  name: string;
  images: string[];
  rating: number;
  reviewCount: number;
  location: string;
  description: string;
  pricing: {
    morning: string;
    afternoon: string;
    evening: string;
    hourlyRate: number;
  };
  turfType: string;
  maxPlayers: number;
  facilities: Array<{
    name: string;
    available: boolean;
  }>;
  socialLinks: {
    facebook: string;
    instagram: string;
    twitter: string;
  };
}

export const turfDatabase: TurfData[] = [
  {
    id: 1,
    name: "Sporting Planet",
    images: [
      "/placeholder.svg?height=250&width=400",
      "/placeholder.svg?height=250&width=400",
      "/placeholder.svg?height=250&width=400",
    ],
    rating: 4.6,
    reviewCount: 89,
    location:
      "Sporting planet sports complex Blobbing Birds School Shivaji colony railway over bridge Belgaum",
    description:
      "Sporting planet sports complex Blobbing Birds School Shivaji colony railway over bridge Belgaum",
    pricing: {
      morning: "₹600/hour (6 AM - 12 PM)",
      afternoon: "₹800/hour (12 PM - 6 PM)",
      evening: "₹1200/hour (6 PM - 11 PM)",
      hourlyRate: 1000,
    },
    turfType: "7s Football",
    maxPlayers: 10,
    facilities: [
      { name: "Free Parking", available: true },
      { name: "Changing Room", available: true },
      { name: "Free WiFi", available: true },
      { name: "Security", available: true },
    ],
    socialLinks: {
      facebook: "https://facebook.com/arenaxsports",
      instagram: "https://instagram.com/arenaxsports",
      twitter: "https://twitter.com/arenaxsports",
    },
  },
  {
    id: 2,
    name: "SkyPlay Arena",
    images: [
      "/placeholder.svg?height=250&width=400",
      "/placeholder.svg?height=250&width=400",
      "/placeholder.svg?height=250&width=400",
    ],
    rating: 4.8,
    reviewCount: 124,
    location: "Sector 62, Noida, Uttar Pradesh",
    description:
      "Premium turf with indoor & outdoor courts. Popular on weekends with state-of-the-art facilities and professional maintenance.",
    pricing: {
      morning: "₹1000/hour (6 AM - 12 PM)",
      afternoon: "₹800/hour (12 PM - 6 PM)",
      evening: "₹1200/hour (6 PM - 11 PM)",
      hourlyRate: 1500,
    },
    turfType: "5s Football",
    maxPlayers: 8,
    facilities: [
      { name: "Free Parking", available: true },
      { name: "Changing Room", available: true },
      { name: "Free WiFi", available: true },
      { name: "Security", available: true },
      { name: "Cafeteria", available: true },
      { name: "First Aid", available: true },
    ],
    socialLinks: {
      facebook: "https://facebook.com/arenaxsports",
      instagram: "https://instagram.com/arenaxsports",
      twitter: "https://twitter.com/arenaxsports",
    },
  },
  {
    id: 3,
    name: "Green Field Sports",
    images: [
      "/placeholder.svg?height=250&width=400",
      "/placeholder.svg?height=250&width=400",
      "/placeholder.svg?height=250&width=400",
    ],
    rating: 4.7,
    reviewCount: 156,
    location: "Sector 44, Noida, Uttar Pradesh",
    description:
      "Spacious outdoor turf with natural grass feel. Perfect for tournaments and corporate events with ample parking space.",
    pricing: {
      morning: "₹600/hour (6 AM - 12 PM)",
      afternoon: "₹800/hour (12 PM - 6 PM)",
      evening: "₹1000/hour (6 PM - 11 PM)",
      hourlyRate: 800,
    },
    turfType: "11s Football",
    maxPlayers: 12,
    facilities: [
      { name: "Free Parking", available: true },
      { name: "Changing Room", available: true },
      { name: "Security", available: true },
      { name: "Floodlights", available: true },
    ],
    socialLinks: {
      facebook: "https://facebook.com/arenaxsports",
      instagram: "https://instagram.com/arenaxsports",
      twitter: "https://twitter.com/arenaxsports",
    },
  },
  {
    id: 4,
    name: "Champions Turf",
    images: [
      "/placeholder.svg?height=250&width=400",
      "/placeholder.svg?height=250&width=400",
      "/placeholder.svg?height=250&width=400",
    ],
    rating: 4.5,
    reviewCount: 92,
    location: "Sector 76, Noida, Uttar Pradesh",
    description:
      "Professional grade turf with excellent drainage and lighting. Ideal for competitive matches and training sessions.",
    pricing: {
      morning: "₹600/hour (6 AM - 12 PM)",
      afternoon: "₹800/hour (12 PM - 6 PM)",
      evening: "₹1000/hour (6 PM - 11 PM)",
      hourlyRate: 700,
    },
    turfType: "7s Football",
    maxPlayers: 10,
    facilities: [
      { name: "Free Parking", available: true },
      { name: "Changing Room", available: true },
      { name: "Free WiFi", available: true },
      { name: "Security", available: true },
    ],
    socialLinks: {
      facebook: "https://facebook.com/arenaxsports",
      instagram: "https://instagram.com/arenaxsports",
      twitter: "https://twitter.com/arenaxsports",
    },
  },
  {
    id: 1,
    name: "ArenaX Sports Hub",
    images: [
      "/placeholder.svg?height=250&width=400",
      "/placeholder.svg?height=250&width=400",
      "/placeholder.svg?height=250&width=400",
    ],
    rating: 4.6,
    reviewCount: 89,
    location: "Sector 18, Noida, Uttar Pradesh",
    description:
      "Compact and well-maintained turf. Perfect for short-sided games with excellent drainage system and professional lighting.",
    pricing: {
      morning: "₹600/hour (6 AM - 12 PM)",
      afternoon: "₹800/hour (12 PM - 6 PM)",
      evening: "₹1200/hour (6 PM - 11 PM)",
      hourlyRate: 950,
    },
    turfType: "7s Football",
    maxPlayers: 10,
    facilities: [
      { name: "Free Parking", available: true },
      { name: "Changing Room", available: true },
      { name: "Free WiFi", available: true },
      { name: "Security", available: true },
    ],
    socialLinks: {
      facebook: "https://facebook.com/arenaxsports",
      instagram: "https://instagram.com/arenaxsports",
      twitter: "https://twitter.com/arenaxsports",
    },
  },
  {
    id: 1,
    name: "ArenaX Sports Hub",
    images: [
      "/placeholder.svg?height=250&width=400",
      "/placeholder.svg?height=250&width=400",
      "/placeholder.svg?height=250&width=400",
    ],
    rating: 4.6,
    reviewCount: 89,
    location: "Sector 18, Noida, Uttar Pradesh",
    description:
      "Compact and well-maintained turf. Perfect for short-sided games with excellent drainage system and professional lighting.",
    pricing: {
      morning: "₹600/hour (6 AM - 12 PM)",
      afternoon: "₹800/hour (12 PM - 6 PM)",
      evening: "₹1200/hour (6 PM - 11 PM)",
      hourlyRate: 950,
    },
    turfType: "7s Football",
    maxPlayers: 10,
    facilities: [
      { name: "Free Parking", available: true },
      { name: "Changing Room", available: true },
      { name: "Free WiFi", available: true },
      { name: "Security", available: true },
    ],
    socialLinks: {
      facebook: "https://facebook.com/arenaxsports",
      instagram: "https://instagram.com/arenaxsports",
      twitter: "https://twitter.com/arenaxsports",
    },
  },
];

export const getTurfById = (id: number): TurfData | undefined => {
  return turfDatabase.find((turf) => turf.id === id);
};
