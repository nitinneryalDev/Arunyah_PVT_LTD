'use client';

import { use, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import { ChevronRight, Clock, ArrowLeft, ArrowRight, Calendar, User, Tag } from 'lucide-react';
import { COMPANY } from '@/config/company';

// ─── Blog Data ─────────────────────────────────────────────────────────────────
const BLOGS = [
  {
    id: 1,
    date: '2023-11-28',
    title: 'The Future of Warehouse Automation',
    desc: 'Discover the latest trends in warehouse automation and how they are revolutionizing supply chain management. Learn about robotics and AI benefits.',
    image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=1200&q=85',
    author: 'Gaurav Choudary',
    authorBio: 'Head of Logistics Innovation at PRACTICE. 10+ years in supply chain management and warehouse operations.',
    category: 'Logistics',
    readTime: '5 min',
    content: `
      <h2>The Automation Revolution in Modern Warehouses</h2>
      <p>The warehousing industry is undergoing one of the most profound transformations in its history. Driven by e-commerce growth, labor shortages, and the relentless demand for faster delivery, warehouse automation has shifted from a luxury to a necessity. At PRACTICE Logistics, we are at the forefront of this revolution.</p>

      <h2>Robotics: The New Warehouse Workforce</h2>
      <p>Autonomous Mobile Robots (AMRs) and Automated Guided Vehicles (AGVs) are now commonplace in leading warehouses. These systems can operate 24/7 without fatigue, reducing pick-and-pack times by up to 60%. Unlike rigid conveyor systems of the past, modern AMRs are flexible — they navigate dynamically using LIDAR and computer vision, adapting to changing warehouse layouts in real time.</p>
      <p>Collaborative robots (cobots) are another game-changer. Unlike industrial robots that operate behind safety cages, cobots work alongside human workers, handling repetitive tasks like sorting, labeling, and palletizing, while humans focus on complex, judgment-intensive work.</p>

      <h2>AI and Predictive Analytics</h2>
      <p>Artificial intelligence is bringing intelligence to every layer of warehouse operations. Machine learning models now predict demand surges weeks in advance, allowing warehouses to pre-position inventory optimally. AI-driven slotting algorithms continuously analyze order patterns and reorganize SKU placement to minimize travel distance — a seemingly small change that yields enormous throughput gains at scale.</p>
      <p>Computer vision systems perform automated quality control at superhuman speed and accuracy, scanning items for damage or incorrect labeling during high-speed conveyor operations. This eliminates returns caused by shipping errors and dramatically improves customer satisfaction.</p>

      <h2>The Human Factor</h2>
      <p>Automation does not eliminate the need for human workers — it transforms their roles. The future warehouse workforce will be composed of robot fleet managers, data analysts, and automation technicians. Investment in reskilling is therefore as important as investment in technology itself. Companies that neglect the human dimension of automation will find their ROI significantly reduced by poor adoption and high turnover.</p>

      <h2>What's Next: Fully Autonomous Fulfillment Centers</h2>
      <p>The next frontier is the lights-out warehouse — facilities that operate with minimal human presence. While fully autonomous fulfillment centers remain a future vision for most industries, they are already operational in select high-volume sectors. At PRACTICE, we are piloting hybrid automation models that blend autonomous systems with human oversight, delivering the benefits of both approaches while managing the operational risks inherent in full automation.</p>
    `,
  },
  {
    id: 2,
    date: '2024-01-15',
    title: 'Global Logistics: Challenges & Opportunities',
    desc: 'Explore the challenges and opportunities in global logistics. We delve into the impact of e-commerce on supply chain management.',
    image: 'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?w=1200&q=85',
    author: 'Satyam Ansari',
    authorBio: 'Senior Supply Chain Analyst at PRACTICE. Specialist in international trade routes and customs compliance.',
    category: 'Logistics',
    readTime: '7 min',
    content: `
      <h2>Navigating the Global Logistics Landscape</h2>
      <p>Global logistics has never been more complex — or more important. The pandemic exposed critical vulnerabilities in supply chains that businesses once took for granted. Port congestions, container shortages, and geopolitical disruptions created a perfect storm that rippled across every industry. As we enter a new era, both challenges and extraordinary opportunities define the global logistics landscape.</p>

      <h2>The E-Commerce Effect</h2>
      <p>E-commerce has fundamentally rewired consumer expectations. Next-day delivery, once a premium offering, is now a baseline expectation. This has forced logistics providers to invest massively in last-mile infrastructure, urban micro-fulfillment centers, and flexible delivery networks that can handle demand spikes without breaking. PRACTICE Logistics has responded by expanding its urban delivery hubs across Tier-1 and Tier-2 Indian cities.</p>
      <p>Cross-border e-commerce presents its own complexities. Customs regulations, tariff classifications, and compliance requirements vary dramatically between countries, creating significant overhead for businesses trying to sell internationally. Our trade compliance team helps clients navigate these complexities with automated documentation and real-time regulatory updates.</p>

      <h2>Geopolitical Risks and Supply Chain Resilience</h2>
      <p>Recent geopolitical tensions have underscored the danger of over-reliance on single-source suppliers. The concept of "China plus one" — maintaining a primary supplier relationship while developing secondary sources in alternative geographies — has gained significant traction. Businesses are actively diversifying into Vietnam, India, and Southeast Asia as strategic supply chain buffers.</p>

      <h2>Green Logistics: Sustainability as a Competitive Advantage</h2>
      <p>Environmental sustainability has moved from nice-to-have to business-critical. Major shippers now include carbon footprint metrics in their logistics RFPs, and regulators in the EU and increasingly in Asia are introducing carbon border adjustment mechanisms. PRACTICE Logistics is investing in CNG and EV fleets, optimizing route planning for fuel efficiency, and exploring rail-based intermodal solutions to reduce our clients' Scope 3 emissions.</p>

      <h2>Technology as the Great Equalizer</h2>
      <p>Cloud-based logistics platforms, IoT-enabled cargo tracking, and blockchain-based bill of lading solutions are democratizing access to sophisticated logistics capabilities. Small and medium enterprises can now access real-time visibility into their shipments, dynamic freight rate comparisons, and automated customs filing — tools that were once the exclusive domain of Fortune 500 companies.</p>
    `,
  },
  {
    id: 3,
    date: '2024-12-23',
    title: 'Dairy Products in Our Diet',
    desc: 'Dairy products are an essential part of a balanced diet, providing vital nutrients such as calcium, protein, and vitamins.',
    image: 'https://images.unsplash.com/photo-1550583724-b2692b85b150?w=1200&q=85',
    author: 'Rajat Mahajan',
    authorBio: 'Nutrition specialist and Farm Operations Manager at PRACTICE Dairy. Passionate about farm-to-table transparency.',
    category: 'Dairy',
    readTime: '4 min',
    content: `
      <h2>Why Dairy Remains a Nutritional Cornerstone</h2>
      <p>Despite the proliferation of plant-based alternatives, dairy products continue to hold an irreplaceable position in balanced human nutrition. Milk, yogurt, paneer, and ghee deliver a dense matrix of essential nutrients in highly bioavailable forms — meaning the body absorbs and utilizes them with exceptional efficiency.</p>

      <h2>The Calcium and Bone Health Connection</h2>
      <p>Dairy is the single richest dietary source of calcium, providing approximately 300mg per cup of milk. Calcium, in combination with Vitamin D and phosphorus — also abundant in dairy — is critical for bone mineralization throughout life. Adolescents who consume adequate dairy build stronger peak bone mass, reducing fracture risk and osteoporosis in later decades. For the elderly, dairy consumption has been linked to preserved muscle mass and reduced fall risk.</p>
      <p>At PRACTICE Dairy, our products undergo rigorous quality testing to ensure they deliver the full spectrum of these nutrients, without added preservatives or adulterants that diminish nutritional value.</p>

      <h2>Protein Quality and Satiety</h2>
      <p>Dairy proteins — whey and casein — are complete proteins containing all essential amino acids. Whey protein in particular is rapidly absorbed, making it ideal for post-exercise muscle repair. Casein, being slow-digesting, provides sustained amino acid release overnight. Greek yogurt and paneer are especially protein-dense, making them excellent choices for vegetarians seeking to maintain adequate protein intake.</p>

      <h2>Probiotic Power of Fermented Dairy</h2>
      <p>Fermented dairy products like dahi (yogurt) and lassi are rich in live probiotic cultures that support gut microbiome health. A balanced gut microbiome has wide-ranging implications for immunity, mental health, and metabolic function. Traditional Indian fermented dairy carries specific Lactobacillus strains with centuries of documented health benefits.</p>

      <h2>Sustainable Dairy Farming at PRACTICE</h2>
      <p>Our dairy farms in Himachal Pradesh prioritize animal welfare, clean feeding practices, and minimal use of antibiotics. Our cows are pasture-fed where possible and maintained in low-stress environments, which directly improves milk quality and nutritional density. We believe that ethical farming and superior nutrition are inseparable.</p>
    `,
  },
  {
    id: 4,
    date: '2024-01-15',
    title: 'IT Trends Shaping the Future',
    desc: 'IT is rapidly evolving with AI/ML, cloud computing, and 5G driving innovation. Cybersecurity threats are increasing.',
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=1200&q=85',
    author: 'Sabhya Thapa',
    authorBio: 'CTO Advisor and Digital Transformation Lead at PRACTICE IT Services. Expert in enterprise cloud architecture.',
    category: 'Technology',
    readTime: '6 min',
    content: `
      <h2>The Technological Forces Reshaping Business</h2>
      <p>We are living through a convergence of transformative technologies unlike anything seen in recent decades. Artificial Intelligence, Cloud Computing, 5G connectivity, and Quantum Computing are not arriving sequentially — they are arriving simultaneously, compounding each other's impact and creating entirely new categories of possibility.</p>

      <h2>Artificial Intelligence: From Tool to Partner</h2>
      <p>Generative AI has crossed the threshold from narrow specialist tool to general-purpose business partner. Large language models are drafting contracts, analyzing financial statements, writing code, and generating marketing content at superhuman speed. The competitive advantage no longer lies in access to AI — it lies in the quality of data and prompts you bring to it, and in the organizational culture that knows how to act on AI-generated insights.</p>
      <p>At PRACTICE IT Services, we help clients audit their data assets, design AI-ready infrastructure, and develop governance frameworks that ensure responsible, compliant AI adoption.</p>

      <h2>Cloud-Native Architecture</h2>
      <p>The shift from lift-and-shift cloud migrations to genuinely cloud-native application development is accelerating. Containerization, microservices, and serverless computing enable applications that scale automatically, update continuously, and recover instantly from failures. For businesses running on-premise legacy systems, this represents a significant architectural rethinking — but one that pays dividends in agility and cost efficiency.</p>

      <h2>5G and Edge Computing</h2>
      <p>5G networks are enabling a new class of applications that were previously impossible: real-time industrial automation, remote surgery, AR/VR collaboration, and connected vehicle networks. When combined with edge computing — processing data at the network edge rather than in centralized data centers — 5G creates ultra-low-latency compute environments that bring intelligence directly to the point of action.</p>

      <h2>The Cybersecurity Imperative</h2>
      <p>Every technological advance increases the attack surface for cybercriminals. Ransomware attacks have become industrial-scale operations targeting hospitals, utilities, and critical infrastructure. Zero-trust security architecture — the principle that no user or device is inherently trusted — has become the gold standard for enterprise security design. Our security practice helps clients implement identity-centric zero-trust frameworks and build incident response capabilities before they are needed.</p>
    `,
  },
  {
    id: 5,
    date: '2024-12-23',
    title: 'Sustainable Packaging Solutions',
    desc: 'Packaging is more than just a container. Sustainable packaging options are gaining importance as consumers prioritize eco-friendly choices.',
    image: 'https://images.unsplash.com/photo-1610832958506-aa56368176cf?w=1200&q=85',
    author: 'Rahul Kapalta',
    authorBio: 'Sustainability Director at PRACTICE. Driving eco-conscious initiatives across all business divisions.',
    category: 'Sustainability',
    readTime: '5 min',
    content: `
      <h2>Reimagining Packaging for a Circular Economy</h2>
      <p>The global packaging industry generates over 140 million tons of plastic waste annually, a crisis that is reshaping consumer expectations, regulatory environments, and brand reputations. Sustainable packaging has evolved from an ethical aspiration to a critical business strategy — one that affects everything from shelf appeal to market access in increasingly eco-conscious markets.</p>

      <h2>Beyond Recyclability: The Full Sustainability Spectrum</h2>
      <p>Many companies have rushed to label their packaging "recyclable" without examining whether it is actually recycled in practice. The inconvenient truth is that recyclability is a theoretical property; what matters is whether collection infrastructure, sortation facilities, and end markets exist to close the loop. True sustainable packaging considers the entire lifecycle — from raw material sourcing through end-of-life disposal — using tools like Life Cycle Assessment (LCA) to quantify environmental impact objectively.</p>

      <h2>Innovative Materials Leading the Transition</h2>
      <p>Bio-based plastics derived from sugarcane, corn starch, or agricultural waste offer reduced carbon footprints compared to petrochemical plastics. Mushroom-based mycelium packaging provides fully compostable cushioning that outperforms polystyrene in certain applications. Seaweed-derived packaging is emerging for single-use food applications. Meanwhile, paper-based alternatives — when responsibly sourced — continue to offer excellent sustainability credentials across a wide range of use cases.</p>

      <h2>The Business Case for Sustainable Packaging</h2>
      <p>Sustainable packaging is not just an environmental imperative — it is a commercial opportunity. Premium consumers consistently signal willingness to pay more for environmentally responsible packaging. Retailers increasingly require sustainability certifications as a condition of shelf placement. And regulatory trends in the EU, India, and across Asia are moving decisively toward extended producer responsibility (EPR) schemes that will make sustainable packaging economically mandatory.</p>

      <h2>PRACTICE's Commitment</h2>
      <p>Across our logistics and agriculture divisions, PRACTICE is actively transitioning to sustainable packaging standards. We have committed to eliminating single-use plastics from our internal operations by 2026 and are partnering with certified sustainable suppliers across our supply chain. We believe that environmental responsibility and business profitability are not trade-offs — they are aligned long-term interests.</p>
    `,
  },
  {
    id: 6,
    date: '2024-12-23',
    title: 'Cultivating the Future of Food',
    desc: 'Agro farming, a sustainable approach to agriculture, focuses on integrating agricultural practices with ecological principles.',
    image: 'https://images.unsplash.com/photo-1500595046743-cd271d694d30?w=1200&q=85',
    author: 'Dinesh',
    authorBio: 'Agronomy Lead at PRACTICE Agriculture. Specialist in precision farming and soil health restoration.',
    category: 'Agriculture',
    readTime: '5 min',
    content: `
      <h2>Agriculture at the Crossroads</h2>
      <p>Global agriculture faces a paradox: it must feed a world population projected to reach 10 billion by 2050, while simultaneously reducing its environmental footprint, conserving freshwater resources, and adapting to a climate system that is becoming increasingly unpredictable. Resolving this paradox demands nothing less than a fundamental transformation of how we grow, distribute, and consume food.</p>

      <h2>The Principles of Agroecology</h2>
      <p>Agroecological farming applies ecological science to agricultural design. Rather than treating farms as input-output factories, it treats them as ecosystems — complex, interconnected systems whose health and productivity depend on biodiversity, soil biology, and landscape integration. Practices like intercropping, cover cropping, crop rotation, and integrated pest management reduce dependency on external inputs while building long-term soil fertility.</p>
      <p>PRACTICE Agriculture's farms in Himachal Pradesh are proving grounds for these principles. Our multi-crop systems yield comparable returns to conventional monocultures while significantly reducing input costs and improving soil organic matter year over year.</p>

      <h2>Precision Agriculture: Technology in the Field</h2>
      <p>Satellite imagery, drone surveillance, IoT soil sensors, and AI-driven analytics are giving farmers unprecedented visibility into the state of their fields. Variable-rate application systems deliver fertilizers and pesticides with pinpoint accuracy, reducing waste and environmental contamination while maintaining or improving yields. Predictive models fueled by weather data and crop growth algorithms help farmers make planting, irrigation, and harvest decisions with greater confidence.</p>

      <h2>Water Stewardship</h2>
      <p>Agriculture accounts for approximately 70% of global freshwater withdrawals, making water stewardship inseparable from sustainable farming. Drip irrigation, deficit irrigation scheduling, rainwater harvesting, and the use of drought-tolerant crop varieties are among the tools that progressive farmers are deploying to produce more food with less water. In Himachal Pradesh, where glacier retreat is already affecting river flow, water stewardship is not a future concern — it is a present necessity.</p>

      <h2>From Farm to Fork: Reducing Food Loss</h2>
      <p>One-third of all food produced globally is lost or wasted between farm and consumer. Improving post-harvest handling, cold chain infrastructure, and market linkages for smallholder farmers is therefore one of the highest-leverage sustainability interventions available. PRACTICE Agriculture is investing in rural cold storage facilities and farmer producer organization (FPO) support to close the post-harvest gap for farmers in our supply chain.</p>
    `,
  },
];

const CATEGORY_COLORS: Record<string, string> = {
  Logistics: '#EAB308',
  Technology: '#06B6D4',
  Agriculture: '#22C55E',
  Dairy: '#3B82F6',
  Sustainability: '#10B981',
};

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

// ─── Article Body Component ────────────────────────────────────────────────────
function ArticleBody({ html }: { html: string }) {
  return (
    <div
      className="prose prose-lg max-w-none
        prose-h2:text-[#05065b] prose-h2:font-bold prose-h2:text-2xl prose-h2:mt-10 prose-h2:mb-4 prose-h2:border-l-4 prose-h2:border-[#e18132] prose-h2:pl-4
        prose-p:text-gray-600 prose-p:leading-relaxed prose-p:mb-5"
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}

// ─── Related Post Card ─────────────────────────────────────────────────────────
function RelatedCard({ blog }: { blog: (typeof BLOGS)[0] }) {
  const catColor = CATEGORY_COLORS[blog.category] || '#e18132';
  return (
    <Link href={`/blog/${blog.id}`} className="group block">
      <div className="rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 bg-white border border-gray-100">
        <div className="relative h-44 overflow-hidden">
          <Image
            src={blog.image}
            alt={blog.title}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-500"
            sizes="(max-width: 768px) 100vw, 33vw"
          />
          <span
            className="absolute top-3 left-3 px-2.5 py-1 rounded-full text-xs font-bold text-white"
            style={{ backgroundColor: catColor }}
          >
            {blog.category}
          </span>
        </div>
        <div className="p-5">
          <h4 className="font-bold text-[#05065b] text-sm leading-snug mb-2 group-hover:text-[#e18132] transition-colors line-clamp-2">
            {blog.title}
          </h4>
          <div className="flex items-center gap-3 text-xs text-gray-400">
            <span className="flex items-center gap-1">
              <Calendar size={11} /> {formatDate(blog.date)}
            </span>
            <span className="flex items-center gap-1">
              <Clock size={11} /> {blog.readTime} read
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}

// ─── Page Component ────────────────────────────────────────────────────────────
export default function BlogPost({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const blogId = parseInt(id, 10);
  const blog = BLOGS.find((b) => b.id === blogId);

  const articleRef = useRef(null);
  const sidebarRef = useRef(null);

  const articleInView = useInView(articleRef, { once: true, margin: '-60px' });
  const sidebarInView = useInView(sidebarRef, { once: true, margin: '-60px' });

  if (!blog) {
    return (
      <div className="min-h-screen bg-[#05065b] flex items-center justify-center">
        <div className="text-center">
          <p className="text-6xl mb-4">📄</p>
          <h1 className="text-3xl font-bold text-white mb-4">Article Not Found</h1>
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 px-6 py-3 bg-[#e18132] text-white font-semibold rounded-xl"
          >
            <ArrowLeft size={16} /> Back to Blog
          </Link>
        </div>
      </div>
    );
  }

  const catColor = CATEGORY_COLORS[blog.category] || '#e18132';
  const relatedBlogs = BLOGS.filter((b) => b.id !== blog.id).slice(0, 3);
  const authorInitials = blog.author
    .split(' ')
    .map((n) => n[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  return (
    <main className="overflow-hidden bg-gray-50">
      {/* ── HERO ─────────────────────────────────────────────────────────── */}
      <section className="relative h-[70vh] min-h-[480px] max-h-[680px] flex items-end overflow-hidden">
        {/* Hero image */}
        <Image
          src={blog.image}
          alt={blog.title}
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />

        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#05065b] via-[#05065b]/60 to-transparent" />

        {/* Back to blog link */}
        <Link
          href="/blog"
          className="absolute top-8 left-8 flex items-center gap-2 text-white/80 hover:text-white text-sm font-medium transition-colors group bg-black/20 backdrop-blur-sm px-4 py-2.5 rounded-xl"
        >
          <ArrowLeft size={15} className="group-hover:-translate-x-1 transition-transform" />
          Back to Blog
        </Link>

        {/* Content */}
        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pb-14 w-full">
          <motion.div
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            {/* Breadcrumb */}
            <nav className="flex items-center gap-2 text-xs text-white/50 mb-5">
              <Link href="/" className="hover:text-white transition-colors">{COMPANY.name}</Link>
              <ChevronRight size={12} />
              <Link href="/blog" className="hover:text-white transition-colors">Blog</Link>
              <ChevronRight size={12} />
              <span className="text-white/80 truncate max-w-[200px]">{blog.title}</span>
            </nav>

            {/* Category badge */}
            <span
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold text-white mb-5"
              style={{ backgroundColor: catColor }}
            >
              <Tag size={10} />
              {blog.category}
            </span>

            {/* Title */}
            <h1 className="text-3xl md:text-5xl font-black text-white leading-tight mb-6 max-w-4xl">
              {blog.title}
            </h1>

            {/* Meta */}
            <div className="flex flex-wrap items-center gap-5 text-sm text-white/70">
              <div className="flex items-center gap-2">
                <div
                  className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-white"
                  style={{ backgroundColor: catColor }}
                >
                  {authorInitials}
                </div>
                <div>
                  <span className="font-semibold text-white">{blog.author}</span>
                </div>
              </div>
              <span className="flex items-center gap-1.5">
                <Calendar size={14} className="text-[#e18132]" />
                {formatDate(blog.date)}
              </span>
              <span className="flex items-center gap-1.5">
                <Clock size={14} className="text-[#e18132]" />
                {blog.readTime} read
              </span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── ARTICLE BODY ─────────────────────────────────────────────────── */}
      <section className="py-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-[1fr_300px] gap-12 items-start">
            {/* Main Article */}
            <motion.div
              ref={articleRef}
              animate={articleInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6 }}
            >
              {/* Intro excerpt */}
              <div className="bg-white rounded-3xl p-8 mb-8 border-l-4 border-[#e18132] shadow-sm">
                <p className="text-lg text-gray-700 leading-relaxed font-medium italic">
                  &ldquo;{blog.desc}&rdquo;
                </p>
              </div>

              {/* Article content */}
              <div className="bg-white rounded-3xl p-8 md:p-12 shadow-sm">
                <ArticleBody html={blog.content} />
              </div>

              {/* Author Card */}
              <div className="mt-10 bg-white rounded-3xl p-8 shadow-sm border border-gray-100">
                <h3 className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-5">
                  About the Author
                </h3>
                <div className="flex items-start gap-5">
                  <div
                    className="w-16 h-16 rounded-2xl flex items-center justify-center text-xl font-black text-white flex-shrink-0 shadow-lg"
                    style={{ backgroundColor: catColor }}
                  >
                    {authorInitials}
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-[#05065b] mb-1">{blog.author}</h4>
                    <p className="text-sm text-[#e18132] font-semibold mb-3">
                      {blog.category} Expert · {COMPANY.name}
                    </p>
                    <p className="text-gray-600 text-sm leading-relaxed">{blog.authorBio}</p>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Sidebar */}
            <motion.aside
              ref={sidebarRef}
              animate={sidebarInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="lg:sticky lg:top-24 space-y-6"
            >
              {/* About box */}
              <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100">
                <div className="flex items-center gap-3 mb-4">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center text-xs font-black text-white"
                    style={{ backgroundColor: catColor }}
                  >
                    {authorInitials}
                  </div>
                  <div>
                    <p className="text-sm font-bold text-[#05065b]">{blog.author}</p>
                    <p className="text-xs text-gray-400">{blog.readTime} read</p>
                  </div>
                </div>
                <div className="flex gap-2 text-xs">
                  <span className="flex items-center gap-1 text-gray-500">
                    <User size={11} /> Author
                  </span>
                  <span
                    className="px-2 py-0.5 rounded-full font-semibold text-white"
                    style={{ backgroundColor: catColor }}
                  >
                    {blog.category}
                  </span>
                </div>
              </div>

              {/* More articles */}
              <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100">
                <h3 className="text-sm font-bold text-[#05065b] mb-4 uppercase tracking-wider">
                  More Articles
                </h3>
                <div className="space-y-4">
                  {BLOGS.filter((b) => b.id !== blog.id)
                    .slice(0, 4)
                    .map((b) => (
                      <Link
                        key={b.id}
                        href={`/blog/${b.id}`}
                        className="flex gap-3 group"
                      >
                        <div className="relative w-14 h-14 rounded-xl overflow-hidden flex-shrink-0">
                          <Image
                            src={b.image}
                            alt={b.title}
                            fill
                            className="object-cover group-hover:scale-105 transition-transform"
                            sizes="56px"
                          />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-xs font-semibold text-[#05065b] line-clamp-2 group-hover:text-[#e18132] transition-colors leading-snug">
                            {b.title}
                          </p>
                          <p className="text-xs text-gray-400 mt-1">{b.readTime} read</p>
                        </div>
                      </Link>
                    ))}
                </div>
              </div>

              {/* CTA */}
              <div className="relative rounded-3xl p-6 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-[#e18132] to-[#c96f1e]" />
                <div className="relative">
                  <p className="text-white font-bold text-lg mb-2">Want to work with us?</p>
                  <p className="text-white/80 text-sm mb-4 leading-relaxed">
                    Explore our services and let&apos;s build something great together.
                  </p>
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 px-5 py-2.5 bg-white text-[#e18132] font-bold text-sm rounded-xl hover:bg-[#05065b] hover:text-white transition-all"
                  >
                    Get In Touch <ArrowRight size={14} />
                  </Link>
                </div>
              </div>
            </motion.aside>
          </div>
        </div>
      </section>

      {/* ── RELATED POSTS ─────────────────────────────────────────────────── */}
      <section className="py-16 bg-white border-t border-gray-100">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-10">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-[#e18132] mb-1">
                Keep Reading
              </p>
              <h2 className="text-2xl font-black text-[#05065b]">Related Articles</h2>
            </div>
            <Link
              href="/blog"
              className="hidden sm:flex items-center gap-2 text-sm font-semibold text-[#05065b] hover:text-[#e18132] transition-colors"
            >
              View All Posts <ArrowRight size={15} />
            </Link>
          </div>

          <div className="grid sm:grid-cols-3 gap-6">
            {relatedBlogs.map((b) => (
              <RelatedCard key={b.id} blog={b} />
            ))}
          </div>

          <div className="mt-10 text-center sm:hidden">
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 px-6 py-3 bg-[#e18132] text-white font-semibold rounded-xl text-sm"
            >
              View All Posts <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
