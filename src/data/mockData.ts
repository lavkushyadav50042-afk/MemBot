// =============================================
// MEMBOT AI X — MOCK DATA
// =============================================

export const mockCustomers = [
  {
    id: 'c1',
    name: 'Sarah Chen',
    email: 'sarah.chen@techcorp.io',
    phone: '+1 (415) 555-0182',
    company: 'TechCorp Inc.',
    role: 'Product Manager',
    avatar: 'SC',
    avatarColor: '#6C47FF',
    timezone: 'PST (UTC-8)',
    language: 'English',
    joined: '2024-01-15',
    lastSeen: '2 minutes ago',
    status: 'online',
    tags: ['VIP', 'Premium', 'Developer'],
    health: 92,
    sentiment: 'happy',
    conversations: 47,
    memories: 128,
    interests: ['AI/ML', 'Product Strategy', 'UX Design', 'SaaS Tools'],
    goals: ['Launch Q3 product', 'Reduce churn by 20%', 'Expand to EU market'],
    devices: ['MacBook Pro', 'iPhone 15 Pro', 'iPad Air'],
    preferredContact: 'Email',
    communicationStyle: 'Direct and concise',
    favoriteProducts: ['ChatGPT Plus', 'Notion', 'Linear', 'Figma'],
    previousIssues: ['Onboarding confusion', 'API rate limits'],
    aiNotes: 'Sarah prefers data-driven conversations. Always include metrics. She gets frustrated with vague answers.',
    importantDates: [
      { label: 'Birthday', date: 'March 15' },
      { label: 'Company Anniversary', date: 'Jan 20, 2024' },
    ],
  },
  {
    id: 'c2',
    name: 'Marcus Johnson',
    email: 'marcus.j@startuplab.co',
    phone: '+1 (628) 555-0139',
    company: 'StartupLab',
    role: 'CEO & Founder',
    avatar: 'MJ',
    avatarColor: '#00D4FF',
    timezone: 'EST (UTC-5)',
    language: 'English',
    joined: '2023-11-08',
    lastSeen: '1 hour ago',
    status: 'away',
    tags: ['Enterprise', 'VIP', 'Loyal Customer'],
    health: 87,
    sentiment: 'excited',
    conversations: 83,
    memories: 214,
    interests: ['Startups', 'Venture Capital', 'Growth Hacking', 'Leadership'],
    goals: ['Raise Series A', 'Hit 1M ARR', 'Build remote team'],
    devices: ['Dell XPS 15', 'Samsung Galaxy S24'],
    preferredContact: 'Slack',
    communicationStyle: 'Energetic and visionary',
    favoriteProducts: ['Stripe', 'HubSpot', 'Slack', 'Zoom'],
    previousIssues: ['Billing confusion', 'Team seat limits'],
    aiNotes: 'Marcus loves big-picture conversations. Keep him excited about the roadmap.',
    importantDates: [
      { label: 'Company Launch', date: 'Nov 8, 2023' },
    ],
  },
  {
    id: 'c3',
    name: 'Aisha Patel',
    email: 'aisha.patel@designstudio.com',
    phone: '+44 20 7946 0200',
    company: 'Design Studio Ltd',
    role: 'UX Director',
    avatar: 'AP',
    avatarColor: '#00E5A0',
    timezone: 'GMT (UTC+0)',
    language: 'English',
    joined: '2024-03-22',
    lastSeen: '3 hours ago',
    status: 'offline',
    tags: ['Developer', 'Bug Reporter', 'High Priority'],
    health: 74,
    sentiment: 'neutral',
    conversations: 29,
    memories: 89,
    interests: ['Design Systems', 'Accessibility', 'Motion Design', 'Typography'],
    goals: ['Launch design system', 'Improve accessibility scores', 'Hire 3 designers'],
    devices: ['MacBook Air M3', 'iPhone 14'],
    preferredContact: 'Email',
    communicationStyle: 'Detail-oriented and thoughtful',
    favoriteProducts: ['Figma', 'Adobe Creative Suite', 'Miro', 'Zeplin'],
    previousIssues: ['Export formatting', 'Color accuracy'],
    aiNotes: 'Aisha is very detail-oriented. She notices inconsistencies quickly. Focus on precision.',
    importantDates: [
      { label: 'Design Sprint', date: 'July 15' },
    ],
  },
  {
    id: 'c4',
    name: 'David Kim',
    email: 'david.kim@enterprise.com',
    phone: '+82 2 1234 5678',
    company: 'Enterprise Solutions',
    role: 'CTO',
    avatar: 'DK',
    avatarColor: '#FFB800',
    timezone: 'KST (UTC+9)',
    language: 'English / Korean',
    joined: '2023-08-05',
    lastSeen: '30 minutes ago',
    status: 'online',
    tags: ['Enterprise', 'Returning Customer', 'Premium'],
    health: 95,
    sentiment: 'happy',
    conversations: 156,
    memories: 342,
    interests: ['Cloud Architecture', 'Security', 'DevOps', 'AI Integration'],
    goals: ['Migrate to cloud', 'Achieve SOC 2 compliance', 'Reduce infra costs by 30%'],
    devices: ['ThinkPad X1', 'Samsung Galaxy Z Fold', 'iPad Pro'],
    preferredContact: 'Video Call',
    communicationStyle: 'Technical and systematic',
    favoriteProducts: ['AWS', 'Terraform', 'Datadog', 'PagerDuty'],
    previousIssues: ['SLA questions', 'Compliance docs'],
    aiNotes: 'David is technically deep. Always provide implementation details and code examples.',
    importantDates: [
      { label: 'Contract Renewal', date: 'Aug 5, 2025' },
    ],
  },
  {
    id: 'c5',
    name: 'Emma Wilson',
    email: 'emma.w@freelance.io',
    phone: '+1 (312) 555-0247',
    company: 'Freelance',
    role: 'Independent Consultant',
    avatar: 'EW',
    avatarColor: '#FF4D6D',
    timezone: 'CST (UTC-6)',
    language: 'English / French',
    joined: '2024-06-01',
    lastSeen: '5 days ago',
    status: 'offline',
    tags: ['Student', 'Returning Customer'],
    health: 61,
    sentiment: 'curious',
    conversations: 12,
    memories: 41,
    interests: ['Content Marketing', 'SEO', 'Social Media', 'Copywriting'],
    goals: ['Build client base', 'Launch course', 'Passive income'],
    devices: ['MacBook Pro', 'iPhone 13'],
    preferredContact: 'Email',
    communicationStyle: 'Casual and friendly',
    favoriteProducts: ['Canva', 'Buffer', 'ConvertKit', 'Ahrefs'],
    previousIssues: ['Pricing concerns'],
    aiNotes: 'Emma is budget-conscious. Highlight value and ROI in every conversation.',
    importantDates: [],
  },
];

