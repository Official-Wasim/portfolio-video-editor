export type MediaItem = {
  id: string;
  title: string;
  subtitle: string;
  category: "Showreel" | "Commercial" | "Documentary" | "Music Video" | "Motion" | "Reels";
  client: string;
  duration: string;
  aspect: "16/9" | "9/16";
  image: string;
  previewFrames?: string[];
  /** Direct .mp4 / .webm URL to enable live HTML5 video playback */
  videoUrl?: string;
  captionBeats?: string[];
  metrics: string;
  tools: string[];
  role: string;
  description: string;
  accent?: string;
  year?: string;
  turnaround?: string;
};

export type ClientBrand = {
  id: string;
  name: string;
  handle: string;
  profileUrl: string;
  industry: string;
  deliverables: string;
  result: string;
  years: string;
  logoStyle: "serif" | "mono" | "italic" | "rounded" | "minimal";
  accentColor: string;
};

export type Testimonial = {
  id: string;
  quote: string;
  author: string;
  role: string;
  company: string;
  handle: string;
};

export type SocialReel = {
  id: string;
  platform: "instagram" | "youtube" | "facebook";
  creatorName: string;
  handle: string;
  profileUrl: string;
  postUrl: string;
  /** Optional official embed iframe URL */
  embedUrl?: string;
  /** Optional direct .mp4 URL */
  videoUrl?: string;
  image: string;
  previewFrames?: string[];
  caption: string;
  views: string;
  likes: string;
  comments: string;
  duration: string;
  postedAgo: string;
};

export const PROFILE = {
  firstName: "Aryan",
  lastName: "Malik",
  fullName: "Aryan Malik",
  roleLine: "Video Editor & Colorist",
  tagline:
    "I cut commercials, YouTube videos, and short reels for brands and creators.",
  bioPrimary:
    "Hi, I'm Aryan. I've spent the last four years editing video in Premiere Pro, After Effects, and DaVinci Resolve.",
  bioSecondary:
    "I like keeping edits clean and well paced. Good rhythm, clear audio, natural color, and cutting anything that slows the story down.",
  portrait: "/assets/portrait-editor.jpg",
  education: "Whistling Woods International, Post-Production",
  location: "Mumbai, India (working remotely worldwide)",
  timezone: "IST (GMT+5:30)",
  turnaround: "1 to 2 days for short reels, about a week for long form",
  email: "hello@aryancuts.studio",
  handle: "@aryan.cuts",
  phone: "+91 98204 51092",
  whatsappNumber: "919820451092",
  whatsappMessage: "Hi Aryan, I saw your portfolio and would love to talk about a video editing project.",
  resumeViewUrl: "/resume",
  resumePdfUrl: "/Aryan-Malik-Resume.pdf",
  availability: "Open for new projects",
  services: [
    "Brand & Product Films",
    "YouTube Videos & Docs",
    "Instagram & YouTube Shorts",
    "Title & Motion Edits",
    "Color Grading",
    "Sound Design & Mixing",
  ],
  socials: [
    { label: "Instagram", href: "https://instagram.com", handle: "@aryan.cuts" },
    { label: "YouTube", href: "https://youtube.com", handle: "@aryancuts" },
    { label: "Facebook", href: "https://facebook.com", handle: "fb.com/aryancuts" },
    { label: "Vimeo", href: "https://vimeo.com", handle: "vimeo.com/aryancuts" },
    { label: "LinkedIn", href: "https://linkedin.com", handle: "/in/aryanmalik-edit" },
  ],
};

export const NAV_SECTIONS = [
  { id: "hero", label: "Home" },
  { id: "showreel", label: "Work" },
  { id: "autoplay-wall", label: "Reels" },
  { id: "social-feed", label: "Socials" },
  { id: "clients", label: "Clients" },
  { id: "color-craft", label: "Color" },
  { id: "about", label: "About" },
  { id: "contact", label: "Contact" },
];

export const STATS = [
  { value: 4, suffix: "+", label: "Years editing" },
  { value: 180, suffix: "+", label: "Videos delivered" },
  { value: 42, suffix: "M+", label: "Views across platforms" },
  { value: 38, suffix: "%", label: "Avg. watch-time lift" },
];

