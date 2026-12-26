export const navItems = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Work", href: "/work" },
  { label: "About", href: "/about" },
  { label: "Blog", href: "/blog" },
];

export const siteUrl = "https://scalebbd.com";

export const office = {
  name: "Banani Office",
  phone: "+8801314-779988",
  phoneHref: "tel:+8801314779988",
  whatsappHref: "https://wa.me/8801314779988",
  address: "Huda Apartment (3rd Floor), House 59, Road 4, Block C, Banani, Dhaka, Bangladesh, 1213",
};

export const socials = [
  { label: "Facebook", href: "https://www.facebook.com/scalebbd/" },
];

// Google Analytics 4 Measurement ID (looks like G-XXXXXXXXXX). Leave empty to turn tracking off.
export const gaId = "";

export const services = [
  {
    title: "Custom software",
    description: "Purpose built platforms and tools that make your business work smarter.",
    tags: ["Web platforms", "SaaS", "Integrations"],
  },
  {
    title: "Product design & strategy",
    description: "Research led product thinking that turns complex needs into clear experiences.",
    tags: ["Product strategy", "UX / UI", "Prototyping"],
  },
  {
    title: "Web & mobile apps",
    description: "Fast, intuitive digital products that feel right on every screen.",
    tags: ["Web apps", "iOS / Android", "Ecommerce"],
  },
  {
    title: "Cloud & platforms",
    description: "Resilient infrastructure and modern architecture, built for steady growth.",
    tags: ["Cloud native", "DevOps", "Modernization"],
  },
  {
    title: "AI & automation",
    description: "Practical intelligence and workflows that take friction out of real work.",
    tags: ["Applied AI", "Automation", "Data products"],
  },
  {
    title: "Quality & security",
    description: "Reliable, accessible products with the care and confidence users expect.",
    tags: ["QA engineering", "Accessibility", "Security"],
  },
  {
    title: "Digital marketing",
    description: "Campaigns that reach the right people and turn visitors into loyal customers.",
    tags: ["SEO", "Social media", "Paid ads"],
  },
  {
    title: "Content creation",
    description: "Words, visuals and videos that tell your story and keep your audience coming back.",
    tags: ["Copywriting", "Graphic design", "Video"],
  },
];

// Longer write up for each service on the services page, in the same order as `services`.
export const serviceDetails = [
  {
    slug: "custom-software",
    summary: "Off the shelf tools make you work their way. We build software around how your business really runs, from internal dashboards to full platforms your customers use every day.",
    includes: ["ERP, CRM and inventory systems", "Admin panels and dashboards", "Booking, billing and accounting tools", "Integrations with the tools you already use", "Ongoing support and new features"],
    outcomes: ["Software that fits your process", "Less manual work and fewer mistakes", "Source code you own"],
  },
  {
    slug: "product-design",
    summary: "Before anything is built we make sure it is the right thing to build. We talk to your users, map the journey and design screens people understand the first time.",
    includes: ["Discovery workshops", "User research and interviews", "User flows and wireframes", "UI design and design systems", "Clickable prototypes"],
    outcomes: ["A clear plan before development", "Designs tested with real users", "A design system your team can reuse"],
  },
  {
    slug: "web-and-mobile-apps",
    summary: "Fast websites, web apps and mobile apps that look sharp on every screen. We build with modern frameworks so your product loads quickly, ranks well and is easy to grow.",
    includes: ["Company websites and landing pages", "Web apps and SaaS products", "iOS and Android apps", "Ecommerce stores", "Speed and SEO setup"],
    outcomes: ["Quick loading on phone and desktop", "A product that is easy to update", "Launch support on day one"],
  },
  {
    slug: "cloud-and-platforms",
    summary: "We set up hosting, servers and deployments so your product stays online and grows without surprises. Already running something? We can move it to a better home.",
    includes: ["Cloud hosting setup", "Automatic deploys and backups", "Server monitoring and alerts", "Moving old systems to the cloud", "Performance and cost tuning"],
    outcomes: ["Fewer outages", "Safe and regular backups", "Hosting costs that make sense"],
  },
  {
    slug: "ai-and-automation",
    summary: "AI is useful when it saves real time. We find the repetitive work in your business and automate it, from chat assistants to reports that write themselves.",
    includes: ["Chat assistants for your website or team", "Document and data extraction", "Automated reports and alerts", "Workflow automation between apps", "Custom AI features inside your product"],
    outcomes: ["Hours saved every week", "Faster replies to customers", "Practical AI that earns its place"],
  },
  {
    slug: "quality-and-security",
    summary: "Every release is tested before it reaches your users. We check how it works, how it feels on different devices and how well it keeps data safe.",
    includes: ["Manual and automated testing", "Device and browser checks", "Accessibility reviews", "Security checks and fixes", "Speed and load testing"],
    outcomes: ["Fewer bugs after launch", "A product everyone can use", "Customer data kept safe"],
  },
  {
    slug: "digital-marketing",
    summary: "A great product still needs people to find it. We plan and run campaigns that bring the right visitors and turn them into customers.",
    includes: ["Search engine optimisation", "Social media management", "Facebook and Google ads", "Email campaigns", "Monthly reports in plain language"],
    outcomes: ["More of the right visitors", "Clear numbers on what works", "Steady growth month by month"],
  },
  {
    slug: "content-creation",
    summary: "Words, pictures and videos that explain what you do and why it matters. We create content that fits your brand and keeps people coming back.",
    includes: ["Website and product copy", "Blog posts and articles", "Graphic design for social media", "Product and promo videos", "Brand guidelines"],
    outcomes: ["A consistent brand voice", "Content ready for every channel", "More engagement from your audience"],
  },
];