export const mockConversations = [
  {
    id: 'conv1',
    customerId: 'c1',
    customerName: 'Sarah Chen',
    customerAvatar: 'SC',
    avatarColor: '#6C47FF',
    title: 'Q3 Product Launch Strategy',
    preview: 'I need help planning the go-to-market strategy for our new AI feature...',
    timestamp: '2 minutes ago',
    date: '2026-06-29',
    messages: 24,
    status: 'active',
    folder: 'Product',
    labels: ['Important', 'Follow-up'],
    pinned: true,
    sentiment: 'positive',
  },
  {
    id: 'conv2',
    customerId: 'c2',
    customerName: 'Marcus Johnson',
    customerAvatar: 'MJ',
    avatarColor: '#00D4FF',
    title: 'Series A Fundraising Prep',
    preview: 'We\'re preparing our pitch deck and need your help with the narrative...',
    timestamp: '1 hour ago',
    date: '2026-06-29',
    messages: 38,
    status: 'active',
    folder: 'Business',
    labels: ['VIP'],
    pinned: true,
    sentiment: 'positive',
  },
  {
    id: 'conv3',
    customerId: 'c4',
    customerName: 'David Kim',
    customerAvatar: 'DK',
    avatarColor: '#FFB800',
    title: 'Cloud Migration Architecture',
    preview: 'I\'m planning to migrate our monolith to microservices on AWS...',
    timestamp: '3 hours ago',
    date: '2026-06-28',
    messages: 67,
    status: 'resolved',
    folder: 'Technical',
    labels: ['Resolved'],
    pinned: false,
    sentiment: 'neutral',
  },
  {
    id: 'conv4',
    customerId: 'c3',
    customerName: 'Aisha Patel',
    customerAvatar: 'AP',
    avatarColor: '#00E5A0',
    title: 'Design System Documentation',
    preview: 'Can you help me structure the component documentation for our team?',
    timestamp: '5 hours ago',
    date: '2026-06-28',
    messages: 19,
    status: 'active',
    folder: 'Design',
    labels: ['In Progress'],
    pinned: false,
    sentiment: 'neutral',
  },
  {
    id: 'conv5',
    customerId: 'c5',
    customerName: 'Emma Wilson',
    customerAvatar: 'EW',
    avatarColor: '#FF4D6D',
    title: 'Content Calendar Planning',
    preview: 'I want to create a 3-month content calendar for my consulting business...',
    timestamp: '2 days ago',
    date: '2026-06-27',
    messages: 11,
    status: 'resolved',
    folder: 'Marketing',
    labels: [],
    pinned: false,
    sentiment: 'positive',
  },
  {
    id: 'conv6',
    customerId: 'c1',
    customerName: 'Sarah Chen',
    customerAvatar: 'SC',
    avatarColor: '#6C47FF',
    title: 'User Retention Analysis',
    preview: 'Our 30-day retention dropped from 68% to 54%. Let\'s dig into the data...',
    timestamp: '3 days ago',
    date: '2026-06-26',
    messages: 43,
    status: 'resolved',
    folder: 'Product',
    labels: ['Data Analysis'],
    pinned: false,
    sentiment: 'negative',
  },
];

