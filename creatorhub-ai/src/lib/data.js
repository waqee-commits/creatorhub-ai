// ─────────────────────────────────────────────────────────────────────────────
// CreatorHub AI — data layer (simulates Postgres tables + trend crawler results)
// ─────────────────────────────────────────────────────────────────────────────

export const NICHES = [
  { id: "history", label: "History", emoji: "🏛️", color: "amber", volume: "4.2B" },
  { id: "ai", label: "AI", emoji: "🤖", color: "violet", volume: "9.8B" },
  { id: "technology", label: "Technology", emoji: "⚡", color: "sky", volume: "7.1B" },
  { id: "motivation", label: "Motivation", emoji: "🔥", color: "orange", volume: "6.4B" },
  { id: "gaming", label: "Gaming", emoji: "🎮", color: "fuchsia", volume: "12.5B" },
  { id: "business", label: "Business", emoji: "💼", color: "indigo", volume: "5.3B" },
  { id: "finance", label: "Finance", emoji: "💰", color: "emerald", volume: "5.9B" },
  { id: "health", label: "Health", emoji: "🩺", color: "rose", volume: "6.8B" },
  { id: "education", label: "Education", emoji: "📚", color: "cyan", volume: "8.2B" },
  { id: "news", label: "News", emoji: "📰", color: "red", volume: "9.1B" },
  { id: "entertainment", label: "Entertainment", emoji: "🎬", color: "pink", volume: "11.7B" },
];

export const PLATFORMS = [
  { id: "youtube", label: "YouTube", emoji: "▶️", tint: "red" },
  { id: "tiktok", label: "TikTok", emoji: "🎵", tint: "cyan" },
  { id: "instagram", label: "Instagram", emoji: "📸", tint: "pink" },
  { id: "facebook", label: "Facebook Reels", emoji: "👥", tint: "blue" },
  { id: "shorts", label: "YouTube Shorts", emoji: "⚡", tint: "amber" },
];

export const COUNTRIES = [
  { id: "US", label: "United States", flag: "🇺🇸", tz: "EST", creators: "5.2M" },
  { id: "IN", label: "India", flag: "🇮🇳", tz: "IST", creators: "8.1M" },
  { id: "GB", label: "United Kingdom", flag: "🇬🇧", tz: "GMT", creators: "1.9M" },
  { id: "DE", label: "Germany", flag: "🇩🇪", tz: "CET", creators: "1.4M" },
  { id: "BR", label: "Brazil", flag: "🇧🇷", tz: "BRT", creators: "3.6M" },
  { id: "ID", label: "Indonesia", flag: "🇮🇩", tz: "WIB", creators: "2.8M" },
  { id: "JP", label: "Japan", flag: "🇯🇵", tz: "JST", creators: "1.6M" },
  { id: "NG", label: "Nigeria", flag: "🇳🇬", tz: "WAT", creators: "1.1M" },
  { id: "AE", label: "UAE", flag: "🇦🇪", tz: "GST", creators: "0.6M" },
  { id: "AU", label: "Australia", flag: "🇦🇺", tz: "AEST", creators: "0.9M" },
  { id: "CA", label: "Canada", flag: "🇨🇦", tz: "EST", creators: "1.2M" },
  { id: "PH", label: "Philippines", flag: "🇵🇭", tz: "PHT", creators: "1.7M" },
];