export const EXPERIENCE = [
  {
    company: "Freelance Video Editor",
    period: "2026 – Present",
    role: "Independent",
    summary:
      "Working directly with small teams, agencies, and YouTube creators on launch videos, weekly reels, and color grading.",
  },
  {
    company: "Kinetik Originals",
    period: "2024 – 2025",
    role: "Lead Editor & Colorist",
    summary:
      "Edited mini documentaries, live music sessions, and digital ads from rough assembly to sound mix and final export.",
  },
  {
    company: "Pulse Media Lab",
    period: "2023 – 2024",
    role: "Short-Form Editor",
    summary:
      "Cut daily Reels and Shorts for creator channels and consumer brands with clean subtitles and quick turnarounds.",
  },
  {
    company: "Driftline Studio",
    period: "2022 – 2023",
    role: "Junior Editor",
    summary:
      "Put together car features, studio vlogs, and reusable title templates for the editing team.",
  },
];

export const SHOWREEL_ITEM: MediaItem = {
  id: "showreel-2026",
  title: "Showreel 2026",
  subtitle: "A quick 90-second mix of commercials, documentaries, car shoots, and live music.",
  category: "Showreel",
  client: "2024–2026 selection",
  duration: "01:32",
  aspect: "16/9",
  image: "/assets/showreel-hero.jpg",
  previewFrames: [
    "/assets/showreel-hero.jpg",
    "/assets/longform-doc.jpg",
    "/assets/longform-auto.jpg",
    "/assets/longform-music.jpg",
    "/assets/grade-street.jpg",
  ],
  metrics: "4K · 24 fps · Stereo Mix",
  tools: ["Premiere Pro", "After Effects", "DaVinci Resolve"],
  role: "Editing, Titles, Sound & Color",
  year: "2026",
  turnaround: "Archive",
  description:
    "Starts slow with documentary scenes and builds into car shots, live concert cuts, and motion work.",
};

export const SHOWREEL_CHAPTERS = [
  { label: "Intro", time: "00:00", image: "/assets/showreel-hero.jpg", pct: 0 },
  { label: "Documentary", time: "00:22", image: "/assets/longform-doc.jpg", pct: 25 },
  { label: "Automotive", time: "00:48", image: "/assets/longform-auto.jpg", pct: 54 },
  { label: "Music", time: "01:10", image: "/assets/longform-music.jpg", pct: 78 },
];

export const LONG_FORM_FILMS: MediaItem[] = [
  {
    id: "lf-doc",
    title: "Hands of Steel",
    subtitle: "8-minute workshop documentary built around natural room sound and warm light.",
    category: "Documentary",
    client: "Atelier Workshop",
    duration: "08:14",
    aspect: "16/9",
    image: "/assets/longform-doc.jpg",
    metrics: "1.4M views",
    tools: ["Premiere Pro", "DaVinci Resolve"],
    role: "Editor & Colorist",
    year: "2025",
    turnaround: "6 days",
    description:
      "Kept the edit simple with minimal voiceover so the workshop sounds and pacing carry the story.",
  },
  {
    id: "lf-auto",
    title: "Night Tunnel",
    subtitle: "Car launch spec cut using rolling shots, speed ramps, and engine audio.",
    category: "Commercial",
    client: "Apex Motorsport",
    duration: "01:48",
    aspect: "16/9",
    image: "/assets/longform-auto.jpg",
    metrics: "4.1M views",
    tools: ["Premiere Pro", "After Effects", "DaVinci Resolve"],
    role: "Editor & Grade",
    year: "2025",
    turnaround: "4 days",
    description:
      "Blended 60fps rolling footage into smooth 24fps speed ramps lined up with gear shifts and tunnel reverb.",
  },
  {
    id: "lf-music",
    title: "Electric Blue",
    subtitle: "Four-camera live session cut loosely to the groove without over-cutting.",
    category: "Music Video",
    client: "Noor Live",
    duration: "04:06",
    aspect: "16/9",
    image: "/assets/longform-music.jpg",
    metrics: "890K views",
    tools: ["Premiere Pro", "DaVinci Resolve"],
    role: "Multi-cam Editor",
    year: "2026",
    turnaround: "5 days",
    description:
      "Stayed on wider angles during the verses so the chorus switches and blue lighting feel bigger.",
  },
];