export const mockChatMessages = [
  {
    id: 'm1',
    role: 'user',
    content: 'Hey! I need help planning the go-to-market strategy for our new AI feature. We\'re launching in 6 weeks and I\'m feeling overwhelmed.',
    timestamp: '10:23 AM',
    bookmarked: false,
    pinned: false,
  },
  {
    id: 'm2',
    role: 'assistant',
    content: `I completely understand the pressure of a 6-week launch! Based on your history with the Q2 feature rollout, here's what worked well for you and what I'd recommend adapting:

## 🚀 6-Week Go-to-Market Framework

**Week 1-2: Foundation**
- Finalize ICP (Ideal Customer Profile) — your top segment was mid-market SaaS companies
- Prepare messaging that resonates with technical decision-makers (like your buyer persona: CTOs + PMs)
- Set up tracking: activation, adoption, and retention metrics

**Week 3-4: Pre-launch Momentum**
- Beta access for your top 20 power users (Sarah, you mentioned David Kim & Marcus Johnson love early access)
- Collect testimonials and use-case videos
- Warm up your email list with teaser content

**Week 5-6: Launch Week**
- Product Hunt launch (Tuesday or Wednesday for best traffic)
- PR push to your media contacts
- Coordinated social push + demo videos

> 💡 **Memory note:** Last quarter you said your biggest challenge was internal alignment. Consider a pre-launch all-hands to get everyone on the same page.

What's the AI feature focused on? I can tailor this framework more specifically.`,
    timestamp: '10:24 AM',
    bookmarked: true,
    pinned: false,
  },
  {
    id: 'm3',
    role: 'user',
    content: 'It\'s an AI-powered churn prediction model. It analyzes usage patterns and sends proactive alerts to CSMs when a customer shows churn signals.',
    timestamp: '10:26 AM',
    bookmarked: false,
    pinned: false,
  },
  {
    id: 'm4',
    role: 'assistant',
    content: `Ooh, this is a **powerful** product — churn prediction is a massive pain point. Given your customer base in SaaS, this should resonate strongly.

Here's a tailored angle:

### Positioning Strategy

**Primary Message:** *"Stop churn before it happens — know which customers need attention 30 days before they leave."*

**Target Personas:**
1. **VP of Customer Success** — wants early warning systems
2. **CFO** — cares about NRR and revenue retention
3. **CEO** — growth = acquisition + retention

### Proof Points to Gather Before Launch
- Average days of warning before churn signal (the earlier, the better the story)
- % of churns prevented in beta
- Time saved for CSMs per week

### Competitor Differentiation
- Gainsight: Enterprise, complex, expensive
- ChurnZero: Mid-market, but not AI-native
- **Your position:** AI-first, real-time signals, dead simple UX

Want me to help draft the launch email sequence or the Product Hunt description?`,
    timestamp: '10:27 AM',
    bookmarked: false,
    pinned: true,
  },
  {
    id: 'm5',
    role: 'user',
    content: 'Yes! Draft a launch email for our existing customers. Keep it exciting but professional.',
    timestamp: '10:29 AM',
    bookmarked: false,
    pinned: false,
  },
  {
    id: 'm6',
    role: 'assistant',
    content: `Here's a launch email template, crafted for your tone (direct, data-driven, no fluff):

---

**Subject:** We built something you've been waiting for 👀

Hi [First Name],

You've told us the hardest part of customer success isn't solving problems — it's **knowing which problems are coming**.

So we built it.

**Introducing Churn Radar** — TechCorp's AI churn prediction engine.

Here's what it does:
- 🔍 Analyzes 50+ usage signals in real-time
- 🚨 Alerts your CSM team 30 days before a customer shows churn intent
- 📊 Gives you a playbook for each at-risk customer

In our beta, teams using Churn Radar **prevented 73% of predicted churns**.

As one of our most valued customers, you get **early access starting July 15th**.

[**→ Reserve Your Spot**]

Questions? Just reply — I read every email.

Sarah Chen
Product Manager, TechCorp

---

> 💡 **Personalization tip:** For your VIP accounts (like David Kim at Enterprise Solutions), I'd recommend sending a personalized version with their specific usage data included.

Want me to draft the VIP variant next?`,
    timestamp: '10:31 AM',
    bookmarked: true,
    pinned: false,
  },
];

