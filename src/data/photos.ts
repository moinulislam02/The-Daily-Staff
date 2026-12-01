export interface PhotoEntry {
  id: string;
  title: string;
  caption: string;
  location: string;
  photographer: string;
  date: string;
  image: string;
  featured?: boolean;
}

export const IN_FOCUS_PHOTOS: PhotoEntry[] = [
  {
    id: "focus-1",
    title: "Tidal Channels of the Sundarbans",
    caption: "Wooden trawlers navigate the mist-wrapped mangrove creeks at dawn as honey collectors prepare for the winter season.",
    location: "Satkhira, Khulna",
    photographer: "Tahmidul Islam",
    date: "Dec 1, 2026",
    image: "/images/news/focus-1.jpg",
  },
  {
    id: "focus-2",
    title: "Early Winter Fog Over Old Dhaka",
    caption: "Rickshaw pullers weave through dense December morning haze along the historic commercial lanes near Chawkbazar.",
    location: "Old Dhaka",
    photographer: "Farhana Karim",
    date: "Nov 30, 2026",
    image: "/images/news/focus-2.jpg",
  },
  {
    id: "focus-3",
    title: "Dawn Haul Along the Padma Basin",
    caption: "Riverine communities cast fine-mesh nets before sunrise as seasonal currents reshape the southern sandbars.",
    location: "Munshiganj",
    photographer: "Rashedul Alam",
    date: "Nov 29, 2026",
    image: "/images/news/focus-3.jpg",
    featured: true,
  },
  {
    id: "focus-4",
    title: "Golden Aman Harvest in the North",
    caption: "Farmers bundle freshly cut paddy stalks across terraced fields after a remarkably steady post-monsoon harvest.",
    location: "Bogura, Rajshahi",
    photographer: "Nusrat Jahan",
    date: "Nov 28, 2026",
    image: "/images/news/focus-4.jpg",
  },
  {
    id: "focus-5",
    title: "Dusk Reflections on Hatirjheel",
    caption: "Evening commuters cross the illuminated crescent bridges as the city's skyline mirrors over the central lakefront.",
    location: "Dhaka",
    photographer: "Ziaur Rahman",
    date: "Nov 27, 2026",
    image: "/images/news/focus-5.jpg",
  },
  {
    id: "focus-6",
    title: "After the Sudden Squall",
    caption: "Pedestrians pause beneath shop awnings along New Market as a late seasonal downpour cools the afternoon.",
    location: "Dhaka",
    photographer: "Mehedi Hasan",
    date: "Nov 26, 2026",
    image: "/images/news/focus-6.jpg",
  },
  {
    id: "focus-7",
    title: "Resting Hulls on the Bay Coast",
    caption: "Traditional wooden sampans line the tidal shoreline at low tide ahead of the winter deep-sea fishing window.",
    location: "Cox's Bazar, Chattogram",
    photographer: "Sadia Afrin",
    date: "Nov 25, 2026",
    image: "/images/news/focus-7.jpg",
  },
  {
    id: "focus-8",
    title: "Morning Ferries at Sadarghat",
    caption: "Double-decker passenger launches dock shoulder to shoulder at the capital's busiest southern river gateway.",
    location: "Sadarghat, Dhaka",
    photographer: "Tahmidul Islam",
    date: "Nov 24, 2026",
    image: "/images/news/focus-8.jpg",
  },
  {
    id: "focus-9",
    title: "Keeping the Clay Wheel Turning",
    caption: "Third-generation potters shape earthenware pitchers in Dhamrai ahead of the winter rural craft fairs.",
    location: "Dhamrai, Dhaka",
    photographer: "Farhana Karim",
    date: "Nov 23, 2026",
    image: "/images/news/focus-9.jpg",
  },
];
