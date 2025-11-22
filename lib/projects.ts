export interface Project {
  id: string;
  title: string;
  description: string;
  category: string;
  image: string;
  year: string;
  tags: string[];
}

export const projects: Project[] = [
  {
    id: "mobile-banking-app",
    title: "Mobile Banking App",
    description: "Redesigning the mobile banking experience for a leading financial institution",
    category: "Mobile Design",
    image: "https://images.unsplash.com/photo-1563986768609-322da13575f3?w=800&h=600&fit=crop",
    year: "2024",
    tags: ["Mobile", "FinTech", "UX Research"],
  },
  {
    id: "ecommerce-platform",
    title: "E-Commerce Platform",
    description: "Creating a seamless shopping experience for a modern retail brand",
    category: "Web Design",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop",
    year: "2024",
    tags: ["Web", "E-Commerce", "UI Design"],
  },
  {
    id: "fitness-tracking",
    title: "Fitness Tracking App",
    description: "Empowering users to achieve their health goals through intuitive design",
    category: "Mobile Design",
    image: "https://images.unsplash.com/photo-1476480862126-209bfaa8edc8?w=800&h=600&fit=crop",
    year: "2023",
    tags: ["Mobile", "Health", "Data Visualization"],
  },
  {
    id: "design-system",
    title: "Enterprise Design System",
    description: "Building a scalable design system for a Fortune 500 company",
    category: "Design Systems",
    image: "https://images.unsplash.com/photo-1558655146-9f40138edfeb?w=800&h=600&fit=crop",
    year: "2023",
    tags: ["Design Systems", "Component Library", "Documentation"],
  },
  {
    id: "travel-booking",
    title: "Travel Booking Platform",
    description: "Simplifying the travel planning experience with smart recommendations",
    category: "Web Design",
    image: "https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=800&h=600&fit=crop",
    year: "2023",
    tags: ["Web", "Travel", "Personalization"],
  },
  {
    id: "productivity-tool",
    title: "Team Productivity Tool",
    description: "Enhancing collaboration and workflow management for remote teams",
    category: "SaaS Design",
    image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&h=600&fit=crop",
    year: "2022",
    tags: ["SaaS", "Collaboration", "Dashboard"],
  },
];