export const mockMemories = [
  {
    id: 'mem1',
    customerId: 'c1',
    category: 'Preferences',
    icon: '🎯',
    color: '#6C47FF',
    items: [
      { label: 'Communication Style', value: 'Direct, data-driven, concise', confidence: 98 },
      { label: 'Meeting Preference', value: 'Async first, video calls for strategy', confidence: 94 },
      { label: 'Response Format', value: 'Bullet points with metrics', confidence: 91 },
    ],
  },
  {
    id: 'mem2',
    customerId: 'c1',
    category: 'Professional Goals',
    icon: '🚀',
    color: '#00D4FF',
    items: [
      { label: 'Q3 Objective', value: 'Launch churn prediction feature', confidence: 99 },
      { label: 'Metric Focus', value: 'Reduce churn by 20%', confidence: 97 },
      { label: 'Growth Target', value: 'EU market expansion by Q4', confidence: 88 },
    ],
  },
  {
    id: 'mem3',
    customerId: 'c1',
    category: 'Interests',
    icon: '💡',
    color: '#00E5A0',
    items: [
      { label: 'Primary Interest', value: 'AI/ML product applications', confidence: 96 },
      { label: 'Side Interest', value: 'UX research and design thinking', confidence: 89 },
      { label: 'Learning', value: 'Currently reading "The Mom Test"', confidence: 76 },
    ],
  },
  {
    id: 'mem4',
    customerId: 'c1',
    category: 'Pain Points',
    icon: '⚠️',
    color: '#FFB800',
    items: [
      { label: 'Main Frustration', value: 'Internal alignment and buy-in', confidence: 95 },
      { label: 'Tool Friction', value: 'API rate limits in prod environment', confidence: 87 },
      { label: 'Team Challenge', value: 'Engineering bandwidth constraints', confidence: 82 },
    ],
  },
  {
    id: 'mem5',
    customerId: 'c1',
    category: 'Favorite Products',
    icon: '⭐',
    color: '#FF4D6D',
    items: [
      { label: 'Productivity', value: 'Notion + Linear combo', confidence: 93 },
      { label: 'Communication', value: 'Slack (heavy user, 200+ DMs/day)', confidence: 91 },
      { label: 'Design', value: 'Figma for all design work', confidence: 88 },
    ],
  },
];