export const AUTOPLAY_WALL_5: MediaItem[] = [
  {
    id: "aw-1",
    title: "Rangefinder Cut",
    subtitle: "Stop-motion style reel for camera creators.",
    category: "Motion",
    client: "Optic Collective",
    duration: "00:19",
    aspect: "9/16",
    image: "/assets/motion-dotgrid-1.jpg",
    previewFrames: ["/assets/motion-dotgrid-1.jpg", "/assets/showreel-hero.jpg"],
    captionBeats: ["Stop just shooting.", "Cut the story."],
    metrics: "2.1M views",
    tools: ["After Effects", "Premiere Pro"],
    role: "Motion & Edit",
    year: "2026",
    turnaround: "2 days",
    description:
      "Paper-texture collage reel using crisp camera stills, quick shutter sound effects, and simple motion cuts.",
  },
  {
    id: "aw-2",
    title: "App Launch Ad",
    subtitle: "Short vertical ad for a payments app.",
    category: "Motion",
    client: "Verve Pay",
    duration: "00:22",
    aspect: "9/16",
    image: "/assets/motion-purple-ui.jpg",
    previewFrames: ["/assets/motion-purple-ui.jpg", "/assets/longform-auto.jpg"],
    captionBeats: ["Simple transfers.", "No hidden fees."],
    metrics: "1.4M views",
    tools: ["After Effects", "Premiere Pro"],
    role: "Editor",
    year: "2026",
    turnaround: "3 days",
    description:
      "Made to stay readable on muted mobile feeds with clean timing and short on-screen text.",
  },
  {
    id: "aw-3",
    title: "Sora Serum Drop",
    subtitle: "Product spot for a skincare launch.",
    category: "Commercial",
    client: "Sora Botanicals",
    duration: "00:24",
    aspect: "9/16",
    image: "/assets/motion-amber.jpg",
    previewFrames: ["/assets/motion-amber.jpg", "/assets/short-chef-plate.jpg"],
    captionBeats: ["Cold-pressed oil.", "Out now."],
    metrics: "4.2× ROAS",
    tools: ["After Effects", "DaVinci Resolve"],
    role: "Edit & Color",
    year: "2026",
    turnaround: "2 days",
    description:
      "Warm tones, smooth product shots, and light sound cues built for Instagram ads.",
  },
  {
    id: "aw-4",
    title: "Creator Shorts",
    subtitle: "Fast talking-head edits with clean pacing.",
    category: "Reels",
    client: "Pulse Media",
    duration: "00:44",
    aspect: "9/16",
    image: "/assets/short-creator-cyan.jpg",
    previewFrames: ["/assets/short-creator-cyan.jpg", "/assets/longform-doc.jpg"],
    captionBeats: ["Clear opening.", "No dead air."],
    metrics: "5.4M views",
    tools: ["Premiere Pro", "After Effects"],
    role: "Short-Form Editor",
    year: "2026",
    turnaround: "24 hrs",
    description:
      "Tight trims, natural audio flow, and clean captions that don't distract from the speaker.",
  },
  {
    id: "aw-5",
    title: "Chef's Table",
    subtitle: "Kitchen reel paced with real grill audio.",
    category: "Reels",
    client: "Kuro Grill",
    duration: "00:28",
    aspect: "9/16",
    image: "/assets/short-chef-plate.jpg",
    previewFrames: ["/assets/short-chef-plate.jpg", "/assets/grade-street.jpg"],
    captionBeats: ["Charcoal seared.", "Dinner service."],
    metrics: "2.8M views",
    tools: ["Premiere Pro", "DaVinci Resolve"],
    role: "Edit & Sound",
    year: "2026",
    turnaround: "36 hrs",
    description:
      "Left music out of the first few seconds so the charcoal sizzle grabs attention right away.",
  },
];

