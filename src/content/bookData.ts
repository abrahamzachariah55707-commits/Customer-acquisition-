/**
 * SALES COPY, CHAPTERS, TOOLKIT, AUDIENCE, AUTHOR & FAQ CONTENT
 * -------------------------------------------------------------------------
 * Centralized content file for CUSTOMER ACQUISITION by Abraham Zachariah.
 */

export interface ProblemPoint {
  number: string;
  title: string;
  description: string;
}

export interface SolutionPillar {
  number: string;
  title: string;
  description: string;
}

export interface ChapterItem {
  number: number;
  stage: "foundation" | "channels" | "conversion";
  stageLabel: string;
  title: string;
  summary: string;
}

export interface BenefitItem {
  number: string;
  title: string;
  description: string;
}

export interface ToolkitItem {
  number: string;
  title: string;
  formatLabel: string;
  description: string;
}

export interface AudienceItem {
  title: string;
  description: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const HERO_COPY = {
  eyebrow: "THE PRACTICAL GUIDE TO BUSINESS GROWTH",
  headline:
    "Stop Struggling to Find Customers. Start Building a Business That Attracts Them.",
  paragraphs: [
    "Having a great product or service is only the beginning. The real challenge is getting the right people to discover your business, trust what you offer and choose to buy from you.",
    "CUSTOMER ACQUISITION: Attract, Convert & Retain Profitable Customers is a practical guide that shows you how to identify your ideal customers, attract their attention, turn enquiries into sales and build relationships that keep them coming back.",
    "Whether you're starting a business or trying to grow an existing one, discover practical strategies to make your marketing more intentional and your approach to winning customers more effective.",
  ],
  primaryCta: "GET YOUR COPY NOW",
  secondaryCta: "EXPLORE WHAT'S INSIDE",
  supportingLine:
    "Practical strategies. Actionable resources. A 30-day plan to help you put what you learn into practice.",
  audienceNote:
    "FOR SMALL BUSINESS OWNERS, ENTREPRENEURS, FREELANCERS AND SERVICE PROVIDERS.",
};

export const PROBLEM_COPY = {
  kicker:
    "THE CHALLENGE ISN'T ALWAYS WHAT YOU SELL. IT'S HOW YOU GET PEOPLE TO BUY IT.",
  headline: "You Have a Business. But Where Are the Customers?",
  intro:
    "You put time, money and effort into building your business. You have products to sell or services worth paying for. Yet, getting people to notice your business, trust your offer and actually make a purchase can feel like an entirely different challenge.",
  leadIn: "Perhaps some of these situations sound familiar:",
  points: [
    {
      number: "01",
      title: "You're Posting, But Hardly Anyone Is Buying.",
      description:
        "You create social media posts, share your products and promote your services, but the enquiries and sales aren't coming as consistently as you expected.",
    },
    {
      number: "02",
      title: "People Show Interest, Then Disappear.",
      description:
        "Someone asks about your price, requests more information or promises to get back to you. Then suddenly, the conversation goes silent.",
    },
    {
      number: "03",
      title: "You're Not Sure Who Your Real Customers Are.",
      description:
        "You're trying to reach everyone, but your marketing isn't connecting with the people who genuinely need and can afford what you offer.",
    },
    {
      number: "04",
      title: "You're Depending Too Much on Random Referrals.",
      description:
        "Some customers come through recommendations, but you don't have a reliable approach for attracting new people beyond word-of-mouth.",
    },
    {
      number: "05",
      title: "You're Spending Money on Marketing Without a Clear Strategy.",
      description:
        "You boost posts, try different promotional methods and experiment with advertising, but you're not always sure what's working or how to improve your results.",
    },
    {
      number: "06",
      title: "Customers Buy Once and Never Return.",
      description:
        "You work hard to win a customer, complete the transaction and move on to finding another one, without a clear strategy for building lasting customer relationships.",
    },
  ] as ProblemPoint[],
  truthHeadline:
    "The Truth Is, Having Something Valuable to Sell Is Only Part of Building a Successful Business.",
  truthParagraphs: [
    "People cannot buy from a business they don't know exists. And discovering your business doesn't automatically mean they'll trust you or choose to buy from you.",
    "Customer acquisition requires more than occasional promotions, random social media posts or waiting for someone to recommend your business.",
    "It requires understanding your customers, communicating your value, reaching the right audience and developing a process that turns interest into sales.",
    "And without a clear approach, you may keep putting effort into your business without making meaningful progress in attracting and retaining customers.",
  ],
  closingLine: "It's time to approach customer acquisition differently.",
  ctaLabel: "DISCOVER HOW TO GET MORE CUSTOMERS",
};

export const SOLUTION_COPY = {
  kicker: "THERE IS A BETTER WAY TO ATTRACT, WIN AND RETAIN CUSTOMERS.",
  headline: "Stop Guessing. Start Building a Smarter Customer Acquisition Strategy.",
  introParagraphs: [
    "Imagine knowing who your ideal customers are, where to find them, how to communicate your value and what to do to turn their interest into actual purchases.",
    "That's what a more strategic approach to customer acquisition can help you achieve.",
    "Introducing CUSTOMER ACQUISITION: Attract, Convert & Retain Profitable Customers — a practical guide created to help small business owners, entrepreneurs, freelancers and service providers understand how to attract the right customers and build stronger customer relationships.",
    "Instead of jumping from one marketing trend to another, this guide helps you understand the different stages of winning customers and how they work together.",
  ],
  pillars: [
    {
      number: "01",
      title: "DISCOVER HOW TO ATTRACT THE RIGHT PEOPLE",
      description:
        "Learn how to identify your ideal customers, understand their needs and position your business so the people most likely to buy can recognise the value you offer.",
    },
    {
      number: "02",
      title: "BUILD TRUST BEFORE ASKING FOR THE SALE",
      description:
        "Understand how to make your business more credible, communicate your offers effectively and give potential customers stronger reasons to choose you.",
    },
    {
      number: "03",
      title: "TURN ATTENTION INTO ACTUAL SALES",
      description:
        "Explore practical approaches to handling enquiries, communicating with prospects, addressing objections and converting interested people into paying customers.",
    },
    {
      number: "04",
      title: "USE THE RIGHT CHANNELS TO REACH MORE PEOPLE",
      description:
        "Discover how to approach WhatsApp Business, Instagram, Facebook, content marketing, SEO, email marketing, referrals and paid advertising as part of your customer acquisition strategy.",
    },
    {
      number: "05",
      title: "KEEP CUSTOMERS COMING BACK",
      description:
        "Learn why customer relationships shouldn't end after the first purchase and how to encourage customer satisfaction, loyalty and repeat business.",
    },
    {
      number: "06",
      title: "PUT EVERYTHING INTO ACTION",
      description:
        "Go beyond reading about marketing strategies. Use the practical worksheets, templates, trackers and 30-day action plan included in the guide to organise your efforts and apply what you learn.",
    },
  ] as SolutionPillar[],
  summaryHeadline: "ONE GUIDE. A CLEARER APPROACH TO WINNING CUSTOMERS.",
  summaryParagraphs: [
    "Whether you're launching a new business or trying to improve an existing one, CUSTOMER ACQUISITION gives you a structured starting point for understanding how to find customers, earn their trust, generate sales and build lasting relationships.",
    "You don't need to master everything overnight. Start with the fundamentals, apply the strategies that make sense for your business and improve as you learn.",
    "Your business needs more than a good product. It needs a clear way to reach the people who will buy it.",
    "Start building that approach today.",
  ],
  ctaLabel: "GET YOUR COPY NOW",
};

export const CURRICULUM_COPY = {
  kicker: "14 PRACTICAL CHAPTERS. ONE CLEARER APPROACH TO WINNING CUSTOMERS.",
  headline:
    "Everything You Need to Understand About Attracting, Converting and Retaining Customers.",
  introParagraphs: [
    "Getting customers isn't a single activity. It's a process that involves understanding people, earning their trust, communicating value, generating interest and turning that interest into sales.",
    "That's why CUSTOMER ACQUISITION takes you through the important stages of building a customer acquisition strategy.",
  ],
  leadIn: "Here's what you'll discover inside:",
  closingLine:
    "Don't just learn about getting customers. Understand the process behind attracting, winning and retaining them.",
  ctaLabel: "GET YOUR COPY NOW",
};

export const CHAPTERS_DATA: ChapterItem[] = [
  {
    number: 1,
    stage: "foundation",
    stageLabel: "Foundation",
    title: "Understanding the Customer Acquisition Problem",
    summary:
      "Understand why attracting customers is one of the biggest challenges businesses face and what it takes to approach the problem strategically.",
  },
  {
    number: 2,
    stage: "foundation",
    stageLabel: "Foundation",
    title: "Identifying Your Ideal Customers",
    summary:
      "Learn how to identify the people most likely to need, value and purchase your products or services.",
  },
  {
    number: 3,
    stage: "foundation",
    stageLabel: "Foundation",
    title: "Building a Business People Can Trust",
    summary:
      "Discover how credibility, consistency and a strong business presence influence customers' buying decisions.",
  },
  {
    number: 4,
    stage: "foundation",
    stageLabel: "Foundation",
    title: "Creating an Attractive Business Offer",
    summary:
      "Learn how to communicate the value of what you sell and create offers that make potential customers want to take action.",
  },
  {
    number: 5,
    stage: "channels",
    stageLabel: "Acquisition Channels",
    title: "Using WhatsApp Business to Attract Customers",
    summary:
      "Explore how to use WhatsApp Business to showcase your offerings, communicate with prospects and build customer relationships.",
  },
  {
    number: 6,
    stage: "channels",
    stageLabel: "Acquisition Channels",
    title: "Using Instagram and Facebook to Attract Customers",
    summary:
      "Understand how to use social media strategically to increase visibility, connect with potential buyers and generate enquiries.",
  },
  {
    number: 7,
    stage: "channels",
    stageLabel: "Acquisition Channels",
    title: "Content Marketing and SEO",
    summary:
      "Discover how valuable content and search engine optimisation can help potential customers find your business.",
  },
  {
    number: 8,
    stage: "channels",
    stageLabel: "Acquisition Channels",
    title: "Email Marketing",
    summary:
      "Learn how to build an email audience, nurture relationships and communicate with potential customers beyond social media.",
  },
  {
    number: 9,
    stage: "channels",
    stageLabel: "Acquisition Channels",
    title: "Referral Marketing and Word-of-Mouth",
    summary:
      "Understand how satisfied customers can become a valuable source of new business through recommendations and referrals.",
  },
  {
    number: 10,
    stage: "channels",
    stageLabel: "Acquisition Channels",
    title: "Paid Advertising",
    summary:
      "Explore how paid advertising works and how to approach campaigns with clearer objectives, better targeting and more intentional spending.",
  },
  {
    number: 11,
    stage: "conversion",
    stageLabel: "Conversion & System",
    title: "Turning Leads into Paying Customers",
    summary:
      "Learn how to handle enquiries, communicate with prospects, address objections and guide interested people towards making a purchase.",
  },
  {
    number: 12,
    stage: "conversion",
    stageLabel: "Conversion & System",
    title: "Customer Retention",
    summary:
      "Discover why keeping existing customers matters and how to encourage repeat purchases and stronger customer relationships.",
  },
  {
    number: 13,
    stage: "conversion",
    stageLabel: "Conversion & System",
    title: "Building a Customer Acquisition System",
    summary:
      "Bring your marketing and sales activities together into a more organised and repeatable process.",
  },
  {
    number: 14,
    stage: "conversion",
    stageLabel: "Conversion & System",
    title: "The 30-Day Customer Acquisition Action Plan",
    summary:
      "Turn what you've learned into practical action with a structured plan to help you begin improving your customer acquisition efforts.",
  },
];

export const BENEFITS_COPY = {
  kicker: "MORE THAN KNOWING WHAT TO DO. UNDERSTANDING HOW TO DO IT.",
  headline:
    "Give Your Business a More Structured Approach to Finding and Winning Customers.",
  introParagraphs: [
    "The right knowledge can change how you approach marketing, sales and customer relationships.",
    "With CUSTOMER ACQUISITION, you'll develop a clearer understanding of the activities that help businesses attract potential buyers and turn them into paying customers.",
  ],
  leadIn: "Here's what this guide can help you work towards:",
  cards: [
    {
      number: "01",
      title: "Understand Who You're Selling To",
      description:
        "Stop treating everyone as your potential customer. Learn to identify and understand the people your business is best positioned to serve.",
    },
    {
      number: "02",
      title: "Communicate Your Value More Clearly",
      description:
        "Understand how to present your products and services in ways that help potential customers recognise their value.",
    },
    {
      number: "03",
      title: "Improve Your Marketing Approach",
      description:
        "Explore different customer acquisition channels and understand how to use them more strategically.",
    },
    {
      number: "04",
      title: "Generate More Meaningful Enquiries",
      description:
        "Learn how to attract people who have a genuine interest in what your business offers.",
    },
    {
      number: "05",
      title: "Become More Effective at Converting Prospects",
      description:
        "Develop a better understanding of how to handle enquiries, address concerns and guide potential customers towards purchasing.",
    },
    {
      number: "06",
      title: "Build Stronger Customer Relationships",
      description:
        "Learn why customer relationships matter beyond the first transaction and how to encourage customers to return.",
    },
    {
      number: "07",
      title: "Take Action With Greater Clarity",
      description:
        "Use the practical resources and 30-day action plan to organise your activities and put your knowledge into practice.",
    },
  ] as BenefitItem[],
  closingNote:
    "Your business doesn't have to depend entirely on guesswork. A better understanding of customer acquisition gives you a stronger foundation for making informed marketing and sales decisions.",
  ctaLabel: "START LEARNING TODAY",
};

export const TOOLKIT_COPY = {
  kicker: "KNOWLEDGE IS IMPORTANT. IMPLEMENTATION IS WHERE IT BECOMES USEFUL.",
  headline: "Don't Just Read the Strategies. Put Them to Work.",
  introParagraphs: [
    "Understanding customer acquisition is one thing. Applying what you've learned to your actual business is another.",
    "That's why CUSTOMER ACQUISITION includes a practical resource toolkit designed to help you organise your ideas, plan your activities, track your progress and make better decisions.",
  ],
  leadIn: "Here's what you'll have access to:",
  resources: [
    {
      number: "01",
      title: "Ideal Customer Profile Worksheet",
      formatLabel: "Worksheet",
      description:
        "Identify your target audience, understand their needs and develop a clearer picture of the people you want to reach.",
    },
    {
      number: "02",
      title: "Business Offer Builder",
      formatLabel: "Framework",
      description:
        "Organise your product or service information and communicate the value of your offer more effectively.",
    },
    {
      number: "03",
      title: "30-Day Content Planner",
      formatLabel: "Planner",
      description:
        "Plan your content activities with greater structure instead of wondering what to post every day.",
    },
    {
      number: "04",
      title: "Lead and Enquiry Tracker",
      formatLabel: "Tracker",
      description:
        "Keep track of potential customers, their enquiries, follow-ups and progress towards making a purchase.",
    },
    {
      number: "05",
      title: "Customer Communication Templates",
      formatLabel: "Templates",
      description:
        "Use practical communication examples to improve how you interact with potential and existing customers.",
    },
    {
      number: "06",
      title: "Customer Feedback Form",
      formatLabel: "Template",
      description:
        "Gather useful feedback to better understand customer experiences and identify areas for improvement.",
    },
    {
      number: "07",
      title: "Customer Acquisition Performance Dashboard",
      formatLabel: "Dashboard",
      description:
        "Monitor important customer acquisition activities and review how your marketing and sales efforts are performing.",
    },
    {
      number: "08",
      title: "Weekly Business Review Sheet",
      formatLabel: "Review Sheet",
      description:
        "Evaluate your progress, identify challenges and determine what needs attention in the coming week.",
    },
    {
      number: "09",
      title: "Final Implementation Checklist",
      formatLabel: "Checklist",
      description:
        "Keep track of important actions as you apply the strategies covered in the book.",
    },
  ] as ToolkitItem[],
  actionPlanHighlight: {
    kicker: "PLUS: YOUR 30-DAY CUSTOMER ACQUISITION ACTION PLAN",
    title: "You don't have to figure out where to begin after finishing the book.",
    paragraphs: [
      "The 30-day action plan gives you a structured starting point for putting your learning into practice, one step at a time.",
      "Everything is designed to help you move from understanding customer acquisition to taking practical action in your business.",
    ],
    ctaLabel: "GET THE COMPLETE GUIDE",
  },
};

export const AUDIENCE_COPY = {
  kicker:
    "WHETHER YOU'RE JUST STARTING OR ALREADY RUNNING A BUSINESS, CUSTOMER ACQUISITION MATTERS.",
  headline:
    "This Guide Was Created for People Who Want to Build Businesses That Attract Customers.",
  introParagraphs: [
    "You don't need to run a large company to benefit from understanding customer acquisition.",
    "Whether you're selling physical products, offering professional services or building a business from the ground up, knowing how to find and win customers is an essential part of business growth.",
  ],
  leadIn: "CUSTOMER ACQUISITION is particularly useful for:",
  groups: [
    {
      title: "SMALL BUSINESS OWNERS",
      description:
        "If you already have a business but struggle to attract consistent customers, this guide can help you understand how to improve your marketing and sales approach.",
    },
    {
      title: "ENTREPRENEURS",
      description:
        "If you're building a business and want to understand how to identify your market, attract buyers and develop customer relationships, this guide provides a practical starting point.",
    },
    {
      title: "ONLINE VENDORS",
      description:
        "If you sell products through social media, WhatsApp or other online channels, discover ways to improve your visibility, generate enquiries and convert potential buyers.",
    },
    {
      title: "FREELANCERS",
      description:
        "If you sell your skills and expertise, learn how to identify potential clients, communicate your value and turn opportunities into paying projects.",
    },
    {
      title: "SERVICE PROVIDERS",
      description:
        "Whether you offer consulting, professional services or specialised solutions, understand how to attract people who need what you provide.",
    },
    {
      title: "ASPIRING BUSINESS OWNERS",
      description:
        "If you're planning to start a business, build an understanding of customer acquisition before investing your time and resources.",
    },
  ] as AudienceItem[],
  closingHeadline:
    "YOUR BUSINESS MODEL MAY BE DIFFERENT. BUT THE NEED FOR CUSTOMERS IS THE SAME.",
  closingNote:
    "If your goal is to attract the right people, win their trust and build stronger customer relationships, this guide is a valuable resource to have.",
  ctaLabel: "GET YOUR COPY TODAY",
};

export const AUTHOR_COPY = {
  kicker: "MEET THE AUTHOR",
  name: "Abraham Zachariah",
  roleLabel: "Author of CUSTOMER ACQUISITION",
  biographyParagraphs: [
    "Abraham Zachariah is the author of CUSTOMER ACQUISITION: Attract, Convert & Retain Profitable Customers.",
    "Through this guide, he aims to make practical customer acquisition knowledge more accessible to small business owners, entrepreneurs, freelancers and service providers.",
    "His focus is helping readers better understand the process of attracting potential customers, communicating business value, converting interest into sales and building lasting customer relationships.",
    "CUSTOMER ACQUISITION reflects his interest in business growth, practical marketing strategies and the importance of building businesses around the people they serve.",
  ],
};

export const FAQ_COPY = {
  kicker: "HAVE QUESTIONS BEFORE GETTING YOUR COPY?",
  headline: "Frequently Asked Questions",
  intro: "Here are answers to some common questions about CUSTOMER ACQUISITION.",
};

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: "faq-1",
    question: "What is CUSTOMER ACQUISITION about?",
    answer:
      "CUSTOMER ACQUISITION is a practical business guide that explores how to identify ideal customers, attract potential buyers, build trust, convert enquiries into sales and retain existing customers.",
  },
  {
    id: "faq-2",
    question: "Who is this book for?",
    answer:
      "It is designed for small business owners, entrepreneurs, online vendors, freelancers, service providers and aspiring business owners.",
  },
  {
    id: "faq-3",
    question: "Is this book suitable for beginners?",
    answer:
      "Yes. The guide explains customer acquisition concepts in a practical and accessible way, making it useful for beginners as well as people who already operate businesses.",
  },
  {
    id: "faq-4",
    question: "What format is the book?",
    answer: "The book is provided as a digital PDF e-book.",
  },
  {
    id: "faq-5",
    question: "How will I receive my e-book after payment?",
    answer:
      "The e-book is delivered digitally through Selar after successful payment. Follow the delivery instructions provided after your purchase.",
  },
  {
    id: "faq-6",
    question: "Can I read the book on my phone?",
    answer:
      "Yes. You can read the PDF on a smartphone, tablet, laptop or desktop using a compatible PDF reader.",
  },
  {
    id: "faq-7",
    question: "Is this book relevant to businesses outside Nigeria?",
    answer:
      "Yes. The guide covers general customer acquisition principles and marketing strategies that can be adapted by businesses in different countries and markets.",
  },
  {
    id: "faq-8",
    question: "What practical resources are included?",
    answer:
      "The book includes worksheets, templates, trackers, planning resources, a performance dashboard, an implementation checklist and a 30-day action plan.",
  },
  {
    id: "faq-9",
    question: "Will this book guarantee that I get more customers?",
    answer:
      "No book can guarantee business results. Your outcomes will depend on your business, market, implementation and consistency. The guide provides knowledge and practical strategies to help you improve your approach.",
  },
];