export const projects: { title: string; category: string; type: string; description: string; image?: string; accent: string; url?: string; page?: string; status?: string }[] = [
  {
    title: "Easy Fly",
    category: "Travel",
    type: "Travel agency · Website",
    description: "A travel agency website for Umrah, visas, air tickets and tours. It works in English and Bangla with a simple admin panel.",
    image: "/work/easyfly.jpg",
    accent: "amber",
    url: "https://easyflybd.com/",
  },
  {
    title: "Jihan Mart",
    category: "Ecommerce",
    type: "Ecommerce · Website",
    description: "An online store for kitchen and home storage, with cash on delivery across Bangladesh.",
    image: "/work/jihanmart.jpg",
    accent: "amber",
    url: "https://jihanmartbd.com/",
  },
  {
    title: "TripBook",
    category: "Travel",
    type: "Travel booking · Website",
    description: "An all in one travel booking site for tours, hotels, visas and experiences.",
    image: "/work/tripbook.jpg",
    accent: "amber",
    url: "https://tripbookbd.com/",
  },
  {
    title: "ScaleB Insider",
    category: "Our products",
    type: "Our product · Web app",
    description: "Travel agency management and accounting software. One set of books for tickets, visas, refunds and invoices.",
    image: "/work/insider-cover.jpg",
    accent: "amber",
    page: "/work/insider/",
  },
  {
    title: "ScaleB Pharma",
    category: "Our products",
    type: "Our product · Web app",
    description: "Pharmacy management software for Bangladesh. Sales, stock, expiry, dues and accounts in one app.",
    image: "/work/pharma-cover-2.jpg",
    accent: "amber",
    page: "/work/pharma/",
  },
];

export const stats = [
  { value: "Strategy", label: "Start with the right question", detail: "Workshops, research and a clear plan before anything is built." },
  { value: "Design", label: "Make the experience clear", detail: "Flows and screens people understand the first time." },
  { value: "Engineering", label: "Build it to work well", detail: "Fast, secure software built with modern tools." },
  { value: "Growth", label: "Keep making it better", detail: "Marketing, data and steady improvements after launch." },
];

export const technologies = [
  "React", "Next.js", "TypeScript", "Node.js", "Python", "AWS", "PostgreSQL", "Figma",
  "Tailwind", "React Native", "Flutter", "Docker", "Kubernetes", "GCP", "MongoDB", "Redis",
  "Laravel", "Django", "OpenAI", "Vercel",
];

// Replace these with ScaleB's real numbers before going live.
export const homeStats = [
  { value: "8", label: "Services under one roof" },
  { value: "1", label: "Team from idea to launch" },
  { value: "100%", label: "Source code you own" },
  { value: "24h", label: "Average first reply" },
];

export const engagementModels = [
  {
    label: "Project",
    title: "Fixed scope build",
    description: "A clear brief, a fixed plan and a team that ships it from discovery to launch.",
    points: ["Discovery workshop", "Fixed timeline and budget", "Launch support included"],
  },
  {
    label: "Team",
    title: "Dedicated team",
    description: "Senior engineers and designers who join your roadmap and work as part of your team.",
    points: ["Start within days", "Scale up or down monthly", "Weekly demos and reports"],
  },
  {
    label: "Growth",
    title: "Care and growth",
    description: "Ongoing improvements, marketing and support that keep your product moving forward.",
    points: ["Monitoring and fixes", "SEO and content", "Monthly improvement sprints"],
  },
];