export const AUTOPLAY_WALL_3: MediaItem[] = [
  {
    id: "aw3-1",
    title: "After Hours",
    subtitle: "Night street transition reel shot in the rain.",
    category: "Reels",
    client: "Personal project",
    duration: "00:18",
    aspect: "9/16",
    image: "/assets/grade-street.jpg",
    previewFrames: ["/assets/grade-street.jpg", "/assets/showreel-hero.jpg"],
    captionBeats: ["Three streets.", "One smooth move."],
    metrics: "1.6M views",
    tools: ["DaVinci Resolve", "Premiere Pro"],
    role: "Edit & Color",
    year: "2026",
    turnaround: "Personal",
    description:
      "Matched camera whip directions and lighting tones across three separate nights so the cuts disappear.",
  },
  {
    id: "aw3-2",
    title: "Summer Red",
    subtitle: "Quick studio spot for Verve Eyewear.",
    category: "Commercial",
    client: "Verve Eyewear",
    duration: "00:16",
    aspect: "9/16",
    image: "/assets/design-red.jpg",
    previewFrames: ["/assets/design-red.jpg", "/assets/motion-amber.jpg"],
    captionBeats: ["Summer Red.", "New frames."],
    metrics: "1.9M views",
    tools: ["After Effects", "Premiere Pro"],
    role: "Editor",
    year: "2026",
    turnaround: "2 days",
    description:
      "Punchy product edit built for Reels and Stories.",
  },
  {
    id: "aw3-3",
    title: "Backstage Set",
    subtitle: "Overnight vertical recap for Noor Live.",
    category: "Music Video",
    client: "Noor Live",
    duration: "00:34",
    aspect: "9/16",
    image: "/assets/longform-music.jpg",
    previewFrames: ["/assets/longform-music.jpg", "/assets/longform-auto.jpg"],
    captionBeats: ["Live in Mumbai.", "Full set out."],
    metrics: "940K views",
    tools: ["Premiere Pro", "DaVinci Resolve"],
    role: "Reel Editor",
    year: "2026",
    turnaround: "Overnight",
    description:
      "Cut and graded the same night after the show so it went live the next morning.",
  },
];

export const CLIENTS: ClientBrand[] = [
  {
    id: "kuro",
    name: "Kuro Grill",
    handle: "@kurogrill.co",
    profileUrl: "https://instagram.com",
    industry: "Restaurant",
    deliverables: "18 reels, 2 brand films",
    result: "2.8M views on launch",
    years: "2025–2026",
    logoStyle: "serif",
    accentColor: "#141413",
  },
  {
    id: "apex",
    name: "Apex Motorsport",
    handle: "@apexmotorsport",
    profileUrl: "https://youtube.com",
    industry: "Automotive",
    deliverables: "4 commercials, track recaps",
    result: "4.1M impressions",
    years: "2024–2025",
    logoStyle: "italic",
    accentColor: "#B91C1C",
  },
  {
    id: "noor",
    name: "Noor Live",
    handle: "@noorlivesessions",
    profileUrl: "https://youtube.com",
    industry: "Music",
    deliverables: "6 live sets, 24 shorts",
    result: "890K views on lead set",
    years: "2025–2026",
    logoStyle: "minimal",
    accentColor: "#1D4ED8",
  },
  {
    id: "optic",
    name: "Optic Collective",
    handle: "@opticcollective",
    profileUrl: "https://instagram.com",
    industry: "Creators",
    deliverables: "Monthly reels, tutorials",
    result: "3.2M organic views",
    years: "2025–2026",
    logoStyle: "mono",
    accentColor: "#7C3AED",
  },
  {
    id: "sora",
    name: "Sora Botanicals",
    handle: "@sorabotanicals",
    profileUrl: "https://instagram.com",
    industry: "Skincare",
    deliverables: "Paid social ads, cutdowns",
    result: "4.2× ad return",
    years: "2026",
    logoStyle: "rounded",
    accentColor: "#B45309",
  },
  {
    id: "verve",
    name: "Verve Eyewear",
    handle: "@verveeyewear",
    profileUrl: "https://instagram.com",
    industry: "Fashion",
    deliverables: "Campaign videos, stories",
    result: "1.9M launch week views",
    years: "2025–2026",
    logoStyle: "rounded",
    accentColor: "#DC2626",
  },
  {
    id: "atelier",
    name: "Atelier Workshop",
    handle: "@atelierworkshop",
    profileUrl: "https://youtube.com",
    industry: "Documentary",
    deliverables: "Mini docs, color grading",
    result: "68% avg. watch time",
    years: "2024–2025",
    logoStyle: "serif",
    accentColor: "#44403C",
  },
  {
    id: "pulse",
    name: "Pulse Media Lab",
    handle: "@pulsemedialab",
    profileUrl: "https://instagram.com",
    industry: "Agency",
    deliverables: "Weekly shorts, podcast clips",
    result: "14M+ total views",
    years: "2023–2024",
    logoStyle: "mono",
    accentColor: "#0284C7",
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "t-1",
    quote:
      "We sent four hours of raw kitchen footage with almost no notes. The very first cut came back feeling ready to post.",
    author: "Rohan Deshmukh",
    role: "Founder",
    company: "Kuro Grill",
    handle: "@kurogrill.co",
  },
  {
    id: "t-2",
    quote:
      "Our watch time went up right after Aryan started editing our live sets. Easy to work with and always on time.",
    author: "Meera Nair",
    role: "Producer",
    company: "Noor Live",
    handle: "@noorlivesessions",
  },
  {
    id: "t-3",
    quote:
      "Quick turnarounds, clean audio, and no over-the-top effects. Exactly what we needed for our product ads.",
    author: "Kabir Sethi",
    role: "Marketing Lead",
    company: "Sora Botanicals",
    handle: "@sorabotanicals",
  },
];