export const mockTimelineEvents = [
  {
    id: 't1',
    customerId: 'c1',
    type: 'conversation',
    icon: '💬',
    color: '#6C47FF',
    title: 'Q3 Product Launch Strategy',
    description: 'Discussed go-to-market plan for AI churn prediction feature. Created email templates and positioning doc.',
    date: 'Today, 10:23 AM',
    sentiment: 'positive',
    aiSummary: 'High-value conversation. Customer is motivated and focused. Strong product-market fit discussed.',
  },
  {
    id: 't2',
    customerId: 'c1',
    type: 'milestone',
    icon: '🎉',
    color: '#00E5A0',
    title: 'Reached 100 Conversations Milestone',
    description: 'Sarah has now had 100 conversations with MemBot. Engagement is consistently high.',
    date: 'Yesterday, 3:15 PM',
    sentiment: 'positive',
    aiSummary: null,
  },
  {
    id: 't3',
    customerId: 'c1',
    type: 'support',
    icon: '🔧',
    color: '#FFB800',
    title: 'API Rate Limit Issue Resolved',
    description: 'Customer reported hitting rate limits in production. Resolved by upgrading to Enterprise plan.',
    date: 'Jun 26, 9:00 AM',
    sentiment: 'neutral',
    aiSummary: 'Pain point resolved. Customer upgraded plan — revenue opportunity captured.',
  },
  {
    id: 't4',
    customerId: 'c1',
    type: 'purchase',
    icon: '💳',
    color: '#00D4FF',
    title: 'Upgraded to Enterprise Plan',
    description: 'Upgraded from Pro ($99/mo) to Enterprise ($499/mo). Annual commitment.',
    date: 'Jun 26, 11:30 AM',
    sentiment: 'positive',
    aiSummary: null,
  },
  {
    id: 't5',
    customerId: 'c1',
    type: 'feature_request',
    icon: '🌟',
    color: '#FF4D6D',
    title: 'Feature Request: Bulk Export',
    description: 'Requested ability to bulk export conversation memories as CSV for her analytics team.',
    date: 'Jun 25, 2:00 PM',
    sentiment: 'neutral',
    aiSummary: 'High-priority feature request. Affects enterprise use case. Add to product roadmap.',
  },
  {
    id: 't6',
    customerId: 'c1',
    type: 'mood_change',
    icon: '😊',
    color: '#00E5A0',
    title: 'Sentiment Shifted Positive',
    description: 'After resolving the API issue, customer mood shifted from frustrated to satisfied.',
    date: 'Jun 26, 12:00 PM',
    sentiment: 'positive',
    aiSummary: 'Sentiment recovery detected. Issue resolution was effective.',
  },
];