export const TREND_SOURCES = {
  youtube: [
    { title: "AI Agents Explained in 60 Seconds", category: "AI", growth: "+412%", volume: "18.4M", platform: "YouTube", velocity: 96, tag: "Breakout" },
    { title: "Roman Empire Facts Nobody Teaches You", category: "History", growth: "+287%", volume: "9.7M", platform: "YouTube", velocity: 88, tag: "Rising" },
    { title: "I Built a Business With $0 in 30 Days", category: "Business", growth: "+241%", volume: "7.2M", platform: "YouTube", velocity: 84, tag: "Rising" },
    { title: "Dark Side of the Deep Sea", category: "Education", growth: "+198%", volume: "6.1M", platform: "YouTube", velocity: 79, tag: "Rising" },
    { title: "GTA 6 Leaks You Missed", category: "Gaming", growth: "+176%", volume: "12.9M", platform: "YouTube", velocity: 91, tag: "Breakout" },
    { title: "5 Money Rules That Made Me Rich", category: "Finance", growth: "+154%", volume: "5.4M", platform: "YouTube", velocity: 72, tag: "Steady" },
    { title: "Why Your Brain Loves Doomscrolling", category: "Health", growth: "+149%", volume: "4.8M", platform: "YouTube", velocity: 70, tag: "Rising" },
    { title: "The Startup That Fooled Silicon Valley", category: "Business", growth: "+132%", volume: "3.9M", platform: "YouTube", velocity: 66, tag: "Steady" },
  ],
  tiktok: [
    { title: "POV: Your 2026 Glow-Up Routine", category: "Entertainment", growth: "+522%", volume: "42.1M", platform: "TikTok", velocity: 98, tag: "Breakout" },
    { title: "AI Photo Trick Everyone's Using", category: "AI", growth: "+468%", volume: "31.7M", platform: "TikTok", velocity: 95, tag: "Breakout" },
    { title: "3-Ingredient Protein Ice Cream", category: "Health", growth: "+331%", volume: "19.2M", platform: "TikTok", velocity: 87, tag: "Rising" },
    { title: "Silent Walking Challenge", category: "Motivation", growth: "+276%", volume: "14.6M", platform: "TikTok", velocity: 81, tag: "Rising" },
    { title: "Things That Just Make Sense Now", category: "Entertainment", growth: "+233%", volume: "22.3M", platform: "TikTok", velocity: 83, tag: "Rising" },
    { title: "How I Save $500 a Month Without Trying", category: "Finance", growth: "+187%", volume: "8.9M", platform: "TikTok", velocity: 71, tag: "Steady" },
  ],
  instagram: [
    { title: "Carousel: 7 AI Tools That Feel Illegal", category: "AI", growth: "+389%", volume: "11.2M", platform: "Instagram", velocity: 92, tag: "Breakout" },
    { title: "Aesthetic Desk Setup Reveal", category: "Technology", growth: "+264%", volume: "8.4M", platform: "Instagram", velocity: 82, tag: "Rising" },
    { title: "Morning Routine for Deep Focus", category: "Motivation", growth: "+212%", volume: "6.7M", platform: "Instagram", velocity: 76, tag: "Rising" },
    { title: "Recipe Reel: 15-Minute Pasta", category: "Entertainment", growth: "+178%", volume: "9.1M", platform: "Instagram", velocity: 73, tag: "Steady" },
    { title: "Money Tips Carousel Template", category: "Finance", growth: "+143%", volume: "4.2M", platform: "Instagram", velocity: 65, tag: "Steady" },
    { title: "Before/After Editing Breakdown", category: "Education", growth: "+129%", volume: "3.8M", platform: "Instagram", velocity: 61, tag: "Steady" },
  ],
};

export const TRENDING_HASHTAGS = [
  { tag: "#AIAgents", posts: "4.8M", growth: "+312%", platform: "TikTok", heat: 97 },
  { tag: "#GlowUp2026", posts: "12.1M", growth: "+244%", platform: "Instagram", heat: 93 },
  { tag: "#LearnOnTikTok", posts: "28.4M", growth: "+186%", platform: "TikTok", heat: 90 },
  { tag: "#SideHustle", posts: "9.6M", growth: "+154%", platform: "YouTube", heat: 86 },
  { tag: "#BookTok", posts: "34.2M", growth: "+121%", platform: "TikTok", heat: 84 },
  { tag: "#ProductivityHacks", posts: "6.3M", growth: "+118%", platform: "Instagram", heat: 81 },
  { tag: "#FitTok", posts: "22.7M", growth: "+104%", platform: "TikTok", heat: 78 },
  { tag: "#TechTok", posts: "15.9M", growth: "+97%", platform: "TikTok", heat: 75 },
  { tag: "#FinTok", posts: "11.4M", growth: "+88%", platform: "TikTok", heat: 72 },
  { tag: "#HistoryTok", posts: "4.1M", growth: "+81%", platform: "TikTok", heat: 69 },
  { tag: "#CreatorEconomy", posts: "3.2M", growth: "+74%", platform: "Instagram", heat: 66 },
  { tag: "#Shorts", posts: "92.8M", growth: "+61%", platform: "YouTube", heat: 63 },
];