export const SOCIAL_REELS: SocialReel[] = [
  {
    id: "soc-ig-1",
    platform: "instagram",
    creatorName: "Aryan Malik",
    handle: "@aryan.cuts",
    profileUrl: "https://instagram.com",
    postUrl: "https://instagram.com",
    image: "/assets/short-chef-plate.jpg",
    previewFrames: ["/assets/short-chef-plate.jpg", "/assets/motion-amber.jpg"],
    caption: "We dropped the music for the first 6 seconds here and let the kitchen audio carry it.",
    views: "2.8M",
    likes: "142K",
    comments: "1,284",
    duration: "0:28",
    postedAgo: "2w ago",
  },
  {
    id: "soc-yt-1",
    platform: "youtube",
    creatorName: "Aryan Cuts",
    handle: "@aryancuts",
    profileUrl: "https://youtube.com",
    postUrl: "https://youtube.com",
    image: "/assets/short-creator-cyan.jpg",
    previewFrames: ["/assets/short-creator-cyan.jpg", "/assets/motion-dotgrid-1.jpg"],
    caption: "Three small editing habits that make talking-head Shorts much easier to watch.",
    views: "5.4M",
    likes: "218K",
    comments: "2,410",
    duration: "0:44",
    postedAgo: "1mo ago",
  },
  {
    id: "soc-fb-1",
    platform: "facebook",
    creatorName: "Aryan Malik",
    handle: "fb.com/aryancuts",
    profileUrl: "https://facebook.com",
    postUrl: "https://facebook.com",
    image: "/assets/longform-auto.jpg",
    previewFrames: ["/assets/longform-auto.jpg", "/assets/showreel-hero.jpg"],
    caption: "Quick look behind the night tunnel car edit, sound layers, and final color grade.",
    views: "1.9M",
    likes: "64K",
    comments: "732",
    duration: "0:36",
    postedAgo: "3w ago",
  },
  {
    id: "soc-ig-2",
    platform: "instagram",
    creatorName: "Aryan Malik",
    handle: "@aryan.cuts",
    profileUrl: "https://instagram.com",
    postUrl: "https://instagram.com",
    image: "/assets/grade-street.jpg",
    previewFrames: ["/assets/grade-street.jpg", "/assets/showreel-hero.jpg"],
    caption: "Before and after color grade on a rainy night street shoot.",
    views: "1.6M",
    likes: "89K",
    comments: "910",
    duration: "0:19",
    postedAgo: "5d ago",
  },
  {
    id: "soc-yt-2",
    platform: "youtube",
    creatorName: "Aryan Cuts",
    handle: "@aryancuts",
    profileUrl: "https://youtube.com",
    postUrl: "https://youtube.com",
    image: "/assets/longform-music.jpg",
    previewFrames: ["/assets/longform-music.jpg", "/assets/longform-doc.jpg"],
    caption: "Cutting a four-camera live show without rushing every beat.",
    views: "940K",
    likes: "51K",
    comments: "498",
    duration: "0:34",
    postedAgo: "3w ago",
  },
  {
    id: "soc-fb-2",
    platform: "facebook",
    creatorName: "Aryan Malik",
    handle: "fb.com/aryancuts",
    profileUrl: "https://facebook.com",
    postUrl: "https://facebook.com",
    image: "/assets/motion-purple-ui.jpg",
    previewFrames: ["/assets/motion-purple-ui.jpg", "/assets/design-red.jpg"],
    caption: "Simple product ads designed to make sense even when watched on mute.",
    views: "1.1M",
    likes: "38K",
    comments: "412",
    duration: "0:22",
    postedAgo: "1w ago",
  },
];

