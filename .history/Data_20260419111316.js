// ========== DATA LAYER ==========
export const defaultData = {
  mentors: [
    { id: "m1", name: "Aryan Sharma", role: "Public Speaking", city: "Delhi", rating: 4.9, bio: "National debate champion, TEDx speaker. Helped 5000+ students overcome stage fear.", tags: ["Public Speaking", "Confidence"], avatarInitials: "AS", availability: true },
    { id: "m2", name: "Priya Mehta", role: "Career Coach", city: "Mumbai", rating: 4.8, bio: "Ex-Google, IIT alum. Specializes in career guidance for young minds.", tags: ["Career", "Resume"], avatarInitials: "PM", availability: true },
    { id: "m3", name: "Rohit Kumar", role: "Finance", city: "Bangalore", rating: 5.0, bio: "Stock market wizard & investor. Teaching financial literacy to teens.", tags: ["Finance", "Trading"], avatarInitials: "RK", availability: true },
    { id: "m4", name: "Kavya Nair", role: "Leadership", city: "Chennai", rating: 4.7, bio: "Fortune 500 leadership trainer. Empowering future leaders.", tags: ["Leadership", "Teamwork"], avatarInitials: "KN", availability: false },
    { id: "m5", name: "Amit Verma", role: "Entrepreneurship", city: "Hyderabad", rating: 4.9, bio: "Startup founder & investor. Mentored 100+ young entrepreneurs.", tags: ["Startup", "Business"], avatarInitials: "AV", availability: true },
    { id: "m6", name: "Sneha Gupta", role: "Communication", city: "Kolkata", rating: 4.6, bio: "Soft skills specialist. Transforming shy students into confident speakers.", tags: ["Communication", "Personality"], avatarInitials: "SG", availability: true },
    { id: "m7", name: "Raj Patel", role: "Tech", city: "Ahmedabad", rating: 4.8, bio: "Full-stack developer & mentor. Making coding fun for school students.", tags: ["Coding", "Tech"], avatarInitials: "RP", availability: true },
    { id: "m8", name: "Meera Iyer", role: "Creative Arts", city: "Pune", rating: 4.7, bio: "Artist & design thinker. Unlocking creativity in every child.", tags: ["Creativity", "Art"], avatarInitials: "MI", availability: true },
    { id: "m9", name: "Suresh Reddy", role: "Data Science", city: "Bangalore", rating: 4.9, bio: "AI/ML expert. Introducing data science to young minds.", tags: ["Data", "AI"], avatarInitials: "SR", availability: true },
    { id: "m10", name: "Ankit Sharma", role: "Interview Prep", city: "Delhi", rating: 4.8, bio: "HR & placement trainer. Master interview skills from school days.", tags: ["Interview", "HR"], avatarInitials: "ASh", availability: true },
    { id: "m11", name: "Divya Singh", role: "Content Writing", city: "Jaipur", rating: 4.6, bio: "Author & blogger. Helping students find their voice through writing.", tags: ["Writing", "Content"], avatarInitials: "DS", availability: true },
    { id: "m12", name: "Vikram Das", role: "Stock Market", city: "Mumbai", rating: 4.9, bio: "SEBI certified analyst. Demystifying stock market for teenagers.", tags: ["Stock", "Finance"], avatarInitials: "VD", availability: true }
  ],
  courses: [
    { id: "c1", title: "Public Speaking Mastery", price: 199, mentorName: "Aryan Sharma", modules: 8, weeks: 4, free: false, emoji: "🎙️", category: "Communication" },
    { id: "c2", title: "Personal Finance for Teens", price: 0, mentorName: "Rohit Kumar", modules: 6, weeks: 3, free: true, emoji: "💰", category: "Finance" },
    { id: "c3", title: "Leadership 101", price: 299, mentorName: "Priya Mehta", modules: 10, weeks: 5, free: false, emoji: "👑", category: "Leadership" },
    { id: "c4", title: "Interview & Resume", price: 149, mentorName: "Ankit Sharma", modules: 5, weeks: 2, free: false, emoji: "📄", category: "Career" },
    { id: "c5", title: "Entrepreneurship", price: 249, mentorName: "Amit Verma", modules: 12, weeks: 6, free: false, emoji: "🚀", category: "Business" },
    { id: "c6", title: "Creative Writing", price: 0, mentorName: "Divya Singh", modules: 7, weeks: 4, free: true, emoji: "✍️", category: "Writing" },
    { id: "c7", title: "Stock Market Investing", price: 199, mentorName: "Vikram Das", modules: 9, weeks: 5, free: false, emoji: "📈", category: "Finance" },
    { id: "c8", title: "Effective Communication", price: 149, mentorName: "Sneha Gupta", modules: 6, weeks: 3, free: false, emoji: "🗣️", category: "Communication" },
    { id: "c9", title: "Career Planning", price: 0, mentorName: "Kavya Nair", modules: 5, weeks: 2, free: true, emoji: "🧭", category: "Career" }
  ],
  articles: [
    { id: "a1", title: "Why Soft Skills Matter More Than Degrees", excerpt: "Discover the hidden power of communication that top companies look for.", featured: true, readTime: "5 min" },
    { id: "a2", title: "How to Start Investing with ₹500", excerpt: "Begin your wealth journey early and build financial freedom.", featured: false, readTime: "4 min" },
    { id: "a3", title: "Top 10 Careers in AI & Data Science", excerpt: "Future-proof your career with these high-demand roles.", featured: false, readTime: "7 min" },
    { id: "a4", title: "Public Speaking Secrets from Pros", excerpt: "Overcome stage fear and speak with confidence anywhere.", featured: false, readTime: "6 min" },
    { id: "a5", title: "Building a Startup while in College", excerpt: "Real stories of young entrepreneurs who made it big.", featured: false, readTime: "8 min" },
    { id: "a6", title: "Leadership Lessons from Indian CEOs", excerpt: "Learn leadership principles from India's top business leaders.", featured: false, readTime: "5 min" }
  ],
  hackathons: [
    { id: "h1", name: "Code for Change", status: "OPEN NOW", prize: "₹50,000", date: "15-17 Nov", badge: "open" },
    { id: "h2", name: "Young Innovators", status: "COMING SOON", prize: "₹30,000", date: "Dec 10", badge: "soon" },
    { id: "h3", name: "Smart India Hackathon", status: "PAST", prize: "₹1,00,000", date: "Aug 2024", badge: "past" }
  ],
  settings: {
    heroHeading: "Seekho Woh Jo School Nahi Sikhata",
    stats: "500+ Mentors | 10k Students | 50+ Cities | 4.9★",
    tagline: "India's #1 skill platform for school students"
  }
};

export function getData() {
  const stored = localStorage.getItem("skillup_india");
  if (!stored) {
    localStorage.setItem("skillup_india", JSON.stringify(defaultData));
    return JSON.parse(JSON.stringify(defaultData));
  }
  return JSON.parse(stored);
}

export function setData(data) {
  localStorage.setItem("skillup_india", JSON.stringify(data));
}