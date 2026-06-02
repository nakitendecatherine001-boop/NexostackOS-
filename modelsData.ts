export const businessModels = [
  {
    id: "affiliate",
    title: "Authority Affiliate Marketing",
    article: "Authority affiliate marketing involves creating deep, researched content around a specific niche. Unlike old models that relied on exact-match domains and thin reviews, modern authority marketing requires building a recognizable brand. You test products, share authentic experiences, and earn a commission when users purchase through your links. It is a slow build, but highly scalable and passive once authority is established in search engines.",
    advantages: ["Location independent", "Scalable via SEO", "Low upfront capital", "High margin (90%+) once established"],
    risks: ["Algorithm reliance (Google/Social)", "High delay to initial payoff", "Increasing AI content saturation"],
    steps: ["Niche & Topic Authority Selection", "Domain, Hosting, and CMS Setup", "Pillar Content Architecture", "Traffic Acquisition Engine", "Conversion Rate Optimization"],
    revenueExamples: [
      { amount: "$2,500/mo", desc: "Tech software reviews (10k visitors/mo)" },
      { amount: "$12,000/mo", desc: "Finance/Credit cards (40k visitors/mo)" }
    ],
    tools: [
      { name: "Ghost / WordPress", type: "CMS" },
      { name: "Ahrefs / Semrush", type: "SEO" },
      { name: "Vercel / WP Engine", type: "Hosting" }
    ]
  },
  {
    id: "saas",
    title: "Micro-SaaS",
    article: "Micro-SaaS focuses on solving a very specific, narrow problem for a specific target audience, usually built and operated by a solo founder or small team. By avoiding feature bloat and keeping operational costs low, founders can reach profitability with just a few dozen customers. The goal is to build recurring revenue through a subscription model, providing a software tool that saves users time or makes them money.",
    advantages: ["Recurring revenue", "High valuation multiples", "Scalable without proportional effort", "Location independent"],
    risks: ["High technical barrier", "Marketing & distribution is hard", "Churn rates can destroy profitability", "Platform risks (if built on APIs)"],
    steps: ["Identify Niche Problem", "Validate Before Building", "Develop MVP", "Onboard First 10 Beta Users", "Optimize Pricing & Scale"],
    revenueExamples: [
      { amount: "$5,000/mo", desc: "Niche compliance tool (50 users @ $100/mo)" },
      { amount: "$25,000/mo", desc: "Shopify app for inventory (1000 users @ $25/mo)" }
    ],
    tools: [
      { name: "Vercel", type: "Hosting" },
      { name: "Supabase / Firebase", type: "Backend" },
      { name: "Stripe", type: "Payments" }
    ]
  },
  {
    id: "b2b-lead-gen",
    title: "High-Ticket B2B Lead Generation",
    article: "This agency model involves finding qualified leads and booking meetings for businesses that sell high-priced products or services. You act as the outbound acquisition engine, typically using cold email and LinkedIn outreach. Setup requires purchasing domains, warming up email accounts, and scraping data. You charge a retainer plus a performance fee per booked meeting or closed deal.",
    advantages: ["High cash flow quickly", "Low software costs", "Scalable via hiring", "Irresistible offer to clients"],
    risks: ["Deliverability issues with email", "Client churn if leads don't close", "Highly competitive"],
    steps: ["Define ICP (Ideal Customer Profile)", "Infrastructure Setup (Email domains)", "Data Scraping & Enrichment", "Copywriting & Campaign Launch", "Sales Closing (for your agency)"],
    revenueExamples: [
      { amount: "$10,000/mo", desc: "4 Retainers @ $2.5k each" },
      { amount: "$30,000/mo", desc: "Base + Commission on closed deals" }
    ],
    tools: [
      { name: "Instantly / Smartlead", type: "Email Sending" },
      { name: "Apollo.io", type: "Data Sourcing" },
      { name: "Make.com", type: "Automation" }
    ]
  },
  {
    id: "content-creator",
    title: "Niche Content Creation & Community",
    article: "Building an audience around a specific topic through newsletters, YouTube, or podcasting, and monetizing through sponsorships, digital products, and paid communities. This model requires a massive commitment to consistency and quality. The true value lies in owning the attention and trust of a loyal demographic, which can then be directed to various monetization streams.",
    advantages: ["You own the audience", "Multiple monetization paths", "High personal brand leverage", "High profit margins"],
    risks: ["Burnout from content treadmill", "Platform dependency (YouTube/X)", "Takes a long time to build momentum"],
    steps: ["Choose Primary Platform", "Develop Content Pillars", "Publish Consistently (100 days minimum)", "Capture Emails (Newsletter)", "Monetize via Sponsorships/Community"],
    revenueExamples: [
      { amount: "$8,000/mo", desc: "Newsletter (Paid sponsorships + 100 premium subs)" },
      { amount: "$20,000/mo", desc: "YouTube Channel (Adsense + Course Sales)" }
    ],
    tools: [
      { name: "Beehiiv / ConvertKit", type: "Newsletter" },
      { name: "Circle / Skool", type: "Community" },
      { name: "Figma / Canva", type: "Design" }
    ]
  }
];
