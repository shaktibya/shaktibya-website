
export const profile = {
    name: 'Shaktibya Munikar',
    title: 'Social Media Strategist & Digital Marketer',
    location: 'Baluwatar, Kathmandu, Nepal',
    email: 'shaktibyamunikar33@gmail.com',
    phone: '+9779841273783',

    linkedin: 'https://linkedin.com/in/shaktibya-munikar-125196375',
    facebook: 'https://www.facebook.com/shaktibya.munikar.7',
    instagram: 'https://www.instagram.com/shaktibyamunikar/',
    github: 'https://github.com/shaktibya',
    x: 'https://x.com/gusion1979',

    photo: '/profile.jpg.png',

    experience: '1.5 years',
    company: 'MiDas Education',
    role: 'Social Media Marketing Manager'
};

export const services = [
    [
        'Social Media Strategy',
        'Develop thoughtful social media strategies that connect brand goals with audience interests and meaningful engagement.'
    ],
    [
        'Social Media Management',
        'Manage social media accounts, maintain a consistent brand identity, and build an engaging online presence.'
    ],
    [
        'Meta Ads Management',
        'Plan, create, and manage Facebook and Instagram advertising campaigns with a focus on reaching relevant audiences.'
    ],
    [
        'Content Creation',
        'Create engaging social media content, promotional graphics, captions, and marketing copy.'
    ],
    [
        'Facebook & Instagram Marketing',
        'Strengthen brand visibility and audience relationships through platform-focused marketing activities.'
    ],
    [
        'Content Planning & Scheduling',
        'Organize content calendars, plan campaigns, and maintain a consistent publishing schedule.'
    ],
    [
        'Community Management',
        'Build stronger audience relationships through thoughtful communication, timely responses, and engagement.'
    ],
    [
        'Brand Development',
        'Maintain consistent brand messaging, visual identity, and communication across social platforms.'
    ],
    [
        'Campaign Performance Analysis',
        'Monitor campaign performance, understand audience insights, and identify opportunities for improvement.'
    ]
];

export const posts = [
    {
        id: 'content-strategy',
        category: 'Content Strategy',
        title: 'How to Build a Social Media Content Strategy That Works',
        excerpt: 'Learn how to connect your content ideas with audience interests and business objectives.',
        date: '2026-10-15',
        minutes: 5,
        featured: true,
        image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1200&q=80',
        body: [
            [
                'Understand your audience',
                'Start by understanding who you want to reach, what they care about, and what information they are looking for.'
            ],
            [
                'Define your objectives',
                'Give your content a clear purpose, whether that is increasing awareness, encouraging engagement, or supporting business goals.'
            ],
            [
                'Create content pillars',
                'Organize your ideas into a few consistent themes to make content planning easier and your brand more recognizable.'
            ],
            [
                'Measure and improve',
                'Review platform insights regularly to understand what resonates with your audience and improve future content.'
            ]
        ]
    },

    {
        id: 'meta-ads-basics',
        category: 'Meta Ads & Advertising',
        title: 'Meta Ads for Beginners: A Practical Campaign Guide',
        excerpt: 'Understand the essential elements of planning and managing a Facebook or Instagram advertising campaign.',
        date: '2026-10-08',
        minutes: 4,
        image: 'https://images.unsplash.com/photo-1557838923-2985c318be48?auto=format&fit=crop&w=1000&q=80',
        body: [
            [
                'Choose the right objective',
                'Start with a campaign objective that matches the business outcome you want to achieve.'
            ],
            [
                'Understand your audience',
                'Research your target audience so that your campaign message is relevant and useful.'
            ],
            [
                'Create engaging advertisements',
                'Use clear visuals, compelling copy, and creative variations to communicate your message.'
            ],
            [
                'Review campaign performance',
                'Monitor relevant metrics and use the results to make informed improvements.'
            ]
        ]
    },

    {
        id: 'community',
        category: 'Audience Engagement',
        title: 'Why Community Management Matters for Every Brand',
        excerpt: 'Discover how meaningful conversations and consistent responses strengthen a brand online.',
        date: '2026-09-29',
        minutes: 4,
        image: 'https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1000&q=80',
        body: [
            [
                'Respond with purpose',
                'Timely and helpful responses show your audience that their questions and feedback matter.'
            ],
            [
                'Maintain a consistent voice',
                'A clear communication style helps create a recognizable and trustworthy brand experience.'
            ],
            [
                'Learn from your audience',
                'Comments, questions, and feedback can provide useful ideas for future content and improvements.'
            ]
        ]
    },

    {
        id: 'calendar',
        category: 'Content Creation',
        title: 'How to Create a Social Media Content Calendar',
        excerpt: 'A simple approach to organizing content ideas and maintaining a consistent posting schedule.',
        date: '2026-09-18',
        minutes: 3,
        image: 'https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=1000&q=80',
        body: [
            [
                'Organize your content ideas',
                'Group content into themes so that you always have useful ideas ready to develop.'
            ],
            [
                'Plan your publishing schedule',
                'Create a realistic schedule that fits your available resources and audience expectations.'
            ],
            [
                'Stay flexible',
                'Leave room for timely topics, new ideas, and relevant updates instead of following a rigid plan.'
            ]
        ]
    },

    {
        id: 'brand',
        category: 'Brand Building',
        title: 'Building a Consistent Brand Identity on Social Media',
        excerpt: 'Explore how visual identity, tone of voice, and messaging help create brand recognition.',
        date: '2026-09-15',
        minutes: 4,
        image: 'https://images.unsplash.com/photo-1553877520-8474d1d6b9a3?auto=format&fit=crop&w=1000&q=80',
        body: [
            [
                'Develop a recognizable voice',
                'Use a consistent tone that reflects your brand personality across social platforms.'
            ],
            [
                'Create visual consistency',
                'Use a thoughtful combination of colors, typography, and imagery to strengthen brand recognition.'
            ],
            [
                'Keep your messaging aligned',
                'Make sure your communication reflects your brand values and speaks clearly to your audience.'
            ]
        ]
    }
];

// Automatically generate blog categories from posts
export const categories = [
    'All',
    ...new Set(posts.map(post => post.category))
];
