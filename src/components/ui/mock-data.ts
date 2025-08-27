// Mock data for demonstration
export const mockIssues = [
  {
    id: "1",
    title: "Large pothole on MG Road",
    description: "Deep pothole causing traffic jams and vehicle damage near the bus stop",
    location: "MG Road, Brigade Road Junction, Bangalore",
    imageUrl: "https://images.unsplash.com/photo-1605116220515-2d83be1c1c09?w=400",
    upvotes: 47,
    status: "open" as const,
    reportedBy: "Priya S.",
    reportedAt: "2 hours ago",
    category: "Roads"
  },
  {
    id: "2", 
    title: "Broken streetlight",
    description: "Non-functional streetlight making the area unsafe during nighttime",
    location: "Koramangala 4th Block, Bangalore",
    imageUrl: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400",
    upvotes: 23,
    status: "in-progress" as const,
    reportedBy: "Raj K.",
    reportedAt: "1 day ago", 
    category: "Lighting"
  },
  {
    id: "3",
    title: "Overflowing garbage bin",
    description: "Garbage bin overflowing for past 3 days, attracting stray animals",
    location: "Jayanagar 3rd Block, Bangalore",
    imageUrl: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400",
    upvotes: 31,
    status: "resolved" as const,
    reportedBy: "Anita M.",
    reportedAt: "3 days ago",
    category: "Sanitation"
  },
  {
    id: "4",
    title: "Broken water pipe",
    description: "Leaking water pipe causing water wastage and road flooding",
    location: "HSR Layout Sector 1, Bangalore", 
    imageUrl: "https://images.unsplash.com/photo-1584464491033-06628f3a6b7b?w=400",
    upvotes: 18,
    status: "open" as const,
    reportedBy: "Amit T.",
    reportedAt: "4 hours ago",
    category: "Water"
  }
];

export const mockStats = {
  totalIssues: 156,
  openIssues: 89,
  inProgressIssues: 23,
  resolvedIssues: 44,
  resolutionRate: 72
};