export const mockAnalytics = {
  overview: {
    totalConversations: 3842,
    activeCustomers: 1247,
    avgMemoryScore: 94.2,
    customerSatisfaction: 4.8,
    retentionRate: 91.3,
    memoryEvents: 28490,
  },
  conversationsTrend: [
    { month: 'Jan', value: 320 },
    { month: 'Feb', value: 480 },
    { month: 'Mar', value: 420 },
    { month: 'Apr', value: 650 },
    { month: 'May', value: 890 },
    { month: 'Jun', value: 1082 },
  ],
  customerHealth: [
    { name: 'Excellent (90-100)', value: 45, color: '#00E5A0' },
    { name: 'Good (70-89)', value: 32, color: '#6C47FF' },
    { name: 'At Risk (50-69)', value: 15, color: '#FFB800' },
    { name: 'Critical (<50)', value: 8, color: '#FF4D6D' },
  ],
  emotionDistribution: [
    { name: 'Happy', value: 38, color: '#00E5A0' },
    { name: 'Excited', value: 22, color: '#6C47FF' },
    { name: 'Neutral', value: 18, color: '#8A8AB0' },
    { name: 'Curious', value: 12, color: '#00D4FF' },
    { name: 'Frustrated', value: 7, color: '#FFB800' },
    { name: 'Angry', value: 3, color: '#FF4D6D' },
  ],
  weeklyActivity: [
    { day: 'Mon', conversations: 142, memories: 890 },
    { day: 'Tue', conversations: 198, memories: 1240 },
    { day: 'Wed', conversations: 167, memories: 1050 },
    { day: 'Thu', conversations: 223, memories: 1390 },
    { day: 'Fri', conversations: 189, memories: 1180 },
    { day: 'Sat', conversations: 87, memories: 540 },
    { day: 'Sun', conversations: 64, memories: 400 },
  ],
  memoryGrowth: [
    { week: 'W1', memories: 4200 },
    { week: 'W2', memories: 7800 },
    { week: 'W3', memories: 12400 },
    { week: 'W4', memories: 18900 },
    { week: 'W5', memories: 22100 },
    { week: 'W6', memories: 28490 },
  ],
  satisfactionTrend: [
    { month: 'Jan', score: 4.1 },
    { month: 'Feb', score: 4.3 },
    { month: 'Mar', score: 4.2 },
    { month: 'Apr', score: 4.5 },
    { month: 'May', score: 4.7 },
    { month: 'Jun', score: 4.8 },
  ],
};

export const mockEmotions = {
  weekly: [
    { day: 'Mon', happy: 45, neutral: 30, excited: 15, frustrated: 7, angry: 3 },
    { day: 'Tue', happy: 52, neutral: 22, excited: 18, frustrated: 5, angry: 3 },
    { day: 'Wed', happy: 38, neutral: 35, excited: 12, frustrated: 10, angry: 5 },
    { day: 'Thu', happy: 61, neutral: 20, excited: 14, frustrated: 4, angry: 1 },
    { day: 'Fri', happy: 55, neutral: 25, excited: 16, frustrated: 3, angry: 1 },
    { day: 'Sat', happy: 48, neutral: 32, excited: 13, frustrated: 5, angry: 2 },
    { day: 'Sun', happy: 42, neutral: 38, excited: 11, frustrated: 7, angry: 2 },
  ],
  monthly: [
    { month: 'Jan', happy: 42, neutral: 28, excited: 16, frustrated: 10, angry: 4 },
    { month: 'Feb', happy: 46, neutral: 26, excited: 18, frustrated: 8, angry: 2 },
    { month: 'Mar', happy: 44, neutral: 30, excited: 14, frustrated: 9, angry: 3 },
    { month: 'Apr', happy: 51, neutral: 24, excited: 17, frustrated: 6, angry: 2 },
    { month: 'May', happy: 55, neutral: 22, excited: 16, frustrated: 5, angry: 2 },
    { month: 'Jun', happy: 58, neutral: 20, excited: 14, frustrated: 6, angry: 2 },
  ],
};