export const TRENDING_SOUNDS = [
  { name: "Sped Up Sunset Drive", uses: "2.1M videos", duration: "0:18", growth: "+287%", platform: "TikTok", mood: "Chill" },
  { name: "Main Character Energy", uses: "1.6M videos", duration: "0:12", growth: "+241%", platform: "TikTok", mood: "Hype" },
  { name: "Oh No Anyway (Remix)", uses: "980K videos", duration: "0:09", growth: "+198%", platform: "Reels", mood: "Funny" },
  { name: "Cinematic Rise Pt.2", uses: "760K videos", duration: "0:22", growth: "+176%", platform: "Reels", mood: "Cinematic" },
  { name: "Lo-fi Study Loop", uses: "620K videos", duration: "0:30", growth: "+143%", platform: "Shorts", mood: "Focus" },
  { name: "Epic Trailer Hit", uses: "540K videos", duration: "0:07", growth: "+128%", platform: "TikTok", mood: "Epic" },
];

export const TRENDING_KEYWORDS = [
  { keyword: "ai agents for beginners", volume: "74,000", difficulty: 34, trend: "up" },
  { keyword: "chatgpt prompts that feel illegal", volume: "61,000", difficulty: 41, trend: "up" },
  { keyword: "how to go viral on tiktok 2026", volume: "55,000", difficulty: 58, trend: "up" },
  { keyword: "passive income ideas 2026", volume: "49,000", difficulty: 62, trend: "up" },
  { keyword: "youtube shorts algorithm", volume: "42,000", difficulty: 55, trend: "steady" },
  { keyword: "best editing apps for reels", volume: "38,000", difficulty: 29, trend: "up" },
  { keyword: "morning routine for success", volume: "33,000", difficulty: 47, trend: "steady" },
  { keyword: "roman empire explained", volume: "29,000", difficulty: 22, trend: "up" },
  { keyword: "budgeting for beginners", volume: "27,000", difficulty: 38, trend: "steady" },
  { keyword: "workout plan at home", volume: "25,000", difficulty: 66, trend: "down" },
];

export const COUNTRY_TOPICS = {
  US: ["AI Agents", "Side Hustles", "GTA 6", "Glow-Up", "Election Memes"],
  IN: ["Cricket Reels", "Govt Exams", "AI Tools", "Street Food", "Motivation"],
  GB: ["Premier League", "Cost of Living", "Gardening", "Strictly", "Football Tactics"],
  DE: ["AI Productivity", "Kurzgesagt-style Science", "Autos", "Sustainability", "Finance"],
  BR: ["Funk Trends", "Fitness", "Recipes", "Football", "Favela Stories"],
  ID: ["Study Tips", "K-Pop", "Culinary", "Tech Reviews", "Ramadan Content"],
  JP: ["Anime Edits", "Stationery", "Food Art", "Gaming", "City Pop"],
  NG: ["Afrobeats", "Comedy Skits", "Real Estate", "Tech Hacks", "Fashion"],
  AE: ["Luxury Lifestyle", "Real Estate", "Gold Trading", "Travel", "Cars"],
  AU: ["Outdoor Adventure", "Coffee Culture", "Footy", "Real Estate", "Comedy"],
  CA: ["Hockey", "Nature", "Personal Finance", "AI Tools", "Comedy"],
  PH: ["K-Pop Dance", "Vlogging", "Recipes", "Exam Review", "Basketball"],
};