export const COLOR_GRADE_SCENES = [
  {
    id: "alley",
    label: "Rainy Street",
    camera: "ARRI LogC4 to Film Print",
    image: "/assets/grade-street.jpg",
    notes: "Cool shadows and clean neon highlights without clipping.",
  },
  {
    id: "avenue",
    label: "Evening Traffic",
    camera: "Sony S-Log3 to Balanced Grade",
    image: "/assets/showreel-hero.jpg",
    notes: "Warm headlights separated against wet twilight asphalt.",
  },
  {
    id: "loft",
    label: "Workshop Doc",
    camera: "RED IPP2 to Natural Warm",
    image: "/assets/longform-doc.jpg",
    notes: "Soft window light preserved with warm wood midtones.",
  },
];

export const TIMELINE_TRACKS = [
  {
    id: "v3",
    label: "Color & Look",
    color: "#7C3AED",
    clips: [
      { start: 0, width: 28, name: "Soft Grain", note: "Light film texture to smooth out sharp digital edges." },
      { start: 30, width: 42, name: "Main Grade", note: "Balanced shadows, natural skin, clean highlights." },
      { start: 74, width: 24, name: "Flash Cut", note: "Quick 2-frame transition joining the final shot." },
    ],
  },
  {
    id: "v2",
    label: "Titles",
    color: "#2563EB",
    clips: [
      { start: 6, width: 22, name: "Opening Title", note: "Simple masked text timed with the first beat." },
      { start: 36, width: 20, name: "Caption Line", note: "Easy to read on muted mobile screens." },
      { start: 64, width: 28, name: "End Card", note: "Logo mark and closing call to action." },
    ],
  },
  {
    id: "v1",
    label: "Video",
    color: "#262624",
    clips: [
      { start: 0, width: 18, name: "Opening Shot", note: "Quick visual hook to earn the first few seconds." },
      { start: 19, width: 26, name: "Workshop A-Roll", note: "Audio starts slightly before the picture cut." },
      { start: 46, width: 23, name: "Tunnel Ramp", note: "Slow-mo eased into real time on the drop." },
      { start: 70, width: 28, name: "Stage Finale", note: "Wide-to-close multi-cam finish." },
    ],
  },
  {
    id: "a1",
    label: "Sound",
    color: "#D97706",
    clips: [
      { start: 0, width: 14, name: "Low Riser", note: "Subtle build leading into the opening cut." },
      { start: 22, width: 18, name: "Air Whoosh", note: "Light movement cue under the whip-pan." },
      { start: 45, width: 20, name: "Engine Pass", note: "Panned left to right with the car." },
      { start: 73, width: 22, name: "Outro Hit", note: "Clean fade into silence." },
    ],
  },
];
