export const mockBuyerProfiles = [
  {
    id: "buyer-1",
    firstName: "David",
    lastName: "Rodriguez",
    title: "Managing Partner",
    company: "Growth Capital",
    location: "San Francisco, CA",
    profileImage: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&h=150",
    backgroundImage: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=240",
    budgetMin: 5000000,
    budgetMax: 25000000,
    industries: ["Technology", "SaaS", "B2B Services"],
    experience: 12,
    dealsCompleted: 15,
    bio: "Focused on acquiring profitable SaaS and tech services companies with proven market traction. I provide strategic support and resources to help businesses scale to the next level.",
    averageDealSize: 8500000,
    responseTime: "< 24h",
    verified: true,
    dealStructure: {
      cashComponent: "70-85%",
      sellerFinancing: "Flexible",
      transitionSupport: "3-12 months"
    },
    recentTransactions: [
      { name: "CloudSync Solutions", type: "SaaS", amount: 12000000, year: 2023 },
      { name: "DataFlow Analytics", type: "B2B Tech", amount: 8500000, year: 2023 },
      { name: "MedTech Innovations", type: "Healthcare", amount: 15000000, year: 2022 }
    ]
  },
  {
    id: "buyer-2",
    firstName: "Michael",
    lastName: "Chen",
    title: "CEO",
    company: "Chen Ventures",
    location: "Austin, TX",
    profileImage: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&h=150",
    backgroundImage: "https://images.unsplash.com/photo-1556761175-b413da4baf72?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=240",
    budgetMin: 1000000,
    budgetMax: 10000000,
    industries: ["E-commerce", "Retail", "Consumer Services"],
    experience: 8,
    dealsCompleted: 12,
    bio: "Specialized in consumer-facing businesses with strong brand recognition and growth potential. I focus on operational improvements and digital transformation.",
    averageDealSize: 4200000,
    responseTime: "< 12h",
    verified: true,
    dealStructure: {
      cashComponent: "60-75%",
      sellerFinancing: "Preferred",
      transitionSupport: "6-18 months"
    },
    recentTransactions: [
      { name: "Urban Coffee Co.", type: "Retail", amount: 3200000, year: 2023 },
      { name: "Fitness Plus", type: "Consumer Services", amount: 5800000, year: 2023 }
    ]
  },
  {
    id: "buyer-3",
    firstName: "Sarah",
    lastName: "Johnson",
    title: "Investment Director",
    company: "Prime Capital Partners",
    location: "New York, NY",
    profileImage: "https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&h=150",
    backgroundImage: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=240",
    budgetMin: 10000000,
    budgetMax: 50000000,
    industries: ["Manufacturing", "Industrial", "Healthcare"],
    experience: 15,
    dealsCompleted: 22,
    bio: "Experienced in large-scale manufacturing and industrial acquisitions. I focus on businesses with established operations and expansion opportunities.",
    averageDealSize: 18500000,
    responseTime: "< 48h",
    verified: true,
    dealStructure: {
      cashComponent: "80-90%",
      sellerFinancing: "Limited",
      transitionSupport: "3-6 months"
    },
    recentTransactions: [
      { name: "Advanced Materials Inc.", type: "Manufacturing", amount: 24000000, year: 2023 },
      { name: "Precision Parts Ltd.", type: "Industrial", amount: 16500000, year: 2022 }
    ]
  }
];

export const mockDealData = {
  id: "deal-1",
  businessName: "TechFlow Solutions",
  buyerName: "David Rodriguez",
  sellerId: "seller-1",
  buyerId: "buyer-1",
  currentStage: "due_diligence",
  progress: 65,
  startDate: "2023-12-15",
  timeline: [
    { stage: "introduction", completed: true, title: "Initial Match & Introduction", description: "Matched profiles and established initial contact" },
    { stage: "nda", completed: true, title: "NDA & Preliminary Information", description: "Signed confidentiality agreement and shared basic business metrics" },
    { stage: "due_diligence", completed: false, current: true, title: "Due Diligence", description: "Comprehensive review of financial and operational data" },
    { stage: "valuation", completed: false, title: "Valuation & Offer", description: "Business valuation and formal offer presentation" },
    { stage: "negotiation", completed: false, title: "Contract Negotiation", description: "Terms negotiation and agreement finalization" },
    { stage: "closing", completed: false, title: "Closing", description: "Final signatures and deal completion" }
  ],
  documents: [
    { name: "Financial_Statements_2023.pdf", type: "pdf", size: "2.4MB", status: "verified", analyzed: true },
    { name: "Revenue_Analysis_Q1-Q4.xlsx", type: "excel", size: "1.8MB", status: "processing", analyzed: false }
  ],
  aiInsights: [
    { type: "positive", message: "Revenue growth of 23% YoY with consistent monthly increases" },
    { type: "warning", message: "Customer concentration: Top 3 clients represent 45% of revenue" },
    { type: "positive", message: "Strong profit margins averaging 28% across all quarters" }
  ],
  messages: [
    {
      id: "msg-1",
      sender: "buyer",
      senderName: "David Rodriguez",
      message: "Thanks for sharing the financial documents. The AI analysis looks promising. I'd like to schedule a call to discuss the customer concentration concern and potential mitigation strategies.",
      timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 hours ago
      profileImage: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=40&h=40"
    },
    {
      id: "msg-2",
      sender: "seller",
      senderName: "You",
      message: "Absolutely! I'm available tomorrow afternoon or Thursday morning. We've actually been working on diversifying our client base and have signed 3 new mid-size contracts this quarter.",
      timestamp: new Date(Date.now() - 1 * 60 * 60 * 1000), // 1 hour ago
      profileImage: null
    }
  ]
};

export const mockStats = {
  profileViews: 127,
  matches: 18,
  activeDeals: 4,
  completed: 2
};

export const mockRecentActivity = [
  {
    id: "activity-1",
    type: "match",
    title: "New match with David Rodriguez",
    timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000),
    icon: "heart"
  },
  {
    id: "activity-2",
    type: "message",
    title: "Message from Jennifer Adams",
    description: "Interested in scheduling a call to discuss...",
    timestamp: new Date(Date.now() - 5 * 60 * 60 * 1000),
    icon: "message"
  }
];
