/**
 * ============================================================
 * PRACTICE — Central Content Data Store
 * All static content exported as typed TypeScript constants.
 * ============================================================
 */

// ─── Types ────────────────────────────────────────────────────────────────────

export interface Sector {
  id: string;
  name: string;
  slug: string;
  color: string;
  icon: string;
  description: string;
  extraText?: string;
  points?: string[];
  image: string;
}

export interface Destination {
  id: number;
  title: string;
  description: string;
  image: string;
  stays: string;
  duration: string;
  price: string;
}

export interface BlogPost {
  id: number;
  date: string;
  title: string;
  description: string;
  image: string;
  author: string;
  category: string;
  readTime: string;
}

export interface TeamMember {
  name: string;
  position: string;
  image: string;
  description: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

// ─── Sectors ──────────────────────────────────────────────────────────────────

export const SECTORS: Sector[] = [
  {
    id: 'agriculture',
    name: 'Agriculture',
    slug: 'agriculture',
    color: '#22C55E',
    icon: 'Sprout',
    description:
      'Revolutionizing agriculture with innovative farming practices, we focus on enhancing crop production while promoting environmental sustainability.',
    points: [
      'Advanced farming techniques to increase yield',
      'Sustainable practices for environmental stewardship',
      'Modern irrigation and precision agriculture',
    ],
    image: 'https://images.unsplash.com/photo-1500595046743-cd271d694d30?w=800&q=80',
  },
  {
    id: 'construction',
    name: 'Construction',
    slug: 'construction',
    color: '#F59E0B',
    icon: 'HardHat',
    description:
      'Building the future with state-of-the-art construction techniques and top-tier materials. Our construction services span residential, commercial, and infrastructure development.',
    extraText:
      'We work closely with clients to ensure their vision is brought to life with exceptional quality and precision.',
    image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800&q=80',
  },
  {
    id: 'dairy',
    name: 'Dairy Farm',
    slug: 'dairy',
    color: '#3B82F6',
    icon: 'Milk',
    description:
      'Our dairy farm provides high-quality, fresh dairy products directly from the farm to your table. Committed to sustainability and quality.',
    points: [
      'Fresh milk and dairy products sourced directly from the farm',
      'Strict quality control to maintain nutritional value',
      'Sustainable farming practices to protect the environment',
    ],
    image: 'https://images.unsplash.com/photo-1516467508483-a7212febe31a?w=800&q=80',
  },
  {
    id: 'tourism',
    name: 'Tour & Travel',
    slug: 'tourism',
    color: '#EC4899',
    icon: 'Plane',
    description:
      'Explore a wide range of tour and travel services designed to make your journey more comfortable and memorable.',
    points: [
      'Seamless travel planning with expert services',
      'Curated tour packages tailored to your preferences',
      'Unforgettable destinations with guided tours',
    ],
    image: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=800&q=80',
  },
  {
    id: 'education',
    name: 'Education',
    slug: 'education',
    color: '#8B5CF6',
    icon: 'GraduationCap',
    description:
      'Providing quality educational services ranging from online courses to in-person training programs.',
    extraText:
      'Our education programs are designed to inspire and empower learners with expert trainers and comprehensive courses.',
    image: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=800&q=80',
  },
  {
    id: 'itservices',
    name: 'IT Services',
    slug: 'itservices',
    color: '#06B6D4',
    icon: 'Monitor',
    description:
      'Providing cutting-edge IT solutions, from software development to IT consulting, we help businesses navigate and thrive in the digital landscape.',
    points: [
      'Custom software development for diverse business needs',
      'Comprehensive IT consulting to improve operational efficiency',
      'Secure and scalable IT solutions for digital transformation',
    ],
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&q=80',
  },
  {
    id: 'logistics',
    name: 'Logistics',
    slug: 'logistics',
    color: '#EAB308',
    icon: 'Truck',
    description:
      'Our logistics services are tailored to meet the needs of businesses looking for efficient and reliable transportation, warehousing, and distribution solutions.',
    extraText:
      'We provide end-to-end logistics solutions designed to optimize supply chain efficiency.',
    image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=800&q=80',
  },
  {
    id: 'realestate',
    name: 'Real Estate',
    slug: 'realestate',
    color: '#10B981',
    icon: 'Building2',
    description:
      'We specialize in residential and commercial real estate, providing personalized services to buyers, sellers, and investors.',
    points: [
      'Extensive listings of residential and commercial properties',
      'Expert guidance throughout the buying or selling process',
      'Customized investment solutions for maximizing returns',
    ],
    image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800&q=80',
  },
  {
    id: 'importexport',
    name: 'Import/Export',
    slug: 'importexport',
    color: '#F97316',
    icon: 'Ship',
    description:
      'Facilitating seamless import and export services to help businesses expand globally.',
    extraText:
      'From managing customs documentation to ensuring compliance, we provide end-to-end solutions.',
    image: 'https://images.unsplash.com/photo-1577416412292-747c6607f055?w=800&q=80',
  },
];

// ─── Destinations ─────────────────────────────────────────────────────────────

export const DESTINATIONS: Destination[] = [
  {
    id: 1,
    title: 'Shimla',
    description:
      'A popular hill station and capital of Himachal Pradesh, known for its colonial architecture, pleasant climate, and scenic beauty.',
    image: 'https://images.unsplash.com/photo-1605649487212-47bdab064df7?w=800&q=80',
    stays: '2,456',
    duration: '3-5 Days',
    price: '₹8,999',
  },
  {
    id: 2,
    title: 'Kullu Manali',
    description:
      'Two famous destinations in Himachal Pradesh. Kullu is known for its valley of flowers while Manali is renowned for adventure sports and snow-capped mountains.',
    image: 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?w=800&q=80',
    stays: '95,678',
    duration: '4-6 Days',
    price: '₹12,499',
  },
  {
    id: 3,
    title: 'Dharamshala',
    description:
      'A serene destination, home to the Dalai Lama and known for its Tibetan culture, monasteries, and beautiful landscapes.',
    image: 'https://images.unsplash.com/photo-1571401835393-8c5f35328320?w=800&q=80',
    stays: '945',
    duration: '3-4 Days',
    price: '₹7,499',
  },
  {
    id: 4,
    title: 'Leh Ladakh',
    description:
      'A high-altitude region famous for its barren yet breathtaking landscapes, monasteries, and adventurous routes like Pangong Lake and Nubra Valley.',
    image: 'https://images.unsplash.com/photo-1598091383021-15ddea10925d?w=800&q=80',
    stays: '7,892',
    duration: '6-8 Days',
    price: '₹22,999',
  },
  {
    id: 5,
    title: 'Kasol',
    description:
      'A small village in Himachal Pradesh often referred to as the Mini Israel of India. Known for riverside camping, trekking, and a laid-back vibe.',
    image: 'https://images.unsplash.com/photo-1483728642387-6c3bdd6c93e5?w=800&q=80',
    stays: '43,675',
    duration: '2-4 Days',
    price: '₹5,999',
  },
  {
    id: 6,
    title: 'Chamba',
    description:
      'A quaint town in Himachal Pradesh known for its ancient temples, local art, and cultural festivals. Located near the Ravi River.',
    image: 'https://images.unsplash.com/photo-1472214103451-9374bd1c798e?w=800&q=80',
    stays: '2,345',
    duration: '2-3 Days',
    price: '₹6,499',
  },
];

// ─── Blog Posts ───────────────────────────────────────────────────────────────

export const BLOG_POSTS: BlogPost[] = [
  {
    id: 1,
    date: '2023-11-28',
    title: 'The Future of Warehouse Automation',
    description:
      'Discover the latest trends in warehouse automation and how they are revolutionizing supply chain management. Learn about the benefits of implementing advanced technologies such as robotics and AI.',
    image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=800&q=80',
    author: 'Gaurav Choudary',
    category: 'Logistics',
    readTime: '5 min',
  },
  {
    id: 2,
    date: '2024-01-15',
    title: 'Global Logistics: Challenges & Opportunities',
    description:
      'Explore the challenges and opportunities in global logistics. We delve into the impact of e-commerce on supply chain management and discuss strategies for optimizing logistics operations.',
    image: 'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?w=800&q=80',
    author: 'Satyam Ansari',
    category: 'Logistics',
    readTime: '7 min',
  },
  {
    id: 3,
    date: '2024-12-23',
    title: 'Dairy Products in Our Diet',
    description:
      'Dairy products are an essential part of a balanced diet, providing vital nutrients such as calcium, protein, and vitamins.',
    image: 'https://images.unsplash.com/photo-1550583724-b2692b85b150?w=800&q=80',
    author: 'Rajat Mahajan',
    category: 'Dairy',
    readTime: '4 min',
  },
  {
    id: 4,
    date: '2024-01-15',
    title: 'IT Trends Shaping the Future',
    description:
      'IT is rapidly evolving with key trends like AI/ML, cloud computing, and 5G driving innovation. Cybersecurity threats are increasing, emphasizing the need for robust defenses.',
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&q=80',
    author: 'Sabhya Thapa',
    category: 'Technology',
    readTime: '6 min',
  },
  {
    id: 5,
    date: '2024-12-23',
    title: 'Sustainable Packaging Solutions',
    description:
      'Packaging is more than just a container. Sustainable packaging options are gaining importance as consumers prioritize eco-friendly choices.',
    image: 'https://images.unsplash.com/photo-1610832958506-aa56368176cf?w=800&q=80',
    author: 'Rahul Kapalta',
    category: 'Sustainability',
    readTime: '5 min',
  },
  {
    id: 6,
    date: '2024-12-23',
    title: 'Cultivating the Future of Food',
    description:
      'Agro farming, a sustainable and eco-friendly approach to agriculture, is gaining traction worldwide. It focuses on integrating agricultural practices with ecological principles.',
    image: 'https://images.unsplash.com/photo-1500595046743-cd271d694d30?w=800&q=80',
    author: 'Dinesh',
    category: 'Agriculture',
    readTime: '5 min',
  },
];

// ─── Team ─────────────────────────────────────────────────────────────────────

export const TEAM: TeamMember[] = [
  {
    name: 'Gaurav Kalia',
    position: 'Chief Operating Officer (COO)',
    image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&q=80',
    description: 'Leading operations with 15+ years of cross-sector expertise.',
  },
  {
    name: 'Manmohan Singh',
    position: 'Chief Marketing Officer (CMO)',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&q=80',
    description: 'Driving brand strategy and market expansion across all sectors.',
  },
  {
    name: 'Raghav Sood',
    position: 'Property Specialist',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80',
    description: 'Expert in residential and commercial real estate portfolio management.',
  },
  {
    name: 'Rohan Joshi',
    position: 'Tech Lead',
    image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&q=80',
    description: 'Building digital infrastructure across all business verticals.',
  },
];

// ─── FAQ ──────────────────────────────────────────────────────────────────────

export const FAQ_DATA: FaqItem[] = [
  {
    question: 'What sectors does PRACTICE operate in?',
    answer:
      'PRACTICE operates across 9 diverse sectors: Agriculture, Construction, Dairy Farm, Tour & Travel, Education, IT Services, Import/Export, Logistics, and Real Estate. This diversification allows us to offer comprehensive solutions to our clients.',
  },
  {
    question: 'How can I get in touch with PRACTICE?',
    answer:
      'You can reach us via phone at +91 920-676-0006 or +91 647-354-2670, or by email at PRACTICEenterprises@gmail.com. Our offices are located in Brampton, Ontario, Canada and Shimla, Himachal Pradesh, India.',
  },
  {
    question: 'Does PRACTICE offer international services?',
    answer:
      'Yes! Through our Import/Export and IT Services divisions, we operate internationally. Our logistics network and trade services span multiple countries, and our IT solutions serve clients globally.',
  },
  {
    question: 'What makes PRACTICE different from other conglomerates?',
    answer:
      'Our unique strength lies in the synergy between our 9 sectors. For example, our logistics arm supports agriculture and construction; our IT division enhances operations in education and real estate. This cross-sector integration creates exceptional value.',
  },
  {
    question: 'How can I partner or invest with PRACTICE?',
    answer:
      'We welcome partnership inquiries across all our sectors. Please reach out to our business development team at PRACTICEenterprises@gmail.com with your proposal and we will respond within 48 hours.',
  },
  {
    question: 'Are your dairy products available for retail purchase?',
    answer:
      'Yes, our dairy products are available through our distribution network across Himachal Pradesh and nearby regions. Contact us to find your nearest distribution point or inquire about wholesale partnerships.',
  },
  {
    question: 'What types of real estate properties does PRACTICE handle?',
    answer:
      'We handle residential properties (apartments, villas, plots), commercial properties (offices, shops, warehouses), and industrial properties. We also offer property management and investment advisory services.',
  },
  {
    question: 'Does PRACTICE provide IT support for small businesses?',
    answer:
      'Absolutely. Our IT Services division caters to businesses of all sizes, from startups to large enterprises. We offer custom software development, IT consulting, cybersecurity, and ongoing technical support.',
  },
];