export const mockNotifications = [
  {
    id: 'n1',
    type: 'follow_up',
    icon: '🔔',
    color: '#6C47FF',
    title: 'Follow-up needed',
    message: 'Sarah Chen\'s conversation from 3 days ago has no resolution. Consider reaching out.',
    time: '5 min ago',
    read: false,
  },
  {
    id: 'n2',
    type: 'ai_suggestion',
    icon: '🧠',
    color: '#00D4FF',
    title: 'AI Insight: Churn Risk Detected',
    message: 'Emma Wilson shows 3 early churn signals: decreased activity, missed check-ins, pricing concerns.',
    time: '23 min ago',
    read: false,
  },
  {
    id: 'n3',
    type: 'memory_update',
    icon: '💾',
    color: '#00E5A0',
    title: 'Memory Updated',
    message: 'David Kim\'s profile updated with 12 new memory entries from yesterday\'s conversation.',
    time: '1 hour ago',
    read: false,
  },
  {
    id: 'n4',
    type: 'customer_activity',
    icon: '👤',
    color: '#FFB800',
    title: 'Customer Activity Spike',
    message: 'Marcus Johnson has opened 8 conversations this week — unusually high activity.',
    time: '2 hours ago',
    read: true,
  },
  {
    id: 'n5',
    type: 'new_conversation',
    icon: '💬',
    color: '#FF4D6D',
    title: 'New Conversation Started',
    message: 'Aisha Patel started a new conversation: "Design System Documentation"',
    time: '3 hours ago',
    read: true,
  },
  {
    id: 'n6',
    type: 'team_mention',
    icon: '👥',
    color: '#6C47FF',
    title: 'Team Mention',
    message: 'Alex Taylor mentioned you in a note on David Kim\'s profile.',
    time: '4 hours ago',
    read: true,
  },
];

export const mockAISuggestions = [
  {
    id: 's1',
    type: 'reply',
    icon: '💬',
    color: '#6C47FF',
    customer: 'Sarah Chen',
    title: 'Suggested Reply',
    content: 'Based on Sarah\'s focus on churn prevention, suggest sharing your case study on how Intercom reduced churn by 34% using predictive analytics.',
    confidence: 94,
    action: 'Use Suggestion',
  },
  {
    id: 's2',
    type: 'followup',
    icon: '📅',
    color: '#00D4FF',
    customer: 'Marcus Johnson',
    title: 'Schedule Follow-up',
    content: 'Marcus has been quiet for 5 days after his pitch deck request. High probability he\'d appreciate a check-in about his Series A progress.',
    confidence: 87,
    action: 'Schedule',
  },
  {
    id: 's3',
    type: 'product',
    icon: '🎁',
    color: '#00E5A0',
    customer: 'David Kim',
    title: 'Product Recommendation',
    content: 'David is struggling with SOC 2 compliance. Your Enterprise Security Add-on ($199/mo) directly addresses all his stated pain points.',
    confidence: 91,
    action: 'Send Offer',
  },
  {
    id: 's4',
    type: 'learning',
    icon: '📚',
    color: '#FFB800',
    customer: 'Aisha Patel',
    title: 'Learning Resource',
    content: 'Aisha mentioned she\'s building a design system. Share the "Design System Handbook" — it aligns perfectly with her current goals.',
    confidence: 82,
    action: 'Share Resource',
  },
  {
    id: 's5',
    type: 'risk',
    icon: '⚠️',
    color: '#FF4D6D',
    customer: 'Emma Wilson',
    title: 'Churn Risk Alert',
    content: 'Emma shows 3 churn indicators: 14-day inactivity, unresolved billing concern, reduced session frequency.',
    confidence: 78,
    action: 'Take Action',
  },
];

export const mockTeamMembers = [
  { id: 'tm1', name: 'Alex Taylor', role: 'Customer Success', avatar: 'AT', color: '#6C47FF', status: 'online', conversations: 34 },
  { id: 'tm2', name: 'Jordan Lee', role: 'Support Engineer', avatar: 'JL', color: '#00D4FF', status: 'online', conversations: 28 },
  { id: 'tm3', name: 'Riley Morgan', role: 'Account Manager', avatar: 'RM', color: '#00E5A0', status: 'away', conversations: 19 },
  { id: 'tm4', name: 'Casey Brown', role: 'Sales', avatar: 'CB', color: '#FFB800', status: 'offline', conversations: 42 },
];

