const appData = {
  settings: {
    heroHeading: "Woh Confidence Jo School Ne Nahi Diya — Hum Denge",
    tagline: "India ke school students ke liye real mentors, real guidance, real transformation.",
    stats: "500+ Mentors  •  10,000+ Students  •  50+ Cities  •  4.9★ Rating",
  },
  mentors: [
    {
      id: 1,
      name: "Aryan Kapoor",
      avatarInitials: "AK",
      role: "Product Manager @ Razorpay",
      rating: "4.9",
      city: "Delhi",
      bio: "IIT Delhi graduate helping students with career clarity and public speaking.",
      tags: ["Public Speaking", "Career", "Leadership"],
    },
    {
      id: 2,
      name: "Priya Sharma",
      avatarInitials: "PS",
      role: "Entrepreneur • Forbes 30U30",
      rating: "4.8",
      city: "Mumbai",
      bio: "BITS Pilani grad, founder of 2 startups, passionate about student growth.",
      tags: ["Entrepreneurship", "Confidence", "Startups"],
    },
    {
      id: 3,
      name: "Rahul Verma",
      avatarInitials: "RV",
      role: "IAS Officer • UPSC AIR 47",
      rating: "5.0",
      city: "Lucknow",
      bio: "Helping students crack competitive exams with the right strategy and mindset.",
      tags: ["UPSC", "Communication", "Study Strategy"],
    },
  ],
  courses: [
    {
      id: 1,
      title: "Public Speaking Masterclass",
      emoji: "🎤",
      description: "Overcome stage fear and speak with confidence in any situation.",
      duration: "4 Weeks",
      price: 0,
    },
    {
      id: 2,
      title: "Career Planning 101",
      emoji: "🎯",
      description: "Map your strengths to the right career path before it's too late.",
      duration: "2 Weeks",
      price: 199,
    },
    {
      id: 3,
      title: "Leadership & Personality",
      emoji: "🏆",
      description: "Build the leadership skills that schools never taught you.",
      duration: "3 Weeks",
      price: 299,
    },
  ],
  articles: [
    {
      id: 1,
      title: "How to Pick the Right Career After 12th",
      excerpt: "A practical guide to making the most important decision of your life.",
      readTime: "5 min read",
      featured: true,
    },
    {
      id: 2,
      title: "Public Speaking Tips for Shy Students",
      excerpt: "Simple daily habits that will transform how you communicate.",
      readTime: "3 min read",
      featured: false,
    },
    {
      id: 3,
      title: "How I Got Into IIT Without Coaching",
      excerpt: "One student's honest journey from doubt to IIT Delhi.",
      readTime: "7 min read",
      featured: false,
    },
  ],
};

export function getData() {
  return appData;
}