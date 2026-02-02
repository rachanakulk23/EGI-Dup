import type { MarketingContent } from "@/types/cms";

export const fallbackContent: MarketingContent = {
  site: {
    logo: {
      url: "/logo-white.png",
      alt: "Envisify logo",
    },
    navLinks: [
      { label: "Solutions", href: "/#solutions" },
      { label: "Education", href: "/education" },
      { label: "Insights", href: "/insights" },
      { label: "About", href: "/about" },
      { label: "Contact", href: "/contact" },
    ],
    primaryCta: {
      label: "Log in",
      href: "/auth/login",
    },
    secondaryCta: {
      label: "Book a Meeting",
      href: "/contact",
    },
    footer: {
      solutions: [
        "Cultural Intelligence Platform",
        "Audience Narrative Studio",
        "Activation Pods",
      ],
      company: ["About", "Careers", "Press"],
      newsletterText: "Monthly insights on culture, performance, and inclusive innovation.",
    },
  },
  shared: {
    services: [
      {
        title: "Cultural Insights",
        description:
          "Authentically connect with Gen-Z, Millenials, Gen Alpha, LGBTQ+ and Latinx demographics.",
        image: { url: "/solutions-cultural-insights.png", alt: "Cultural insights" },
      },
      {
        title: "Research & Strategy",
        description:
          "Blend data-driven insights with traditional market research tactics for strategic market penetration in the U.S. and LATAM.",
        image: { url: "/solution-research-strategy.png", alt: "Research and strategy" },
      },
      {
        title: "Data-Driven Marketing",
        description:
          "Leverage customized data sets to connect authentically with audiences across age, gender, language and culture.",
        image: { url: "/data-driven-marketing.png", alt: "Data-driven marketing" },
      },
    ],
    platformHighlights: [
      {
        title: "Explainable AI Orchestration",
        description:
          "Transparent cultural models show the why behind every recommendation so teams can confidently act on AI output.",
        iconKey: "radar",
      },
      {
        title: "Scenario Planning",
        description:
          "Adaptive simulations map shifting sentiment and purchasing power, helping you prioritize the moments that matter.",
        iconKey: "chartLine",
      },
      {
        title: "Human-Led Validation",
        description:
          "Ethnographers and strategists add lived-context, pressure testing automation with grounded cultural nuance.",
        iconKey: "users",
      },
      {
        title: "Unified Collaboration Layer",
        description:
          "Workflows, annotations, and feedback loops bring cross-functional teams into a single truth source.",
        iconKey: "messagesSquare",
      },
    ],
    differentiators: [
      {
        title: "Signals to Decisions",
        description:
          "Always-on intelligence stitched across 400+ multicultural communities and verticals.",
        iconKey: "sparkles",
      },
      {
        title: "Adaptive Taxonomies",
        description:
          "Dynamic identity frameworks keep pace with language, values, and symbols in motion.",
        iconKey: "layers",
      },
      {
        title: "Measurable Impact",
        description:
          "From incremental sales to brand love, trace impact across every activation.",
        iconKey: "barChart3",
      },
      {
        title: "Trusted Governance",
        description:
          "Guardrails, compliance, and consent-centered data design as the default for scale.",
        iconKey: "brainCircuit",
      },
    ],
    insightCards: [
      {
        title: "Designing Resonance: The Anatomy of Inclusive Campaigns",
        image: {
          url: "https://images.unsplash.com/photo-1523741543316-beb7fc7023d8?auto=format&fit=crop&w=1200&q=80",
          alt: "Inclusive campaigns discussion",
        },
      },
      {
        title: "What Gen Alpha Expects from Brand Trust",
        image: {
          url: "https://images.unsplash.com/photo-1606092195730-5d7b9af1efc5?q=80&w=1170&auto=format&fit=crop",
          alt: "Gen Alpha brand trust",
        },
      },
      {
        title: "Converting Cultural Curiosity into Commerce",
        image: {
          url: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80",
          alt: "Cultural commerce",
        },
      },
      {
        title: "Beyond Translation: Operating in Multilingual Markets",
        image: {
          url: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=1200&q=80",
          alt: "Multilingual markets",
        },
      },
    ],
    blogPosts: [
      {
        _id: "blog-resonance",
        title: "Designing Resonance in a 24/7 Culture Cycle",
        slug: "designing-resonance-in-culture",
        excerpt: "How cultural telemetry and lightweight experimentation are reshaping how creative teams plan campaigns.",
        tag: "Strategies",
        coverImage: {
          url: "https://images.unsplash.com/photo-1523741543316-beb7fc7023d8?auto=format&fit=crop&w=1200&q=80",
          alt: "Resonant creative workshop",
        },
        publishedAt: "2024-04-01",
        readingTime: "5 min read",
        content: [
          {
            _type: "block",
            style: "normal",
            children: [
              {
                text: "Culture cycles no longer move in seasons—they move in seconds. Teams who build resonance do it by pairing explainable AI with community expertise so they can sense a shift before it peaks.",
              },
            ],
          },
          {
            _type: "block",
            style: "normal",
            children: [
              {
                text: "Inside Envisify we stitch 3.2B signals with human validation to understand why an idea matters. That framing powers briefs, creative adjustments, and measurement loops that feel as alive as the communities they serve.",
              },
            ],
          },
        ],
      },
      {
        _id: "blog-trust",
        title: "Building Trust With Gen Alpha Decision Makers",
        slug: "building-trust-with-gen-alpha",
        excerpt: "Gen Alpha expects brands to show receipts—not just promises. Here’s how our partners are earning durable trust.",
        tag: "Research",
        coverImage: {
          url: "https://images.unsplash.com/photo-1606092195730-5d7b9af1efc5?q=80&w=1170&auto=format&fit=crop",
          alt: "Gen Alpha lifestyle imagery",
        },
        publishedAt: "2024-03-21",
        readingTime: "4 min read",
        content: [
          {
            _type: "block",
            style: "normal",
            children: [
              {
                text: "For Gen Alpha, transparency is the baseline and participatory storytelling is the differentiator. They expect collaborative creation, not broadcast messaging.",
              },
            ],
          },
          {
            _type: "block",
            style: "normal",
            children: [
              {
                text: "Brands that open their creative pipelines—inviting Gen Alpha to remix prompts or co-design drops—see up to 2.4x higher save rates on Envisify dashboards.",
              },
            ],
          },
        ],
      },
      {
        _id: "blog-commerce",
        title: "Converting Cultural Curiosity Into Commerce",
        slug: "converting-cultural-curiosity",
        excerpt: "Curiosity turns to conversion when teams choreograph every touchpoint with precision and empathy.",
        tag: "Playbooks",
        coverImage: {
          url: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80",
          alt: "Creators collaborating on set",
        },
        publishedAt: "2024-02-15",
        readingTime: "6 min read",
        content: [
          {
            _type: "block",
            style: "normal",
            children: [
              {
                text: "Curiosity is a moment; commerce is a series of respectful follow-ups. When brands align merchandising, community management, and paid retargeting with the same cultural POV, curiosity becomes loyalty.",
              },
            ],
          },
          {
            _type: "block",
            style: "normal",
            children: [
              {
                text: "We outline the telemetry your team should monitor, how to brief creators, and the paid strategies that extend the halo of a breakout moment.",
              },
            ],
          },
        ],
      },
    ],
  },
  home: {
    hero: {
      badge: "AI Cultural Intelligence",
      title: "Audience intelligence designed for the speed of culture.",
      description:
        "Decode identities, motivations, and moments with explainable AI plus lived expertise. Build inclusive journeys that feel personal, relevant, and measurable from day one.",
      primaryCta: {
        label: "Launch the Platform",
        href: "/dashboard",
      },
      secondaryCta: {
        label: "Watch Product Walkthrough",
        href: "#product-walkthrough",
      },
      backgroundVideo: "EGI_720p.webm",
    },
    metrics: [
      {
        value: "3.2B+",
        label: "Culture-first data signals processed each year",
      },
      {
        value: "180",
        label: "Markets activated with nuanced localization",
      },
      {
        value: "12x",
        label: "Average lift in audience resonance for partner campaigns",
      },
    ],
  },
  about: {
    heroTitle: "About Us",
    heroVideo: "EGI_720p.webm",
    overlayTitle: "About Us",
    teamSectionTitle: "Envisify Global Intelligence Team",
    teamMembers: [
      {
        name: "Natasha Pongonis",
        title: "CEO, Co-founder",
        image: { url: "/natasha-pongonis.png", alt: "Natasha Pongonis" },
        ctaLabel: "Read More",
        ctaHref: "https://www.linkedin.com/in/natashapongonis ",
      },
      {
        name: "Roland Medrano",
        title: "CIO, Co-founder",
        image: { url: "/roland-medrano.png", alt: "Roland Medrano" },
        ctaLabel: "Read More",
        ctaHref: "https://www.linkedin.com/in/rolandmedrano/ ",
      },
      {
        name: "Ali Snedden, Ph.D",
        title: "Data Science Advisor",
        image: { url: "/ali-snedden.png", alt: "Ali Snedden" },
        ctaLabel: "Read More",
        ctaHref: "https://www.linkedin.com/in/ali-snedden/",
      },
    ],
    aboutTitle: "About Envisify",
    aboutSubtitle:
      "At Envisify Global Intelligence, we want to make the world more connected. By recognizing culture as a demographic and leveraging AI-powered technology, we help make real-time informed decisions that connect businesses and global audiences.",
    aboutBody:
      "We make it simple by offering an on-demand cloud-based platform. Our AI-powered cultural intelligence and data-driven marketing solutions help businesses identify new market opportunities, drive innovation, and improve talent acquisition.",
    highlightTitle: "Business intelligence that is intelligent",
    highlightBody:
      "We offer AI-powered cultural intelligence and marketing solutions so your business can identify opportunities, drive innovation, and improve talent acquisition with confidence.",
    highlightImage: { url: "/faces.png", alt: "Community faces collage" },
  },
  contact: {
    heroTitle: "Ready to Connect?",
    heroSubtitle: "Tell us about your goals and let’s shape a culturally fluent strategy together.",
    heroVideo: "EGI_720p.webm",
  },
  education: {
    heroTitle: "Education & Training",
    heroSubtitle: "Empower your team to drive success with cultural competence and AI knowledge.",
    heroVideo: "EGI_720p.webm",
    overview: {
      title: "Solution Overview",
      description:
        "Our training programs empower your team to navigate the always evolving business world:",
      items: [
        "AI Fundamentals: Understand the basics of AI and its applications in business.",
        "Generative AI: Explore the latest advancements in AI and how to leverage them.",
        "Cultural Intelligence: Develop the ability to work effectively across cultures.",
        "AI and Cultural Intelligence Integration: Combine AI and cultural competence for maximum impact.",
      ],
    },
    benefits: {
      title: "Benefits of Our Training",
      items: [
        "Increased employee engagement and a culture of learning.",
        "Enhanced decision-making through a data-driven mindset.",
        "Improved customer satisfaction for diverse audiences.",
        "Competitive advantage with teams who stay ahead of change.",
      ],
    },
    training: {
      title: "Training Solutions Tailored for Your Business",
      items: [
        "In-person workshops led by expert facilitators.",
        "Virtual training for convenient and accessible learning.",
        "Customized programs addressing your unique challenges.",
        "Speaking engagements for conferences, workshops, or ERG events.",
      ],
      ctaLabel: "Sign up →",
      ctaHref: "/contact",
    },
    callout: {
      highlight: "Wondering how to integrate Artificial Intelligence and Cultural competence into your organization?",
      body: "Our tailored sessions provide the foundational knowledge needed to understand AI, its impact on your industry, and how to adapt recruitment strategies for Gen-Z and diverse candidates.",
    },
    rightBullets: [
      "Learn how AI, Gen AI, and ML work for business applications.",
      "Discover ways to blend human expertise with the power of AI.",
      "Break down the jargon and equip your team with practical insights.",
      "Best practices, tactics, and tips for prompt engineering.",
      "Adopt a data-driven approach to understand customer behavior.",
      "What cultural intelligence is and why it matters today.",
      "Leverage cultural competence for employee retention and customer acquisition.",
    ],
  },
  insights: {
    heroTitle: "Cultural Insights",
    heroSubtitle: "Tap into your markets and leverage the power of cultural intelligence.",
    heroVideo: "EGI_720p.webm",
    overview: {
      title: "Solution Overview",
      description:
        "We align with your goals and provide insights to help you create culturally relevant content so audiences feel genuinely seen.",
      items: [
        "Connect authentically with Gen Z, Millennials, Gen Alpha, LGBTQ+, and Latinx communities.",
        "Navigate cultural nuances with confidence across every channel.",
        "Use Envisify as your cultural compass for fast-moving markets.",
      ],
      ctaLabel: "Sign up →",
      ctaHref: "/auth/signup",
    },
    beforeCampaign: {
      title: "BEFORE: Pre-Campaign Insights and Planning",
      items: [
        "Discover your Ideal Customer Profile—language, culture, age, and needs.",
        "Identify consumer motivations to plan messaging.",
        "Tap into cultural trend reporting to implement in your campaign.",
        "Outline anticipated ROI across channels.",
        "Receive expert cultural content recommendations.",
      ],
    },
    duringCampaign: {
      title: "DURING: Real-time Campaign Monitoring and Optimization",
      items: [
        "Track performance in real time with transparent dashboards.",
        "Share clear and concise visualizations for every stakeholder.",
        "Activate guided strategy adjustments as signals change.",
        "Unlock A/B testing recommendations to keep momentum.",
      ],
    },
    afterCampaign: {
      title: "AFTER: Post-Campaign Analysis and Evaluation",
      items: [
        "Evaluate campaign effectiveness with multi-touch telemetry.",
        "Analyze data to highlight standout performance.",
        "Capture key findings plus influencer identification.",
        "Spot emerging cultural trends that inform future growth.",
      ],
    },
    rightBullets: [
      "Real-time performance tracking and data analysis.",
      "Clear and concise data visualizations.",
      "Guidance on strategy adjustments.",
      "Prompt A/B testing recommendations across channels.",
    ],
    ctaLabel: "Sign up →",
    ctaHref: "/auth/signup",
  },
};