export const COMMUNITY = {
  discussions: [
    { id: 1, author: "Maya Rodriguez", handle: "@mayamakes", avatar: "🧑‍🎤", title: "The 3-second hook rule doubled my retention", body: "I rewrote every intro using the AI Hook Generator's curiosity templates. Average view duration went from 31% → 58% in three weeks.", replies: 128, likes: 842, tag: "Growth", time: "2h ago" },
    { id: 2, author: "TechWithJamal", handle: "@techjamal", avatar: "👨‍💻", title: "How I rank #1 for competitive keywords (full breakdown)", body: "Keyword Finder + the optimization score checklist. I screen-recorded my whole process — posting the workflow here first.", replies: 96, likes: 671, tag: "SEO", time: "5h ago" },
    { id: 3, author: "Ana Beatriz", handle: "@anabfit", avatar: "💪", title: "From 0 → 100K on Reels in 5 months", body: "Consistency + trend alerts. The daily trending report is basically my content calendar now. AMA about fitness content!", replies: 214, likes: 1320, tag: "Success Story", time: "8h ago" },
    { id: 4, author: "HistoryNerd", handle: "@historynerd", avatar: "🤓", title: "Prompt sharing: my 'ancient mystery' script framework", body: "Prompt: 'Write a 60s script about [historical event] framed as a mystery, hook = a question, payoff = a twist fact.' Works every time.", replies: 73, likes: 456, tag: "Prompts", time: "1d ago" },
  ],
  stories: [
    { name: "Ana Beatriz", niche: "Fitness", before: "1.2K", after: "104K", platform: "Instagram", quote: "The daily trend radar found my breakout format before anyone else in my niche.", avatar: "💪", months: 5 },
    { name: "Jamal Osei", niche: "Tech Reviews", before: "8.4K", after: "212K", platform: "YouTube", quote: "SEO Toolkit + competitor gaps = 6 videos that all hit 6 figures in views.", avatar: "👨‍💻", months: 7 },
    { name: "Sofia Chen", niche: "History", before: "430", after: "61K", platform: "TikTok", quote: "Script Generator's retention boosters pushed my completion rate past 70%.", avatar: "🧑‍🚀", months: 4 },
    { name: "Leo Martins", niche: "Finance", before: "2.1K", after: "88K", platform: "YouTube", quote: "Content Pack Generator cut my production time from 2 days to 3 hours.", avatar: "🦁", months: 6 },
  ],
  prompts: [
    { title: "The Contrarian Take Prompt", author: "@techjamal", uses: "3.4K", body: "Give me 5 contrarian but defensible takes about [topic] that would make experts comment angrily. Format as a 30s script with a bold first line." },
    { title: "The Open Loop Story", author: "@mayamakes", uses: "2.8K", body: "Write a 60s story about [topic]. Start with the outcome, delay the reveal with 2 open loops, and end with a one-line takeaway + CTA." },
    { title: "The Listicle Machine", author: "@historynerd", uses: "2.1K", body: "Create a countdown list of 7 surprising facts about [topic]. Rank by shock value. Each item = 1 sentence + 1 visual cue for editing." },
    { title: "The Comment Bait CTA", author: "@anabfit", uses: "1.9K", body: "End my [topic] script with a CTA that invites a specific opinion-based comment. Avoid 'like and subscribe'. Make it a debate question." },
  ],
  tips: [
    { title: "Post when your audience is awake, not when you are", body: "Use the Posting Time tool with your top-3 viewer countries — creators who schedule to audience timezone see +23% first-hour engagement.", tag: "Timing" },
    { title: "Remix your winner within 72 hours", body: "When a video outperforms your average by 2x+, publish a follow-up while the algorithm still favors your account topic cluster.", tag: "Strategy" },
    { title: "Rewrite your first line 5 times", body: "The hook is 80% of the battle. Generate 10 hooks, pick the one that makes YOU want to keep watching, then sharpen it.", tag: "Hooks" },
    { title: "One idea → five formats", body: "Turn every winning idea into a Short, a Reel, a carousel, a thread and a community post. Distribution beats creation.", tag: "Repurposing" },
  ],
};