export const FINAL_PURCHASE_COPY = {
  kicker: "YOUR NEXT STEP TOWARDS A STRONGER CUSTOMER ACQUISITION STRATEGY STARTS HERE.",
  headline: "Stop Leaving Customer Acquisition to Chance.",
  paragraphs: [
    "You now know how important it is to attract the right customers, earn their trust and turn their interest into sales.",
    "The next step is learning how to approach the process more strategically.",
    "With CUSTOMER ACQUISITION: Attract, Convert & Retain Profitable Customers, you'll get a practical guide covering the essential stages of finding customers, winning their business and building relationships that encourage them to return.",
    "You'll also get practical worksheets, templates, tracking tools and a 30-day action plan to help you put what you learn into practice.",
    "Whether you're starting from scratch or looking to improve an existing business, this is an opportunity to develop a better understanding of how customer acquisition works.",
    "Your business has something to offer. Learn how to put it in front of the people who need it.",
  ],
  subheadline: "GET YOUR COPY OF CUSTOMER ACQUISITION TODAY.",
  closingLine:
    "Start learning. Start applying. Start building a more intentional approach to attracting and retaining customers.",
  ctaLabel: "BUY NOW",
  trustLine: "Digital PDF E-book | Instant access after successful payment through Selar.",
  authorLine: "Author: Abraham Zachariah.",
};