export const processSteps = [
  { title: "Discovery", description: "Workshops to understand your goals, users and constraints.", detail: "We start with workshops to understand your goals, your users and your constraints, so the plan fits the business and not the other way round.", points: ["Goals and user research", "Scope and priorities", "Clear estimate"], gets: ["Project brief", "Feature list", "Timeline and quote"] },
  { title: "Design", description: "User flows, interface design and clickable prototypes you can test.", detail: "We map user flows and design every screen, then turn them into clickable prototypes you can try before a single line of code is written.", points: ["User flows", "Interface design", "Clickable prototype"], gets: ["Design files", "Prototype link", "Style guide"] },
  { title: "Development", description: "Focused sprints with weekly demos and transparent progress.", detail: "We build in focused sprints. Every week you see a demo of working software, so you can steer early and never wait for a surprise at the end.", points: ["Weekly demos", "Open progress", "Source code you own"], gets: ["Working builds", "Demo every week", "Progress updates"] },
  { title: "Quality", description: "Manual and automated testing for a stable and secure release.", detail: "Manual and automated testing on real devices and browsers, so the release is stable, secure and accessible from day one.", points: ["Manual testing", "Automated checks", "Security review"], gets: ["Test report", "Fixed issues", "Release candidate"] },
  { title: "Launch", description: "Smooth deployment, monitoring and app store submission.", detail: "We deploy, monitor and handle app store submission, so launch day is calm and your product goes live without drama.", points: ["Deployment", "Monitoring", "Store submission"], gets: ["Live product", "Handover", "Launch checklist"] },
  { title: "Growth", description: "Support, improvements and marketing as your product grows.", detail: "After launch we stay on for support, improvements and marketing, so the product keeps getting better as your business grows.", points: ["Support", "New features", "Marketing"], gets: ["Monthly updates", "Care plan", "Growth reports"] },
];

export const values = [
  { title: "Craft", description: "Every release is held to a standard we are proud to sign." },
  { title: "Honesty", description: "Clear estimates, open progress and no surprises." },
  { title: "Curiosity", description: "We bring fresh ideas and modern tools to every problem." },
  { title: "Partnership", description: "We work as one team with our clients, not as a vendor." },
];

export const faqs = [
  { question: "How much does a custom project cost?", answer: "It depends on scope. A focused website can start small while a full platform takes more time and people. Use the estimator above for an instant range and we will follow up with a detailed fixed scope proposal after a free discovery call." },
  { question: "How long does it take to build an app?", answer: "Most websites take two to six weeks. Web and mobile apps usually take two to four months. We share a clear timeline before any work begins." },
  { question: "Do I own the source code?", answer: "Yes. Once the project is paid for, the code, designs and accounts belong to you." },
  { question: "Do you work with international clients?", answer: "Yes. We work remotely with teams in different time zones and keep communication simple with weekly calls and shared boards." },
  { question: "What happens after launch?", answer: "We monitor the release, fix anything that comes up and can stay on for ongoing improvements, marketing and support." },
  { question: "Can you join our existing team?", answer: "Yes. Our dedicated team model lets our engineers and designers work inside your process and tools." },
];

// Indicative pricing for the estimator. Adjust to match ScaleB's real rates.
export const estimator = {
  usdToBdt: 122,
  types: [
    { label: "Website", base: 88 },
    { label: "Web app or SaaS", base: 350 },
    { label: "Mobile app", base: 420 },
    { label: "Ecommerce", base: 175 },
    { label: "AI solution", base: 315 },
    { label: "Enterprise software", base: 875 },
  ],
  features: [
    { label: "User accounts and login", cost: 35 },
    { label: "Online payments", cost: 42 },
    { label: "Admin dashboard", cost: 53 },
    { label: "Chat or real time", cost: 70 },
    { label: "AI features", cost: 88 },
    { label: "Third party integrations", cost: 35 },
    { label: "Multi language", cost: 28 },
    { label: "Analytics and reports", cost: 35 },
  ],
  designs: [
    { label: "Clean and simple", factor: 1 },
    { label: "Custom branded", factor: 1.25 },
    { label: "Premium with motion", factor: 1.6 },
  ],
  timelines: [
    { label: "Flexible (3+ months)", factor: 0.95, pace: 1.15 },
    { label: "Standard (1 to 3 months)", factor: 1, pace: 1 },
    { label: "Urgent (under 1 month)", factor: 1.3, pace: 0.7 },
  ],
};