export const ADMIN_USERS = [
  { id: "u_10241", name: "Maya Rodriguez", email: "maya@mayamakes.co", plan: "pro", joined: "2026-02-11", status: "active", gens: 1284, revenue: "$58.00" },
  { id: "u_10242", name: "Jamal Osei", email: "jamal@techwithjamal.com", plan: "enterprise", joined: "2026-01-28", status: "active", gens: 8921, revenue: "$299.00" },
  { id: "u_10243", name: "Sofia Chen", email: "sofia.chen@gmail.com", plan: "pro", joined: "2026-03-02", status: "active", gens: 763, revenue: "$58.00" },
  { id: "u_10244", name: "Leo Martins", email: "leo@martinsinvest.com", plan: "pro", joined: "2026-03-15", status: "past_due", gens: 412, revenue: "$29.00" },
  { id: "u_10245", name: "Priya Sharma", email: "priya.studies@outlook.com", plan: "free", joined: "2026-11-02", status: "active", gens: 84, revenue: "$0.00" },
  { id: "u_10246", name: "Tom Becker", email: "tom@beckergames.de", plan: "free", joined: "2026-12-01", status: "trialing", gens: 37, revenue: "$0.00" },
  { id: "u_10247", name: "Aisha Bello", email: "aisha@bellomedia.ng", plan: "enterprise", joined: "2026-05-19", status: "active", gens: 6214, revenue: "$299.00" },
  { id: "u_10248", name: "Kenji Nakamura", email: "kenji@nakamurajp.jp", plan: "pro", joined: "2026-09-07", status: "active", gens: 1891, revenue: "$58.00" },
];

export const MODERATION_QUEUE = [
  { id: "m_501", type: "post", author: "@growthking", reason: "Spam / self-promotion", excerpt: "Guaranteed 1M followers in 7 days, DM me for the secret...", confidence: 94 },
  { id: "m_502", type: "comment", author: "@user4821", reason: "Harassment", excerpt: "This creator is a fraud and everyone here is stupid...", confidence: 88 },
  { id: "m_503", type: "prompt", author: "@promptbot", reason: "Unsafe content", excerpt: "Generate misleading health claims about...", confidence: 81 },
  { id: "m_504", type: "post", author: "@dealsdaily", reason: "Misleading claims", excerpt: "This crypto tip made me $40K overnight, no risk...", confidence: 76 },
];

export const REVENUE_SERIES = [42, 48, 45, 53, 61, 58, 67, 72, 69, 78, 86, 94, 91, 103]; // $K MRR by month-ish
export const SIGNUP_SERIES = [320, 410, 380, 520, 610, 590, 720, 810, 780, 940, 1120, 1280, 1210, 1460];
export const GROWTH_SERIES = [12, 19, 15, 24, 31, 28, 36, 42, 39, 47, 55, 63, 58, 71];

export const SAMPLE_PROJECTS = [
  { id: "p1", type: "Content Pack", title: "AI Agents for Beginners — Full Pack", platform: "YouTube", date: "Dec 14", status: "Ready", score: 92 },
  { id: "p2", type: "Script", title: "5 Roman Empire Facts Nobody Teaches", platform: "Shorts", date: "Dec 13", status: "Draft", score: 87 },
  { id: "p3", type: "SEO", title: "Side Hustle Ideas 2026 — SEO Set", platform: "TikTok", date: "Dec 12", status: "Published", score: 95 },
  { id: "p4", type: "Hooks", title: "Curiosity Hooks — Finance Niche", platform: "Instagram", date: "Dec 11", status: "Ready", score: 84 },
];

export const PLATFORM_META = {
  youtube: { name: "YouTube", desc: "Long-form & Shorts SEO", icon: "youtube" },
  tiktok: { name: "TikTok", desc: "Viral short-form growth", icon: "music" },
  instagram: { name: "Instagram", desc: "Reels & carousel growth", icon: "instagram" },
  facebook: { name: "Facebook", desc: "Reels & page reach", icon: "facebook" },
};
