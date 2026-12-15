// ─────────────────────────────────────────────────────────────────────────────
// CreatorHub AI — generation engine (simulates OpenAI/Gemini pipeline calls)
// Deterministic + seeded so identical inputs yield stable, realistic outputs.
// ─────────────────────────────────────────────────────────────────────────────

/* ---------- seeded RNG ---------- */
export function hashStr(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}
export function rng(seed) {
  let a = typeof seed === "string" ? hashStr(seed) : seed >>> 0;
  return function () {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const pick = (r, arr) => arr[Math.floor(r() * arr.length)];
export const pickN = (r, arr, n) => {
  const copy = [...arr];
  const out = [];
  while (out.length < n && copy.length) out.push(copy.splice(Math.floor(r() * copy.length), 1)[0]);
  return out;
};
const int = (r, min, max) => Math.floor(r() * (max - min + 1)) + min;
export const uid = () => Math.random().toString(36).slice(2, 10);

/* ---------- topic banks per niche ---------- */
const TOPICS = {
  history: ["the Roman soldier's daily routine", "the library of Alexandria's real downfall", "the spy who fooled Hitler", "medieval life nobody shows in movies", "the empire that vanished overnight", "the longest war in history", "the queen who ruled from a prison cell", "ancient inventions ahead of their time"],
  ai: ["AI agents that work while you sleep", "the AI tools replacing entire teams", "how AI actually learns", "the prompt that unlocks GPT-level output", "AI vs. human creators", "the dark side of deepfakes", "building your first AI workflow", "the AI feature nobody is using"],
  technology: ["the phone feature you never knew existed", "the gadget that changes everything in 2026", "why your wifi is slow (and the fix)", "the app stack of top creators", "the tech startup that beat Apple at its own game", "the programming language taking over", "smart home setups that feel like magic", "the chip war explained simply"],
  motivation: ["the 5AM myth (and what actually works)", "discipline beats motivation", "how to rebuild yourself from zero", "the 30-day mental reset", "why most people quit at 80%", "the habit that quietly changes everything", "how I fixed my focus in one week", "the mindset shift that changes careers"],
  gaming: ["the game that broke the internet", "secrets hidden in plain sight in open worlds", "the speedrun that shocked developers", "why this indie game beats AAA titles", "the gaming habit that improves reflexes", "leaks that turned out to be real", "the hardest boss ever designed", "how games trick your brain into grinding"],
  business: ["the $0 startup playbook", "the business model printing money in 2026", "why 90% of side hustles fail", "the pricing trick that doubled revenue", "how one person runs a 7-figure company", "the boring business making millions", "negotiation tactics that always work", "the marketing channel nobody uses"],
  finance: ["the money rule rich people never break", "how to invest your first $1,000", "the invisible tax eating your savings", "passive income that actually works", "the budgeting method that sticks", "how compound interest really behaves", "the credit score myth", "money habits of self-made millionaires"],
  health: ["the sleep hack doctors use", "the 10-minute workout that works", "the food myth that won't die", "how to fix your posture forever", "the stress trick used by surgeons", "what caffeine actually does to you", "the habit that adds years to your life", "hydration myths debunked"],
  education: ["the study method with 2x retention", "how to learn anything in 20 hours", "the math concept that explains everything", "why school never taught you this", "the memory technique of champions", "how top students actually study", "the skill schools should teach", "learning hacks backed by science"],
  news: ["the story everyone missed this week", "the decision that just changed an industry", "what the new regulation means for you", "the announcement nobody expected", "the trend behind today's headlines", "the quiet shift happening right now", "why this week matters more than you think", "the development experts are worried about"],
  entertainment: ["the plot twist nobody saw coming", "the celebrity moment that broke the internet", "behind the scenes secrets of blockbusters", "the show that changed television", "the audition story that's unreal", "the franchise that saved itself", "why this scene is secretly perfect", "the ending explained"],
};

const ANGLES = [
  "Frame it as a forbidden secret being revealed",
  "Use a 'what they don't tell you' exposé angle",
  "Contrarian take: challenge what everyone believes",
  "Before/after transformation structure",
  "Countdown with escalating stakes",
  "First-person experiment: 'I tried it for 30 days'",
  "Mystery box: delay the payoff with open loops",
  "Myth-busting: destroy a common belief in 60 seconds",
  "Rank power list with a controversial #1",
  "POV storytelling that makes the viewer the hero",
  "Explain it like a heist movie trailer",
  "Split-screen: what people think vs. what's real",
];

const HOOK_TPL = {
  curiosity: [
    "Nobody talks about this {topic} detail — and it changes everything.",
    "You've been told the wrong story about {topic} your entire life.",
    "There's a hidden layer to {topic} that creators are quietly cashing in on.",
    "I found something about {topic} that I probably shouldn't share.",
    "Why does {topic} work like this? The answer is unsettling.",
    "Watch this before you say another word about {topic}.",
  ],
  story: [
    "Three months ago, {topic} was just an idea on my notes app. Here's what happened next.",
    "My friend laughed when I started with {topic}. Last week he asked me for advice.",
    "It's 2 AM, and I just discovered something about {topic} that changed my whole strategy.",
    "I almost deleted this video about {topic}. Then I checked the analytics.",
    "This all started with one failed attempt at {topic} — and a very stubborn mistake.",
  ],
  shock: [
    "This {topic} fact is so ridiculous I had to fact-check it three times.",
    "Statistically, you're probably failing at {topic} right now. Here's the proof.",
    "Stop. Everything you know about {topic} is at least 5 years out of date.",
    "The truth about {topic} is way crazier than the conspiracy theories.",
    "Only 1% of people know this about {topic} — and it shows.",
  ],
  educational: [
    "Here's the {topic} framework they don't teach in school — in 60 seconds.",
    "If you understand one thing about {topic}, make it this.",
    "The fastest way to understand {topic} is to see where everyone gets it wrong.",
    "Let me explain {topic} the way I wish someone had explained it to me.",
    "This one mental model makes {topic} click instantly.",
  ],
  viral: [
    "Everyone is about to copy this {topic} trick. Get there first.",
    "This {topic} trend is about to blow up — here's your early advantage.",
    "Creators who figured out {topic} early are getting 10x the reach right now.",
    "If you scroll past this, you'll regret it when {topic} hits the mainstream.",
    "The {topic} meta just changed overnight. Here's the new playbook.",
  ],
};

const CTA_TPL = [
  "Comment '{word}' and I'll send you the full breakdown.",
  "Follow for part 2 — the part everyone gets wrong.",
  "Save this before the algorithm buries it.",
  "Which of these shocked you most? Tell me below 👇",
  "Subscribe — I post the version of {topic} nobody else covers.",
  "Try this today and comment your result. I read every reply.",
  "Share this with someone who needs to hear it.",
  "Download the free checklist in my bio — link is pinned.",
];

const KEYWORD_MODS = ["explained", "for beginners", "2026", "tutorial", "secrets", "mistakes", "tips", "strategy", "checklist", "review", "breakdown", "hacks", "guide"];

/* ================= IDEAS ================= */
export function genIdeas(niche, platform = "youtube", count = 6) {
  const r = rng(`ideas:${niche}:${platform}:${count}:${new Date().toDateString()}`);
  const topics = TOPICS[niche] || TOPICS.technology;
  return pickN(r, topics, Math.min(count, topics.length)).map((topic, i) => {
    const hookType = pick(r, ["curiosity", "story", "shock", "educational", "viral"]);
    return {
      id: uid(),
      topic: topic.charAt(0).toUpperCase() + topic.slice(1),
      angle: pick(r, ANGLES),
      hook: (pick(r, HOOK_TPL[hookType])).replace("{topic}", topic),
      cta: (pick(r, CTA_TPL)).replace("{topic}", topic),
      hookType,
      virality: int(r, 72, 98),
      effort: pick(r, ["Low", "Medium", "Medium", "High"]),
      bestFor: platform,
      format: pick(r, ["Short / Reel", "60s explainer", "Listicle", "Story video", "Commentary", "Tutorial"]),
    };
  });
}

/* ================= SCRIPTS ================= */
const DURATIONS = {
  "30s": { label: "30-second Short", words: [70, 90], structure: [["Hook", 0, 3], ["Payoff", 3, 22], ["Twist / Loop", 22, 27], ["CTA", 27, 30]] },
  "60s": { label: "60-second Reel", words: [130, 165], structure: [["Hook", 0, 3], ["Context", 3, 15], ["Core Value", 15, 42], ["Proof", 42, 52], ["CTA", 52, 60]] },
  "3min": { label: "3-minute Video", words: [400, 480], structure: [["Hook", 0, 8], ["Setup", 8, 35], ["Point 1", 35, 80], ["Point 2", 80, 125], ["Point 3", 125, 160], ["Recap", 160, 172], ["CTA", 172, 180]] },
  "5min": { label: "5-minute Video", words: [700, 850], structure: [["Hook", 0, 10], ["Cold Open Story", 10, 50], ["Context", 50, 95], ["Deep Dive 1", 95, 175], ["Deep Dive 2", 175, 245], ["Twist", 245, 280], ["Conclusion", 280, 290], ["CTA", 290, 300]] },
  "10min": { label: "10-minute YouTube Video", words: [1400, 1700], structure: [["Hook", 0, 12], ["Intro + Stakes", 12, 60], ["Chapter 1", 60, 180], ["Chapter 2", 180, 320], ["Mid-roll Retention Spike", 320, 345], ["Chapter 3", 345, 480], ["Chapter 4 — The Twist", 480, 560], ["Resolution", 560, 585], ["CTA + Next Video Pitch", 585, 600]] },
};
export const SCRIPT_DURATIONS = Object.entries(DURATIONS).map(([id, v]) => ({ id, label: v.label }));

const SECTION_BODY = {
  Hook: ["Open with a bold claim that creates an information gap the viewer must close.", "Deliver the payoff tease in the first line, then raise the stakes immediately."],
  Setup: ["Establish why this matters to the viewer right now — tie it to a pain point or desire.", "Paint the 'before' picture in one or two sentences so the transformation lands."],
  Context: ["Give the minimum background needed — one surprising fact beats three boring ones."],
  "Core Value": ["Deliver the main payoff in the clearest possible language. One idea per sentence.", "Use concrete numbers and examples — specificity is what gets shared."],
  Proof: ["Back the claim with a stat, example, or mini case study. Social proof kills skepticism."],
  "Payoff": ["Give the answer fast — retention dies the moment the viewer feels tricked."],
  "Twist / Loop": ["Add a mini-twist or open loop that makes the replay (and the follow) irresistible."],
  "Point 1": ["First supporting point — strongest argument first, delivered as a mini-story."],
  "Point 2": ["Second point — build on the first and escalate the stakes."],
  "Point 3": ["Third point — land the emotional peak before the recap."],
  Recap: ["Compress the three points into one memorable sentence. This becomes your comment-bait quote."],
  "Cold Open Story": ["Drop the viewer mid-action: a moment of tension with an unresolved outcome."],
  "Deep Dive 1": ["Go one level deeper than any competitor — the 'expert layer' is your moat."],
  "Deep Dive 2": ["Introduce the counterpoint or hidden mechanism. This is where authority is built."],
  Twist: ["Reveal the thing that reframes everything before it. Pattern interrupt re-captures attention."],
  Conclusion: ["Resolve the open loop from the hook. The viewer should feel complete — not sold to."],
  "Mid-roll Retention Spike": ["Pattern interrupt: change visuals, add a challenge question, or cut to a result preview."],
  "Chapter 1": ["First core chapter — hook again in the first 5 seconds of the chapter."],
  "Chapter 2": ["Second core chapter — raise difficulty or stakes."],
  "Chapter 3": ["Third core chapter — add the 'advanced' insight most creators skip."],
  "Chapter 4 — The Twist": ["Deliver the reframing moment that makes the video quotable."],
  "Intro + Stakes": ["Tell them exactly what they'll get and what it costs them to not know it."],
  CTA: ["Ask for one action only — the comment-bait question outperforms generic CTAs 3-to-1."],
  "CTA + Next Video Pitch": ["Bridge into your next video: 'if you liked this, the video on [X] takes it further.'"],
};

const RETENTION_BOOSTERS = [
  "Pattern interrupt every 20–30 seconds (zoom, cutaway, sound cue)",
  "Open loop at 0:15 — promise a payoff at the end",
  "On-screen text overlays for key numbers (watch-time lift: +12%)",
  "Speak to 'you', not 'people' — second person lifts retention ~9%",
  "Cut all breaths and dead air (jump cuts every 2–4s)",
  "Chapter markers with curiosity gaps, not generic labels",
  "Tease the best clip as the cold open (flash-forward technique)",
  "Add a mid-video challenge question: 'bet you can't guess what happens'",
];

export function genScript({ topic, duration = "60s", tone = "energetic", platform = "youtube" }) {
  const key = `script:${topic}:${duration}:${tone}:${platform}`;
  const r = rng(key);
  const spec = DURATIONS[duration] || DURATIONS["60s"];
  const hook = (pick(r, HOOK_TPL[pick(r, ["curiosity", "shock", "story"])]).replace("{topic}", topic));
  const sections = spec.structure.map(([name, s, e]) => ({
    name,
    range: `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")} – ${Math.floor(e / 60)}:${String(e % 60).padStart(2, "0")}`,
    body: (pick(r, SECTION_BODY[name] || SECTION_BODY.Context)),
    beat: pick(r, ["Visual: fast B-roll + kinetic text", "Visual: talking head + screen recording", "Visual: on-screen diagram", "Visual: before/after split", "Visual: text-on-screen + stock footage"]),
  }));
  return {
    id: uid(),
    title: `${topic.charAt(0).toUpperCase() + topic.slice(1)} — ${spec.label.split(" ")[0]} Script`,
    duration: spec.label,
    tone,
    platform,
    hook,
    sections,
    cta: (pick(r, CTA_TPL)).replace("{topic}", topic),
    retention: pickN(r, RETENTION_BOOSTERS, 4),
    words: int(r, spec.words[0], spec.words[1]),
    readTime: `${Math.round(spec.words[1] / 150)} min`,
  };
}

/* ================= SEO ================= */
export function genSeo({ topic, platform = "youtube", count = 5 }) {
  const r = rng(`seo:${topic}:${platform}`);
  const t = topic.charAt(0).toUpperCase() + topic.slice(1);
  const titleTpl = [
    `${t}: What Nobody Tells You (2026)`,
    `I Tried ${t} for 30 Days — Here's What Happened`,
    `The Truth About ${t} (Shocking Data)`,
    `${t} in 60 Seconds — The Only Guide You Need`,
    `Why Everyone Is Wrong About ${t}`,
    `5 ${t} Secrets the Pros Never Share`,
    `${t} — Before You Watch Anything Else`,
    `How ${t} Actually Works (Explained Simply)`,
  ];
  const hashtags = pickN(r, [`#${topic.replace(/\s+/g, "")}`, "#viral", "#fyp", "#learnontiktok", "#creator", "#contentcreator", "#growth", "#trending", "#aiftools", "#tips", "#2026", "#mindset", "#tutorial", "#howto", "#explained"], 10);
  const tags = pickN(r, [topic, ...topic.split(" "), ...KEYWORD_MODS.map((m) => `${topic} ${m}`), "viral", "trending", "creator economy", "how to", "guide 2026"], 12);
  const keywords = genKeywords(topic, 6, r);
  const thumbText = pickN(r, ["YOU'RE DOING IT WRONG", "THE TRUTH", "I WAS SHOCKED", "DO THIS FIRST", "IT ACTUALLY WORKS", "STOP SCROLLING", "2026 UPDATE", "NOBODY KNOWS THIS", "WATCH BEFORE…", "THE REAL REASON"], 5);
  return {
    id: uid(),
    titles: pickN(r, titleTpl, Math.min(count, titleTpl.length)),
    description: `${t} — the complete 2026 breakdown. In this video we cover what most creators get wrong about ${topic}, the exact framework top accounts use, and the one mistake that kills your growth. Chapters and resources below.\n\n00:00 Intro\n01:12 The big misconception\n03:45 The framework\n06:20 Common mistakes\n08:10 Your next step\n\nFollow for daily deep dives. #${topic.replace(/\s+/g, "")}`,
    hashtags,
    tags,
    keywords,
    thumbText,
    platform,
    score: int(r, 74, 96),
  };
}

export function genKeywords(topic, count = 8, seed) {
  const r = seed || rng(`kw:${topic}:${count}`);
  return pickN(r, KEYWORD_MODS, count).map((mod) => {
    const kw = `${topic} ${mod}`.toLowerCase();
    return {
      keyword: kw,
      volume: `${int(r, 8, 950) * 100}`.replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      difficulty: int(r, 12, 88),
      competition: pick(r, ["Low", "Medium", "Medium", "High"]),
      trend: pick(r, ["up", "up", "steady", "down"]),
      cpc: `$${(r() * 6 + 0.4).toFixed(2)}`,
    };
  });
}

export function genTags(topic, count = 15) {
  const r = rng(`tags:${topic}:${count}`);
  return pickN(r, [topic, ...topic.split(" "), ...KEYWORD_MODS.map((m) => `${topic} ${m}`), "how to", "tutorial 2026", "explained", "beginners guide", "viral", "must watch", "content creator tips", "growth strategy", "deep dive", "the truth about"], count);
}

export function genHooks({ topic, type = "curiosity", count = 5 }) {
  const r = rng(`hooks:${topic}:${type}:${count}`);
  const types = type === "all" ? Object.keys(HOOK_TPL) : [type];
  const out = [];
  types.forEach((tp) => {
    const bank = HOOK_TPL[tp].map((h) => h.replace("{topic}", topic));
    pickN(r, bank, Math.max(1, Math.ceil(count / types.length))).forEach((text) => {
      out.push({ id: uid(), type: tp, text, strength: int(r, 68, 99), length: text.split(" ").length });
    });
  });
  return out.slice(0, count);
}

/* ================= CONTENT PACK ================= */
export function genContentPack({ topic, platform = "youtube", niche = "ai" }) {
  const r = rng(`pack:${topic}:${platform}:${niche}`);
  const seo = genSeo({ topic, platform });
  const ideas = genIdeas(niche, platform, 2);
  const script = genScript({ topic, duration: "60s", platform });
  return {
    id: uid(),
    topic,
    platform,
    title: seo.titles[0],
    altTitles: seo.titles.slice(1, 3),
    description: seo.description,
    hashtags: seo.hashtags,
    tags: seo.tags,
    keywords: seo.keywords.slice(0, 6),
    hook: ideas[0]?.hook || script.hook,
    script,
    thumbText: seo.thumbText.slice(0, 3),
    postingTime: genPostingTimes({ country: "US", platform }).best[0],
    score: int(r, 82, 97),
  };
}

/* ================= COMPETITOR ================= */
export function genCompetitor(input) {
  const r = rng(`comp:${input}`);
  const name = (input.replace(/^https?:\/\//, "").split("/")[0] || "creator").replace(/^www\./, "").split(".")[0];
  const display = name.charAt(0).toUpperCase() + name.slice(1);
  const videoTitles = [
    `How ${display} Grew From 0 to 100K (Full Breakdown)`,
    "The Video That Changed Everything For This Channel",
    "I Tested Their Exact Strategy for 30 Days",
    "The Upload Nobody Expected — And Why It Worked",
    "Beginner's Guide That Outranked Every Competitor",
    "The Controversial Take That Broke Their Analytics",
    "Behind The Scenes: Their Production Workflow",
    "The Series That Built Their Loyal Fanbase",
  ];
  return {
    id: uid(),
    name: display,
    handle: "@" + name.toLowerCase(),
    avatar: pick(r, ["🎬", "🚀", "🧠", "🎧", "📸", "⚡", "🎯"]),
    subs: `${int(r, 120, 4200) / 10}K`,
    totalViews: `${int(r, 2, 90)}.${int(r, 1, 9)}M`,
    videos: int(r, 180, 940),
    avgViews: `${int(r, 24, 480)}K`,
    engagement: `${(r() * 5 + 2.2).toFixed(1)}%`,
    uploadFreq: pick(r, ["3x / week", "4x / week", "Daily", "5x / week", "2x / week"]),
    bestDay: pick(r, ["Tuesday", "Wednesday", "Thursday", "Saturday"]),
    bestTime: pick(r, ["6:00 PM", "7:30 PM", "12:00 PM", "5:00 PM", "8:00 PM"]),
    keywords: pickN(r, KEYWORD_MODS.map((m) => `${name} ${m}`), 8).map((k) => ({ keyword: k, weight: int(r, 20, 100) })),
    topVideos: pickN(r, videoTitles, 5).map((title, i) => ({
      title,
      views: `${int(r, 180, 2400)}K`,
      likes: `${int(r, 8, 95)}K`,
      comments: `${int(r, 1, 22)}K`,
      engagement: `${(r() * 5 + 3).toFixed(1)}%`,
      age: `${int(r, 1, 12)} weeks ago`,
      score: 96 - i * 6 + int(r, -3, 3),
    })),
    strategy: pickN(r, [
      "Leads with curiosity-gap titles under 50 characters",
      "Publishes on a strict 4-day weekly cadence",
      "Uses series/playlist structure to chain watch time",
      "Replies to comments in the first 60 minutes to boost velocity",
      "Repurposes every long-form video into 3 shorts",
      "Uses pattern-interrupt editing every 8–12 seconds",
      "Ends every video with a next-video pitch (end screens)",
      "Rides trends within 48 hours of emergence",
    ], 5),
    growth: Array.from({ length: 12 }, () => int(r, 10, 100)),
    hookStyle: pick(r, ["Bold claim", "Open loop", "POV story", "Data shock", "Contrarian question"]),
    strengths: pickN(r, ["Thumbnail design", "Hook writing", "Consistency", "SEO", "Community", "Editing quality", "Trend timing"], 3),
    weaknesses: pickN(r, ["Slow trend adoption", "Weak CTAs", "Inconsistent thumbnails", "No Shorts strategy", "Low posting frequency", "Generic hooks"], 2),
  };
}

/* ================= THUMBNAIL ================= */
export function genThumbnailAnalysis(seed) {
  const r = rng(`thumb:${seed}`);
  const ctr = int(r, 48, 96), readability = int(r, 45, 97), color = int(r, 50, 98), emotion = int(r, 40, 95), branding = int(r, 35, 92);
  return {
    ctr, readability, color, emotion, branding,
    overall: Math.round((ctr + readability + color + emotion + branding) / 5),
    suggestions: pickN(r, [
      "Reduce text to 3–4 words — thumbnails with ≤4 words get +21% CTR on mobile",
      "Increase face size to 30%+ of frame; human faces lift CTR by +14% on average",
      "Use a complementary color for the text (orange on blue) to boost contrast",
      "Add a subtle drop shadow or stroke behind text for small-screen legibility",
      "Remove 1–2 background elements — visual noise hurts 2-second comprehension",
      "Test a stronger emotional expression (surprise/curiosity) on the face",
      "Place the key element on the right third — it aligns with YouTube's timestamp overlay",
      "Your brand color is inconsistent with your last 5 uploads — keep a template",
      "Try a before/after split composition — it outperforms single-scene thumbnails in your niche",
    ], 5),
    verdict: ctr >= 80 ? "Excellent — this thumbnail is ready to publish" : ctr >= 62 ? "Good — a few tweaks will push it to top-tier" : "Needs work — apply the suggestions before uploading",
  };
}

/* ================= POSTING TIMES ================= */
export function genPostingTimes({ country = "US", platform = "youtube" }) {
  const r = rng(`times:${country}:${platform}`);
  const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  const hours = ["6a", "9a", "12p", "3p", "6p", "9p", "12a"];
  const grid = days.map((d) => ({
    day: d,
    cells: hours.map((h) => {
      const base = h === "6p" || h === "9p" ? 70 : h === "12p" ? 58 : h === "9a" ? 46 : h === "3p" ? 50 : 22;
      return Math.min(99, Math.max(6, base + int(r, -14, 22)));
    }),
  }));
  const best = pickN(r, [
    { day: "Tuesday", time: "6:00 PM – 8:00 PM", lift: "+34% engagement", note: "Peak commute-scroll window" },
    { day: "Thursday", time: "7:00 PM – 9:00 PM", lift: "+29% engagement", note: "Highest comment velocity" },
    { day: "Saturday", time: "11:00 AM – 1:00 PM", lift: "+26% engagement", note: "Long watch sessions" },
    { day: "Wednesday", time: "12:00 PM – 1:00 PM", lift: "+22% engagement", note: "Lunch-break traffic spike" },
    { day: "Sunday", time: "5:00 PM – 7:00 PM", lift: "+21% engagement", note: "Planning-mode audience" },
  ], 3);
  return {
    grid, days, hours, best,
    audience: pickN(r, ["Gen Z (18–24) — 38%", "Millennials (25–34) — 31%", "Teens (13–17) — 16%", "35–44 — 10%", "45+ — 5%"], 3),
    timezoneNote: `Times shown in ${country} local time — schedule with your top-3 viewer countries for a +23% first-hour lift.`,
  };
}

/* ================= DAILY / RETENTION ================= */
export function genDailyIdeas(count = 3) {
  const r = rng(`daily:${new Date().toDateString()}`);
  return pickN(r, Object.entries(TOPICS), count).map(([niche, topics]) => ({
    id: uid(),
    niche,
    topic: pick(r, topics),
    hook: pick(r, HOOK_TPL.curiosity).replace("{topic}", pick(r, topics)),
    why: pick(r, ["Search demand up 40%+ in the last 24h", "Early trend signal across 3 platforms", "Low competition window for the next 48 hours", "Matches your top-performing content cluster"]),
  }));
}

export const DAILY_CHALLENGE = [
  { id: "c1", task: "Publish 1 video using today's breakout trend", xp: 120 },
  { id: "c2", task: "Rewrite 3 old titles with the SEO Generator", xp: 60 },
  { id: "c3", task: "Reply to 10 comments within 60 minutes", xp: 80 },
  { id: "c4", task: "Generate 10 hooks and pick your best", xp: 50 },
  { id: "c5", task: "Study 1 competitor video with the Analyzer", xp: 70 },
];

export function genDailySuggestions() {
  const r = rng(`sugg:${new Date().toDateString()}`);
  return pickN(r, [
    { title: "Your 'AI' cluster is outperforming — double down", body: "Videos tagged 'AI' get 2.4x your channel average. Schedule 2 more this week.", impact: "high" },
    { title: "Move your Thursday post 90 minutes earlier", body: "Your audience activity peaks at 6:15 PM, but you post at 7:45 PM.", impact: "medium" },
    { title: "Turn your best Short into a carousel", body: "Repurposing top Shorts as carousels yields +18% profile visits.", impact: "medium" },
    { title: "3 of your competitors stopped posting on weekends", body: "Weekend slot is 41% less contested in your niche right now.", impact: "high" },
    { title: "Your retention dips at 0:22 — tighten the intro", body: "Videos with hooks under 12 words hold 15% more viewers at 30s.", impact: "high" },
    { title: "'Explained' titles are trending in your category", body: "Adding 'Explained' to 2 titles this week could capture rising search demand.", impact: "low" },
  ], 4);
}

export const DAILY_KEYWORD_UPDATES = () => {
  const r = rng(`kwupd:${new Date().toDateString()}`);
  return pickN(r, [
    { keyword: "ai agents for beginners", change: "+142%", status: "rising" },
    { keyword: "deepseek vs chatgpt", change: "+118%", status: "rising" },
    { keyword: "how to use ai tools", change: "+84%", status: "rising" },
    { keyword: "youtube automation 2026", change: "+61%", status: "rising" },
    { keyword: "faceless youtube channel", change: "+47%", status: "rising" },
    { keyword: "chatgpt for content creators", change: "-12%", status: "cooling" },
    { keyword: "tiktok creativity program", change: "-8%", status: "cooling" },
    { keyword: "viral hook formula", change: "+33%", status: "rising" },
    { keyword: "instagram reels algorithm 2026", change: "+29%", status: "rising" },
  ], 7);
};

export const TRENDING_REPORT = () => {
  const r = rng(`report:${new Date().toDateString()}`);
  return {
    summary: `Today's creator economy is being driven by short-form AI explainers and transformation content. Breakout velocity is up ${int(r, 18, 34)}% week-over-week, with the strongest signals in AI, History and Finance.`,
    breakouts: pickN(r, Object.entries(TOPICS).map(([n, t]) => ({ niche: n, topic: pick(rng(n), t) })), 4),
    decline: pickN(r, ["Generic motivation quotes (saturation: 92%)", "Long intros over 8 seconds", "Unedited talking heads", "Trend-jacking without a niche angle"], 3),
  };
};