export const mockKnowledgeBase = [
  {
    id: 'kb1',
    category: 'Getting Started',
    icon: '🚀',
    color: '#6C47FF',
    articles: 12,
    popular: true,
    items: [
      { title: 'Quick Start Guide', views: 2840, helpful: 96 },
      { title: 'Setting Up Your First Customer Profile', views: 1920, helpful: 94 },
      { title: 'Understanding AI Memory', views: 1640, helpful: 91 },
    ],
  },
  {
    id: 'kb2',
    category: 'Memory Management',
    icon: '🧠',
    color: '#00D4FF',
    articles: 8,
    popular: true,
    items: [
      { title: 'How Memory Confidence Scores Work', views: 3210, helpful: 98 },
      { title: 'Editing & Correcting Memories', views: 1480, helpful: 89 },
      { title: 'Memory Tags & Categories', views: 1120, helpful: 87 },
    ],
  },
  {
    id: 'kb3',
    category: 'Analytics',
    icon: '📊',
    color: '#00E5A0',
    articles: 6,
    popular: false,
    items: [
      { title: 'Reading Your Dashboard', views: 980, helpful: 92 },
      { title: 'Customer Health Score Explained', views: 870, helpful: 90 },
      { title: 'Emotion Analytics Guide', views: 740, helpful: 88 },
    ],
  },
  {
    id: 'kb4',
    category: 'Integrations',
    icon: '🔌',
    color: '#FFB800',
    articles: 15,
    popular: false,
    items: [
      { title: 'Slack Integration', views: 2100, helpful: 95 },
      { title: 'HubSpot CRM Sync', views: 1890, helpful: 93 },
      { title: 'Zapier Workflows', views: 1420, helpful: 87 },
    ],
  },
];

export const mockFiles = [
  { id: 'f1', name: 'Q3_Strategy.pdf', type: 'pdf', size: '2.4 MB', customer: 'Sarah Chen', uploaded: '2 hours ago', extracted: 'Product roadmap, 3 key objectives, team allocation' },
  { id: 'f2', name: 'Brand_Assets.zip', type: 'zip', size: '48 MB', customer: 'Aisha Patel', uploaded: '1 day ago', extracted: 'Logo files, color palette, typography guide' },
  { id: 'f3', name: 'Revenue_Model.xlsx', type: 'excel', size: '890 KB', customer: 'Marcus Johnson', uploaded: '2 days ago', extracted: '5-year projection, unit economics, investor metrics' },
  { id: 'f4', name: 'Architecture_Diagram.png', type: 'image', size: '3.1 MB', customer: 'David Kim', uploaded: '3 days ago', extracted: 'AWS infrastructure, 4 microservices, Redis cache layer' },
  { id: 'f5', name: 'Portfolio.mp4', type: 'video', size: '124 MB', customer: 'Emma Wilson', uploaded: '5 days ago', extracted: 'Case studies: 3 brands, marketing campaigns, results' },
];

export const mockCommandPaletteItems = [
  { id: 'cp1', type: 'page', icon: '🏠', label: 'Dashboard', path: '/dashboard' },
  { id: 'cp2', type: 'page', icon: '💬', label: 'AI Chat', path: '/chat' },
  { id: 'cp3', type: 'page', icon: '🧠', label: 'Memory Dashboard', path: '/memory' },
  { id: 'cp4', type: 'page', icon: '📊', label: 'Analytics', path: '/analytics' },
  { id: 'cp5', type: 'page', icon: '👤', label: 'Customer Profile', path: '/profile/c1' },
  { id: 'cp6', type: 'page', icon: '😊', label: 'Emotion Dashboard', path: '/emotions' },
  { id: 'cp7', type: 'page', icon: '🔔', label: 'Notifications', path: '/notifications' },
  { id: 'cp8', type: 'page', icon: '⚙️', label: 'Settings', path: '/settings' },
  { id: 'cp9', type: 'customer', icon: '👤', label: 'Sarah Chen', path: '/profile/c1' },
  { id: 'cp10', type: 'customer', icon: '👤', label: 'Marcus Johnson', path: '/profile/c2' },
  { id: 'cp11', type: 'customer', icon: '👤', label: 'David Kim', path: '/profile/c4' },
  { id: 'cp12', type: 'action', icon: '✨', label: 'New Conversation', path: '/chat' },
  { id: 'cp13', type: 'action', icon: '🔍', label: 'Smart Search', path: '/search' },
];
