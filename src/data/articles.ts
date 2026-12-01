export interface Article {
  slug: string;
  title: string;
  kicker?: string;
  excerpt: string;
  content: string[];
  pullQuote?: string;
  category: string;
  author: {
    name: string;
    role: string;
  };
  publishedAt: string;
  relativeTime: string;
  readTime: string;
  image: string;
  imageCaption: string;
  imageCredit: string;
  tags: string[];
  division?: string;
  district?: string;
  views: number;
  isBreaking?: boolean;
  isVideo?: boolean;
  videoDuration?: string;
  sectionRole?: string;
}

const makeBody = (lead: string, middle: string[], closing: string): string[] => [
  lead,
  ...middle,
  closing,
];

export const ARTICLES: Article[] = [
  // ================= HERO LEAD & SUB-LEADS =================
  {
    slug: "bangladesh-could-lose-15-percent-farmland-climate-threats",
    title: "Bangladesh could lose 15% of farmland to climate threats",
    kicker: "CLIMATE & AGRICULTURE",
    excerpt:
      "New multi-district soil and salinity mapping warns that rising sea levels, erratic river erosion, and groundwater depletion could reshape deltaic food production by 2045 unless coastal embankments and salt-tolerant crops scale rapidly.",
    content: makeBody(
      "DHAKA — Nearly fifteen percent of Bangladesh's arable agricultural land faces severe productivity loss within the next two decades due to compounding coastal salinity, riverbank erosion, and shifting monsoon patterns, according to a joint assessment released Tuesday by national agronomists and hydrologists.",
      [
        "The study, which tracked satellite soil moisture data alongside field samples across 28 coastal and flood-prone districts, found that dry-season salinity intrusion has pushed an average of 4.2 kilometers further inland over the past decade.",
        "In Khulna, Satkhira, and Barguna, smallholder rice growers report that traditional Boro varieties now suffer sharp yield drops whenever canal sluice gates fail to hold back brackish tides during March and April.",
        "Researchers stressed that engineering alone will not resolve the pressure on deltaic agriculture. Expanding salt-tolerant rice cultivars, restoring silted community canals, and linking crop insurance to district-level weather stations are urgently needed.",
        "Officials at the Ministry of Agriculture said an updated coastal adaptation fund will prioritize solar-powered freshwater irrigation clusters across Barishal and Khulna starting early next fiscal year."
      ],
      "Farmers' cooperatives welcomed the targeted funding announcement, though local leaders urged faster maintenance of outer polders before the pre-monsoon surge season begins."
    ),
    pullQuote:
      "Protecting deltaic farmland is no longer a distant environmental goal—it is an immediate economic necessity for rural food security.",
    category: "bangladesh",
    author: { name: "Ariful Islam", role: "Chief Environment Correspondent" },
    publishedAt: "2026-12-01T08:30:00+06:00",
    relativeTime: "1 hr ago",
    readTime: "6 min read",
    image: "/images/news/climate-farmland.jpg",
    imageCaption:
      "Farmers inspect monsoon-fed rice paddies near a tidal embankment in southern Bangladesh where salinity monitoring stations have recently been installed.",
    imageCredit: "The Daily Staff / File",
    tags: ["Climate Change", "Agriculture", "Food Security", "Salinity"],
    division: "Khulna",
    district: "Satkhira",
    views: 48200,
    isBreaking: true,
    sectionRole: "hero-lead",
  },
  {
    slug: "parliament-committee-reviews-digital-commerce-oversight-bill",
    title: "Parliament panel moves to tighten digital commerce escrow rules",
    kicker: "PARLIAMENT",
    excerpt:
      "Lawmakers recommend mandatory automated settlement windows and verified merchant registries to rebuild consumer confidence in domestic e-commerce.",
    content: makeBody(
      "A parliamentary standing committee on commerce on Tuesday finalized draft amendments aimed at closing regulatory loopholes in online escrow accounts and delivery verification.",
      [
        "Under the proposed framework, payment aggregators will be required to release funds only after digital proof of delivery is logged through an interoperable registry.",
        "Industry associations backed the move, noting that transparent dispute resolution could unlock fresh venture capital for regional logistics startups outside Dhaka."
      ],
      "The revised bill is scheduled to be tabled during the winter parliamentary session later this month."
    ),
    category: "bangladesh",
    author: { name: "Nadia Rahman", role: "Parliamentary Reporter" },
    publishedAt: "2026-12-01T07:50:00+06:00",
    relativeTime: "2 hrs ago",
    readTime: "4 min read",
    image: "/images/news/parliament-dhaka.jpg",
    imageCaption: "The Jatiya Sangsad Bhaban complex in Sher-e-Bangla Nagar, Dhaka.",
    imageCredit: "The Daily Staff",
    tags: ["Parliament", "E-Commerce", "Regulation", "Dhaka"],
    division: "Dhaka",
    district: "Dhaka",
    views: 21500,
    isBreaking: true,
    sectionRole: "hero-sublead",
  },
  {
    slug: "metro-rail-night-frequency-extended-commuter-surge",
    title: "Metro rail extends evening frequency as winter commuter ridership hits peak",
    kicker: "URBAN TRANSIT",
    excerpt:
      "Dhaka Mass Transit Company adds six extra peak-hour train pairs between Uttara North and Motijheel following record daily passenger tallies.",
    content: makeBody(
      "Commuters along Dhaka's elevated MRT Line-6 corridor will see shorter wait times during evening rush hours starting this week as transit authorities introduce additional trainsets.",
      [
        "Daily ridership crossed 410,000 passengers last Thursday, prompting engineers to trim headways from ten minutes to seven minutes between 5:00 pm and 8:30 pm.",
        "Feeder shuttle buses linking Farmgate, Karwan Bazar, and Dhanmondi are also being synchronized with station arrival boards."
      ],
      "Transit planners added that contactless rapid-pass top-up kiosks will be doubled at major interchange stations by January."
    ),
    category: "bangladesh",
    author: { name: "Tanvir Chowdhury", role: "Urban Affairs Reporter" },
    publishedAt: "2026-12-01T07:20:00+06:00",
    relativeTime: "2 hrs ago",
    readTime: "3 min read",
    image: "/images/news/metro-rail.jpg",
    imageCaption: "Evening commuters board an elevated Metro Rail train in Dhaka.",
    imageCredit: "The Daily Staff",
    tags: ["Metro Rail", "Dhaka", "Transport"],
    division: "Dhaka",
    district: "Dhaka",
    views: 29400,
    sectionRole: "hero-sublead",
  },
  {
    slug: "padma-rail-freight-corridor-cuts-khulna-transit-time",
    title: "Padma rail freight corridor trims southern cargo transit by five hours",
    kicker: "INFRASTRUCTURE",
    excerpt:
      "Direct rail logistics between Jashore, Khulna, and Dhaka's Kamalapur terminal have lowered cold-chain spoilage for agricultural exporters.",
    content: makeBody(
      "Direct freight runs across the Padma Bridge rail link have begun transforming supply chains for southern agricultural wholesalers and jute mills.",
      [
        "Logistics operators report that overnight parcel wagons now reach Dhaka wholesale hubs before dawn, cutting diesel transport expenses by nearly 22 percent.",
        "Railway engineers are expanding signaling automation at Bhanga junction to allow heavier container rakes next quarter."
      ],
      "Trade bodies in Khulna urged authorities to dedicate two daily refrigerated vans exclusively for perishable fish and vegetables."
    ),
    category: "business",
    author: { name: "Mahmudul Hasan", role: "Infrastructure Desk" },
    publishedAt: "2026-12-01T06:40:00+06:00",
    relativeTime: "3 hrs ago",
    readTime: "4 min read",
    image: "/images/news/padma-bridge.jpg",
    imageCaption: "A cross-river train crosses the Padma Bridge rail deck at sunrise.",
    imageCredit: "The Daily Staff",
    tags: ["Padma Bridge", "Railways", "Logistics"],
    division: "Khulna",
    district: "Jashore",
    views: 18400,
    sectionRole: "hero-sublead",
  },
  {
    slug: "chattogram-bay-terminal-dredging-enters-second-phase",
    title: "Chattogram Bay Terminal dredging enters second operational phase",
    kicker: "PORTS & TRADE",
    excerpt:
      "Deeper approach channels will allow higher-capacity container vessels to berth directly without waiting for tidal windows.",
    content: makeBody(
      "Maritime engineers in Chattogram have launched the second channel-deepening phase at the Bay Terminal project, a milestone expected to ease berth congestion.",
      [
        "Once completed, vessels with deeper drafts will dock smoothly, shaving up to 36 hours off regional turnaround schedules for garment and industrial shippers.",
        "Port officials confirmed that automated customs scanners are being installed concurrently along the outer yard perimeter."
      ],
      "Exporters described the timeline as critical to preserving competitiveness ahead of European retail replenishment cycles."
    ),
    category: "business",
    author: { name: "Sajid Hossain", role: "Chattogram Bureau" },
    publishedAt: "2026-12-01T06:10:00+06:00",
    relativeTime: "4 hrs ago",
    readTime: "4 min read",
    image: "/images/news/chittagong-port.jpg",
    imageCaption: "Gantry cranes load containers at Chattogram Port terminal.",
    imageCredit: "The Daily Staff",
    tags: ["Chattogram Port", "Shipping", "Exports"],
    division: "Chattogram",
    district: "Chattogram",
    views: 16200,
    sectionRole: "hero-sublead",
  },

  // ================= HERO SECONDARY & BRIEFS =================
  {
    slug: "green-rmg-factories-secure-european-sustainability-orders",
    title: "Green RMG units capture surging European low-carbon apparel orders",
    kicker: "APPAREL",
    excerpt:
      "Solar-assisted spinning mills in Gazipur and Narayanganj report fuller Q1 order books as EU buyers enforce strict carbon-footprint rules.",
    content: makeBody(
      "Certified LEED-platinum garment factories across Gazipur and Narayanganj are outperforming industry averages as European fashion labels tighten Scope-3 emissions mandates.",
      [
        "Factory owners who invested early in rooftop solar arrays and closed-loop water recycling say buyers are signing longer multi-season contracts.",
        "Economists note that green financing windows from the central bank helped mid-sized exporters retrofit boilers ahead of schedule."
      ],
      "Industry leaders called for unified utility grid wheeling policies so industrial parks can purchase renewable power directly."
    ),
    category: "business",
    author: { name: "Farzana Yasmin", role: "Trade Reporter" },
    publishedAt: "2026-12-01T05:50:00+06:00",
    relativeTime: "4 hrs ago",
    readTime: "4 min read",
    image: "/images/news/garment-factory.jpg",
    imageCaption: "Skilled operators work along an energy-efficient stitching floor in Gazipur.",
    imageCredit: "The Daily Staff",
    tags: ["RMG", "Sustainability", "Gazipur"],
    division: "Dhaka",
    district: "Gazipur",
    views: 19800,
    sectionRole: "hero-secondary",
  },
  {
    slug: "public-universities-adopt-unified-research-grant-portal",
    title: "Public universities roll out unified peer-reviewed research grant portal",
    kicker: "EDUCATION",
    excerpt:
      "A single transparent application system aims to cut grant disbursement delays for young STEM and humanities scholars.",
    content: makeBody(
      "Vice-chancellors and University Grants Commission officials launched an open digital portal on Tuesday designed to track academic research grants from proposal to publication.",
      [
        "Faculty members at Dhaka, Rajshahi, and Chattogram universities have long cited bureaucratic paperwork as a barrier to timely laboratory procurement.",
        "Under the new schedule, peer-review panels must issue funding decisions within 45 days of submission."
      ],
      "Early-career researchers welcomed the dedicated seed-fund track reserved for doctoral fellows."
    ),
    category: "bangladesh",
    author: { name: "Rubaiya Sultana", role: "Education Correspondent" },
    publishedAt: "2026-12-01T05:15:00+06:00",
    relativeTime: "5 hrs ago",
    readTime: "3 min read",
    image: "/images/news/university-campus.jpg",
    imageCaption: "Historic red-brick facade of Curzon Hall at the University of Dhaka.",
    imageCredit: "The Daily Staff",
    tags: ["Universities", "Research", "Education"],
    division: "Dhaka",
    district: "Dhaka",
    views: 14700,
    sectionRole: "hero-secondary",
  },
  {
    slug: "dhaka-traffic-signal-ai-pilot-shows-early-gains",
    title: "Adaptive traffic signal pilot cuts intersection wait times along Mirpur Road",
    kicker: "CIVIC TECH",
    excerpt: "Sensor-timed green waves reduced peak evening queues by 18% during a four-week trial.",
    content: makeBody(
      "Municipal traffic engineers say camera-assisted signal timing at six busy Mirpur Road intersections has begun easing chronic gridlock.",
      [
        "Unlike fixed timers, the adaptive controllers lengthen green phases dynamically when bus corridors back up.",
        "City corporation planners plan to expand the pilot to Bijoy Sarani and Gulshan Avenue in early 2027."
      ],
      "Urban transport specialists cautioned that enforcement against illegal roadside parking remains essential for sustained gains."
    ),
    category: "tech-startup",
    author: { name: "Kazi Nafis", role: "City Desk" },
    publishedAt: "2026-12-01T04:45:00+06:00",
    relativeTime: "5 hrs ago",
    readTime: "3 min read",
    image: "/images/news/dhaka-traffic.jpg",
    imageCaption: "Afternoon traffic moves along a central Dhaka thoroughfare.",
    imageCredit: "The Daily Staff",
    tags: ["Traffic", "Smart City", "Dhaka"],
    division: "Dhaka",
    district: "Dhaka",
    views: 15100,
    sectionRole: "hero-brief",
  },
  {
    slug: "central-bank-launches-instant-interbank-qr-settlement",
    title: "Instant interbank QR settlement goes live for small retail merchants",
    kicker: "FINTECH",
    excerpt: "Zero-fee micro-transactions aim to bring two million neighborhood grocers into formal digital payments.",
    content: makeBody(
      "Small shopkeepers across district towns can now receive instant settlements across mobile wallets and commercial bank apps through a unified QR standard.",
      [
        "Banking regulators waived merchant discount fees on transactions under Tk 1,000 for the next twelve months.",
        "Fintech founders expect the move to boost credit-scoring visibility for micro-enterprises."
      ],
      "Consumer rights groups urged clear transaction receipts in Bangla and English across all participating apps."
    ),
    category: "tech-startup",
    author: { name: "Shafin Ahmed", role: "Tech & Startup Desk" },
    publishedAt: "2026-12-01T04:10:00+06:00",
    relativeTime: "6 hrs ago",
    readTime: "3 min read",
    image: "/images/news/voices-2.jpg",
    imageCaption: "A merchant scans a mobile payment terminal during digital onboarding.",
    imageCredit: "The Daily Staff",
    tags: ["Fintech", "QR Payments", "Banking"],
    division: "Dhaka",
    district: "Narayanganj",
    views: 13800,
    sectionRole: "hero-brief",
  },

  // ================= TOP NEWS RAIL (7 ITEMS) =================
  {
    slug: "sylhet-tea-estates-record-brisk-winter-auction-prices",
    title: "Sylhet tea estates see brisk winter auction demand on export rebound",
    kicker: "COMMODITIES",
    excerpt: "Improved leaf grading lifted average prices at the Sreemangal auction floor by 11 percent.",
    content: makeBody(
      "Tea planters across Sylhet and Moulvibazar reported stronger buyer turnout at this week's Sreemangal auction as Middle Eastern and domestic blenders competed for premium grades.",
      [
        "Estate managers credited favorable late-October rainfall for crisp leaf density.",
        "Workers' welfare committees simultaneously reminded garden owners to finalize winter ration distributions on schedule."
      ],
      "Export brokers expect steady momentum through the final auction cycles of December."
    ),
    category: "business",
    author: { name: "Kamrul Islam", role: "Sylhet Correspondent" },
    publishedAt: "2026-12-01T08:10:00+06:00",
    relativeTime: "1 hr ago",
    readTime: "3 min read",
    image: "/images/news/focus-4.jpg",
    imageCaption: "Workers tend lush tea slopes in Moulvibazar.",
    imageCredit: "The Daily Staff",
    tags: ["Tea", "Sylhet", "Agriculture"],
    division: "Sylhet",
    district: "Moulvibazar",
    views: 11200,
    sectionRole: "top-news",
  },
  {
    slug: "winter-fog-disrupts-northern-highway-ferry-crossings",
    title: "Dense river fog slows early-morning ferry crossings on Paturia-Daulatdia route",
    kicker: "TRANSPORT",
    excerpt: "Visibility fell below 50 meters before 7 am, prompting precautionary suspensions for heavy trucks.",
    content: makeBody(
      "Thick seasonal fog blanketed river basins overnight, temporarily halting ferry movements across Paturia-Daulatdia and Aricha-Kazirhat.",
      [
        "Operations resumed once sunlight cleared the main navigational buoys around 8:15 am.",
        "Highway police advised long-haul buses to maintain fog beacons along the Jamuna approach roads."
      ],
      "River transport officials said high-beam radar beacons are now active on twelve flagship ferries."
    ),
    category: "bangladesh",
    author: { name: "Tariqul Alam", role: "Regional Desk" },
    publishedAt: "2026-12-01T07:45:00+06:00",
    relativeTime: "2 hrs ago",
    readTime: "2 min read",
    image: "/images/news/focus-2.jpg",
    imageCaption: "Morning haze settles over commuter roads at dawn.",
    imageCredit: "The Daily Staff",
    tags: ["Weather", "Ferry", "Manikganj"],
    division: "Dhaka",
    district: "Manikganj",
    views: 15900,
    isBreaking: true,
    sectionRole: "top-news",
  },
  {
    slug: "rajshahi-silk-weavers-launch-geographical-indication-label",
    title: "Rajshahi silk cooperatives unveil verified GI authenticity tags",
    kicker: "HERITAGE",
    excerpt: "QR-coded weave certificates aim to protect authentic sericulture artisans from synthetic imitations.",
    content: makeBody(
      "Traditional silk weavers in Rajshahi have introduced tamper-proof Geographical Indication tags linking every sari to its loom cooperative.",
      [
        "Buyers can scan the woven label to verify yarn origin, dye batch, and artisan guild.",
        "Chamber leaders believe the certification will open direct boutique exports to Europe and Japan."
      ],
      "Training workshops on natural vegetable dyes are scheduled across Chapainawabganj next month."
    ),
    category: "lifestyle",
    author: { name: "Shamima Akter", role: "Rajshahi Bureau" },
    publishedAt: "2026-12-01T07:15:00+06:00",
    relativeTime: "3 hrs ago",
    readTime: "3 min read",
    image: "/images/news/focus-9.jpg",
    imageCaption: "Artisans preserve heritage craft techniques in Rajshahi.",
    imageCredit: "The Daily Staff",
    tags: ["Rajshahi Silk", "Craft", "GI Tag"],
    division: "Rajshahi",
    district: "Rajshahi",
    views: 9800,
    sectionRole: "top-news",
  },
  {
    slug: "coxs-bazar-marine-drive-solar-lighting-completed",
    title: "Solar coastal lighting installed along 40km stretch of Marine Drive",
    kicker: "TOURISM",
    excerpt: "Turtle-friendly amber LEDs improve night safety without disturbing nesting beaches.",
    content: makeBody(
      "Local engineering teams have completed installing low-glare solar streetlights along a forty-kilometer corridor of the Cox's Bazar-Teknaf Marine Drive.",
      [
        "Marine biologists consulted on the amber spectrum fixtures to avoid disorienting sea turtle hatchlings.",
        "Hospitality operators expect safer evening travel during the peak December tourism season."
      ],
      "District authorities also deployed mobile waste-collection units near major beach access points."
    ),
    category: "bangladesh",
    author: { name: "Imran Kabir", role: "Cox's Bazar Correspondent" },
    publishedAt: "2026-12-01T06:55:00+06:00",
    relativeTime: "3 hrs ago",
    readTime: "3 min read",
    image: "/images/news/focus-7.jpg",
    imageCaption: "Fishing boats rest along the shoreline near Cox's Bazar.",
    imageCredit: "The Daily Staff",
    tags: ["Cox's Bazar", "Tourism", "Conservation"],
    division: "Chattogram",
    district: "Cox's Bazar",
    views: 12300,
    sectionRole: "top-news",
  },
  {
    slug: "rangpur-cold-storage-expansion-stabilizes-potato-prices",
    title: "New solar cold-storage hubs in Rangpur help stabilize winter potato prices",
    kicker: "RURAL ECONOMY",
    excerpt: "Cooperative-run cooling chambers cut post-harvest losses for northern smallholders by a third.",
    content: makeBody(
      "Agricultural cooperatives in Rangpur and Dinajpur have commissioned six modular solar-hybrid cold storage units ahead of the winter harvest peak.",
      [
        "Farmers who previously had to sell immediately at low farm-gate prices can now hold stock safely for four months.",
        "Market analysts say steadier regional supply is already curbing wholesale volatility."
      ],
      "Agritech startups are pairing the storage hubs with direct buyer auctions."
    ),
    category: "business",
    author: { name: "Mizanur Rahman", role: "Rangpur Correspondent" },
    publishedAt: "2026-12-01T06:30:00+06:00",
    relativeTime: "4 hrs ago",
    readTime: "3 min read",
    image: "/images/news/spotlight-market.jpg",
    imageCaption: "Fresh produce sorted at a wholesale agricultural market.",
    imageCredit: "The Daily Staff",
    tags: ["Rangpur", "Cold Storage", "Agriculture"],
    division: "Rangpur",
    district: "Rangpur",
    views: 10900,
    sectionRole: "top-news",
  },
  {
    slug: "mymensingh-river-erosion-protection-work-begins",
    title: "Emergency Brahmaputra bank protection starts near Jamalpur and Mymensingh",
    kicker: "RIVERS",
    excerpt: "Geobag revetments aim to shield three riverside schools and 1,200 homesteads before next monsoon.",
    content: makeBody(
      "Water Development Board engineers have begun placing concrete blocks and sand-filled geobags along vulnerable bends of the Old Brahmaputra River.",
      [
        "Community elders in Jamalpur and Mymensingh welcomed the winter dry-season start, noting earlier interventions often arrived too late.",
        "Drone bathymetry surveys are mapping deep scour holes weekly."
      ],
      "Local lawmakers pledged continuous oversight of contractor quality."
    ),
    category: "bangladesh",
    author: { name: "Sohel Rana", role: "Mymensingh Correspondent" },
    publishedAt: "2026-12-01T06:05:00+06:00",
    relativeTime: "4 hrs ago",
    readTime: "3 min read",
    image: "/images/news/focus-3.jpg",
    imageCaption: "Boats cross calm winter currents along a wide river bend.",
    imageCredit: "The Daily Staff",
    tags: ["Brahmaputra", "Erosion", "Mymensingh"],
    division: "Mymensingh",
    district: "Mymensingh",
    views: 8700,
    sectionRole: "top-news",
  },
  {
    slug: "barishal-floating-guava-markets-digital-tourism-map",
    title: "Barishal launches eco-tourism trail map for southern riverine canals",
    kicker: "TRAVEL",
    excerpt: "Community homestays and zero-plastic boat tours open across Jhalokati and Pirojpur.",
    content: makeBody(
      "Tourism planners in Barishal unveiled an interactive trail map connecting floating markets, centuries-old mosques, and orchard canals across the southern delta.",
      [
        "Boatmen cooperatives agreed to adopt electric-assisted quiet engines on narrow heritage creeks.",
        "District hotels reported brisk December bookings from domestic photography groups."
      ],
      "Local entrepreneurs hope year-round river trails diversify incomes beyond the monsoon guava season."
    ),
    category: "lifestyle",
    author: { name: "Anisur Rahman", role: "Barishal Correspondent" },
    publishedAt: "2026-12-01T05:35:00+06:00",
    relativeTime: "5 hrs ago",
    readTime: "3 min read",
    image: "/images/news/focus-8.jpg",
    imageCaption: "Passenger boats moor along a southern river terminal.",
    imageCredit: "The Daily Staff",
    tags: ["Barishal", "Eco-Tourism", "Delta"],
    division: "Barishal",
    district: "Barishal",
    views: 9400,
    sectionRole: "top-news",
  },

  // ================= MASTHEAD & QUICK TEASER STRIP =================
  {
    slug: "editors-pick-reclaiming-dhakas-vanishing-urban-canals",
    title: "Reclaiming Dhaka's vanishing urban canals for flood resilience",
    kicker: "SPECIAL REPORT",
    excerpt: "Inside the civic coalition mapping 26 encroached waterways to restore natural drainage.",
    content: makeBody(
      "Hydrologists and neighborhood volunteers have spent eight months walking the remnants of Dhaka's historic khals, documenting how concrete culverts choked natural stormwater channels.",
      [
        "Their newly released GIS atlas identifies 44 bottleneck points where restoring open retention ponds could halve neighborhood waterlogging.",
        "City engineers have already begun dredging three priority stretches in Mohammadpur and Mirpur."
      ],
      "Urbanists argue that green walkways along restored banks can turn forgotten drains into lively public parks."
    ),
    category: "spotlight",
    author: { name: "Laila Hossain", role: "Senior Features Writer" },
    publishedAt: "2026-12-01T08:00:00+06:00",
    relativeTime: "2 hrs ago",
    readTime: "7 min read",
    image: "/images/news/focus-5.jpg",
    imageCaption: "Restored urban waterfront along Hatirjheel at dusk.",
    imageCredit: "The Daily Staff",
    tags: ["Urban Planning", "Canals", "Dhaka"],
    division: "Dhaka",
    district: "Dhaka",
    views: 24300,
    sectionRole: "masthead-teaser",
  },
  {
    slug: "ai-diagnostics-reach-upazila-health-complexes",
    title: "Portable AI chest-screening tools reach 40 rural health clinics",
    kicker: "HEALTH TECH",
    excerpt: "Cloud-free diagnostic tablets help community physicians spot tuberculosis within minutes.",
    content: makeBody(
      "Rural physicians at forty upazila health complexes are testing battery-powered digital X-ray analyzers designed to flag early respiratory infections even without high-speed internet.",
      [
        "Pilot results in Bogura and Sunamganj cut patient referral wait times from ten days to under two hours.",
        "Public health directors confirmed plans to double deployment across coastal islands next spring."
      ],
      "Medical technologists emphasized that local doctors retain final clinical oversight on every scan."
    ),
    category: "tech-startup",
    author: { name: "Dr. Samira Khan", role: "Health & Science Desk" },
    publishedAt: "2026-12-01T07:30:00+06:00",
    relativeTime: "2 hrs ago",
    readTime: "4 min read",
    image: "/images/news/voices-4.jpg",
    imageCaption: "Solar-powered equipment supports rural infrastructure.",
    imageCredit: "The Daily Staff",
    tags: ["Health Tech", "AI", "Rural Health"],
    division: "Rajshahi",
    district: "Bogura",
    views: 17600,
    sectionRole: "masthead-teaser",
  },
  {
    slug: "national-book-fair-prep-begins-with-independent-press-pavilion",
    title: "Independent publishers get dedicated pavilion ahead of winter book fair",
    kicker: "CULTURE",
    excerpt: "Small literary presses from Chattogram, Sylhet, and Rajshahi secure expanded display booths.",
    content: makeBody(
      "Cultural organizers unveiled preliminary floor plans for the upcoming winter book fair, carving out a prime central zone for independent regional publishers.",
      [
        "Young translators and poetry collectives praised the lower stall fees.",
        "Organizers also announced accessible ramps and audio-book listening corners across the grounds."
      ],
      "Manuscript submissions for debut fiction awards close later this month."
    ),
    category: "entertainment",
    author: { name: "Farhana Karim", role: "Arts & Books Editor" },
    publishedAt: "2026-12-01T06:20:00+06:00",
    relativeTime: "4 hrs ago",
    readTime: "3 min read",
    image: "/images/news/voices-3.jpg",
    imageCaption: "Readers browse newly cataloged volumes in a Dhaka library.",
    imageCredit: "The Daily Staff",
    tags: ["Books", "Publishing", "Culture"],
    division: "Dhaka",
    district: "Dhaka",
    views: 11800,
    sectionRole: "quick-strip",
  },
  {
    slug: "startup-incubator-opens-chattogram-maritime-tech-lab",
    title: "Chattogram incubator opens maritime logistics and green-port lab",
    kicker: "STARTUPS",
    excerpt: "Twelve early-stage teams win seed grants to automate container yard scheduling.",
    content: makeBody(
      "A new technology incubator near Agrabad has opened its doors to founders building software for port logistics, cold-chain tracking, and maritime safety.",
      [
        "Selected startups receive six months of workspace, mentorship from shipping veterans, and sandbox access to anonymized cargo manifests.",
        "Demo day is slated for late March."
      ],
      "Founders said proximity to the port gives regional engineers an edge over overseas software vendors."
    ),
    category: "tech-startup",
    author: { name: "Rafiul Karim", role: "Startup Reporter" },
    publishedAt: "2026-12-01T05:55:00+06:00",
    relativeTime: "4 hrs ago",
    readTime: "3 min read",
    image: "/images/news/business-cargo.jpg",
    imageCaption: "Cargo vessels operate along southern maritime corridors.",
    imageCredit: "The Daily Staff",
    tags: ["Startups", "Maritime", "Chattogram"],
    division: "Chattogram",
    district: "Chattogram",
    views: 10300,
    sectionRole: "quick-strip",
  },
  {
    slug: "womens-football-camp-adds-regional-scouting-centers",
    title: "Women's football academy adds four regional scouting hubs",
    kicker: "FOOTBALL",
    excerpt: "New grassroots turf centers in Tangail, Satkhira, Dinajpur, and Rangamati open trials.",
    content: makeBody(
      "Following consecutive regional tournament triumphs, national football officials are decentralizing youth player development with four new regional academies.",
      [
        "Certified coaches and sports nutritionists will oversee year-round training for under-15 and under-17 squads.",
        "Trials begin next Friday with travel stipends for rural school athletes."
      ],
      "Former national captains lauded the move as vital for sustaining squad depth."
    ),
    category: "sports",
    author: { name: "Zahirul Haque", role: "Sports Desk" },
    publishedAt: "2026-12-01T05:25:00+06:00",
    relativeTime: "5 hrs ago",
    readTime: "3 min read",
    image: "/images/news/sports-cricket.jpg",
    imageCaption: "Floodlights illuminate a national stadium ahead of training.",
    imageCredit: "The Daily Staff",
    tags: ["Women's Football", "Sports", "Youth"],
    division: "Rangpur",
    district: "Dinajpur",
    views: 13200,
    sectionRole: "quick-strip",
  },
  {
    slug: "heritage-conservationists-restore-old-dhaka-courtyard-mansions",
    title: "Architects restore 19th-century courtyard mansions in Old Dhaka",
    kicker: "HERITAGE",
    excerpt: "Lime-mortar craftspeople revive delicate stucco facades into community libraries.",
    content: makeBody(
      "A coalition of conservation architects and neighborhood trustees has completed structural stabilization on three historic merchant houses near Sutrapur.",
      [
        "Using traditional surki and lime plaster rather than modern cement, artisans preserved original ventilation lattices.",
        "One restored courtyard now hosts evening reading rooms and neighborhood exhibitions."
      ],
      "Tour walks will open to weekend visitors starting this Friday."
    ),
    category: "lifestyle",
    author: { name: "Nusrat Jahan", role: "Architecture & Living" },
    publishedAt: "2026-12-01T04:50:00+06:00",
    relativeTime: "5 hrs ago",
    readTime: "4 min read",
    image: "/images/news/spotlight-heritage.jpg",
    imageCaption: "Historic Mughal and colonial masonry landmarks in Old Dhaka.",
    imageCredit: "The Daily Staff",
    tags: ["Heritage", "Architecture", "Old Dhaka"],
    division: "Dhaka",
    district: "Dhaka",
    views: 14100,
    sectionRole: "quick-strip",
  },

  // ================= SPOTLIGHT SECTION =================
  {
    slug: "women-led-local-councils-reshape-disaster-preparedness",
    title: "In flood-prone chars, women-led councils are rewriting disaster preparedness",
    kicker: "GRASSROOTS",
    excerpt:
      "From solar storm radios to elevated seed banks, rural women's committees along the Jamuna have cut emergency evacuation times in half.",
    content: makeBody(
      "GAIBANDHA — Long before sirens sound from district headquarters, members of the Char Fulchhari Women's Preparedness Network are already checking solar battery banks and waterproof document pouches.",
      [
        "Over the past four monsoon cycles, twenty-two river-island committees have built raised plinths for livestock and stocked community boats with oral rehydration kits.",
        "Local union council leaders say early household warnings led by women volunteers slashed livestock losses by nearly 60 percent during last August's flood crest.",
        "Sociologists studying delta adaptation point out that placing disaster budgets directly in community-managed accounts delivers faster results than top-down relief convoys."
      ],
      "Now, neighboring districts across Kurigram and Sirajganj are adopting the same training handbook."
    ),
    pullQuote:
      "When women hold the early-warning radio and the boat schedule, every household on the char moves before the water rises.",
    category: "spotlight",
    author: { name: "Taslima Begum", role: "Special Correspondent" },
    publishedAt: "2026-12-01T06:00:00+06:00",
    relativeTime: "4 hrs ago",
    readTime: "7 min read",
    image: "/images/news/spotlight-portrait.jpg",
    imageCaption: "Community organizers review seasonal flood-preparedness maps at a village workshop.",
    imageCredit: "The Daily Staff",
    tags: ["Spotlight", "Women Leadership", "Disaster Resilience", "Gaibandha"],
    division: "Rangpur",
    district: "Gaibandha",
    views: 31200,
    sectionRole: "spotlight-lead",
  },
  {
    slug: "inside-dhakas-midnight-wholesale-supply-chain",
    title: "Inside Dhaka's midnight wholesale markets: Who sets the morning kitchen price?",
    kicker: "ECONOMY",
    excerpt:
      "Tracking a truckload of winter vegetables from Bogura to Karwan Bazar reveals where middleman margins—and cold-chain gaps—inflate urban food bills.",
    content: makeBody(
      "At 1:30 am beneath the sodium lamps of Karwan Bazar, dozens of heavily laden trucks from Bogura, Jashore, and Munshiganj unload crates of cauliflower, tomatoes, and green chilies.",
      [
        "By following one farmer's consignment across four hands before dawn, The Daily Staff documented how informal toll points, lack of crate standardization, and overnight spoilage add up to 38 percent to retail prices.",
        "Wholesale traders say designated parking bays and transparent digital auction boards could strip out unnecessary brokerage layers."
      ],
      "Economists warn that without modern regional packhouses, inflation relief will remain temporary."
    ),
    category: "spotlight",
    author: { name: "Rafiqul Islam", role: "Investigative Desk" },
    publishedAt: "2026-12-01T05:00:00+06:00",
    relativeTime: "5 hrs ago",
    readTime: "8 min read",
    image: "/images/news/spotlight-market.jpg",
    imageCaption: "Nighttime traders sort fresh agricultural produce in central Dhaka.",
    imageCredit: "The Daily Staff",
    tags: ["Food Prices", "Supply Chain", "Inflation", "Dhaka"],
    division: "Dhaka",
    district: "Dhaka",
    views: 35600,
    sectionRole: "spotlight-lead",
  },
  {
    slug: "video-how-solar-microgrids-power-remote-island-schools",
    title: "How solar microgrids keep remote char classrooms lit through winter",
    kicker: "DOCUMENTARY",
    excerpt: "A three-minute field dispatch from Bhola's outer islands where clean energy powers digital labs.",
    content: makeBody(
      "On Bhola's southern river islands, ferry delays once meant weeks without generator fuel. Today, community-owned solar microgrids power twelve primary schools and evening adult literacy centers.",
      [
        "Teachers say reliable electricity allowed them to introduce evening science tutoring and charge solar study lanterns for students.",
        "Maintenance technicians trained from within the village keep uptime above 98 percent."
      ],
      "Energy researchers see island microgrids as a blueprint for climate-resilient rural electrification."
    ),
    category: "videos",
    author: { name: "Video Desk", role: "Multimedia Unit" },
    publishedAt: "2026-12-01T04:30:00+06:00",
    relativeTime: "6 hrs ago",
    readTime: "3 min watch",
    image: "/images/news/voices-4.jpg",
    imageCaption: "Solar arrays installed along coastal embankments generate clean community power.",
    imageCredit: "The Daily Staff",
    tags: ["Solar Energy", "Bhola", "Video"],
    division: "Barishal",
    district: "Bhola",
    views: 22900,
    isVideo: true,
    videoDuration: "03:45",
    sectionRole: "spotlight-video",
  },
  {
    slug: "sundarbans-honey-collectors-adapt-to-shifting-tides",
    title: "Guardians of the mangrove: Honey collectors adapt to shifting Sundarbans tides",
    kicker: "FEATURE",
    excerpt: "Traditional mowalis navigate narrower seasonal permits and changing blossom calendars.",
    content: makeBody(
      "Every spring and winter, licensed honey gatherers enter the Sundarbans mangrove channels under strict forest department guidelines.",
      [
        "Veteran collectors note that erratic cyclones have shifted nectar blooms by nearly three weeks compared to a decade ago.",
        "Fair-trade bottling collectives in Satkhira now guarantee higher farm-gate prices for certified wild mangrove honey."
      ],
      "Conservationists say sustainable livelihoods remain the forest's strongest protection against poaching."
    ),
    category: "spotlight",
    author: { name: "Sadia Afrin", role: "Environment Desk" },
    publishedAt: "2026-11-30T22:00:00+06:00",
    relativeTime: "12 hrs ago",
    readTime: "5 min read",
    image: "/images/news/focus-1.jpg",
    imageCaption: "Wooden boats glide through calm mangrove waterways in the Sundarbans.",
    imageCredit: "The Daily Staff",
    tags: ["Sundarbans", "Khulna", "Conservation"],
    division: "Khulna",
    district: "Bagerhat",
    views: 19400,
    sectionRole: "spotlight-grid",
  },
  {
    slug: "preserving-lalbagh-and-mughal-riverfronts",
    title: "Mapping the forgotten Mughal riverfronts of Dhaka's south bank",
    kicker: "HERITAGE",
    excerpt: "Historians call for an integrated heritage promenade linking Lalbagh Fort, Bara Katra, and Ahsan Manzil.",
    content: makeBody(
      "Walkable heritage corridors could transform Old Dhaka's historic monuments from isolated islands in traffic into a cohesive cultural district.",
      [
        "Urban historians presented a phased pedestrianization blueprint to municipal planners this week.",
        "Shopkeepers along Islampur expressed cautious support provided delivery hours remain protected before 9 am."
      ],
      "Pilot weekend car-free hours are under review for January."
    ),
    category: "spotlight",
    author: { name: "Tahmidul Islam", role: "Heritage Correspondent" },
    publishedAt: "2026-11-30T20:15:00+06:00",
    relativeTime: "14 hrs ago",
    readTime: "5 min read",
    image: "/images/news/spotlight-heritage.jpg",
    imageCaption: "Sandstone arches and Mughal brickwork stand intact at Lalbagh Fort.",
    imageCredit: "The Daily Staff",
    tags: ["Lalbagh", "History", "Dhaka"],
    division: "Dhaka",
    district: "Dhaka",
    views: 16800,
    sectionRole: "spotlight-grid",
  },
  {
    slug: "bengali-folk-theatre-troupes-draw-urban-youth",
    title: "Why centuries-old folk theatre troupes are packing university auditoriums",
    kicker: "ARTS",
    excerpt: "Contemporary stage directors are blending Jatra percussion with minimalist modern lighting.",
    content: makeBody(
      "Across Dhaka, Chattogram, and Mymensingh, sold-out weekend performances are signaling a quiet renaissance in Bengali folk theatre.",
      [
        "Young playwrights are stripping away bloated amplification to spotlight acoustic dotara, bamboo flutes, and sharp social satire.",
        "Student cultural clubs have funded twelve touring fellowships for rural master performers."
      ],
      "Regional festivals continue through late December."
    ),
    category: "spotlight",
    author: { name: "Farhana Karim", role: "Arts & Books Editor" },
    publishedAt: "2026-11-30T19:00:00+06:00",
    relativeTime: "15 hrs ago",
    readTime: "4 min read",
    image: "/images/news/spotlight-arts.jpg",
    imageCaption: "Performers celebrate traditional Bengali music and theatre on stage.",
    imageCredit: "The Daily Staff",
    tags: ["Theatre", "Folk Arts", "Culture"],
    division: "Mymensingh",
    district: "Jamalpur",
    views: 14500,
    sectionRole: "spotlight-grid",
  },
  {
    slug: "sadarghat-night-shift-stories-from-river-terminals",
    title: "The night shift at Sadarghat: Stories from Bangladesh's busiest river gateway",
    kicker: "PHOTO ESSAY",
    excerpt: "Porters, launch captains, and tea vendors keep southern river transit running until sunrise.",
    content: makeBody(
      "Long after Dhaka's office districts quiet down, Sadarghat terminal hums with gangplank whistles, cargo trolleys, and steaming kettles.",
      [
        "Over 80,000 passengers pass through the piers on busy winter weekends bound for Barishal, Bhola, and Chandpur.",
        "Veterans of the riverfront say upgraded weather-radar alerts have made night navigation far safer than a decade ago."
      ],
      "Morning commuters step ashore before 6 am as the cycle begins anew."
    ),
    category: "spotlight",
    author: { name: "Mehedi Hasan", role: "Staff Photojournalist" },
    publishedAt: "2026-11-30T18:00:00+06:00",
    relativeTime: "16 hrs ago",
    readTime: "5 min read",
    image: "/images/news/focus-8.jpg",
    imageCaption: "Passenger launches align along the Sadarghat terminal piers.",
    imageCredit: "The Daily Staff",
    tags: ["Sadarghat", "River Transport", "Dhaka"],
    division: "Dhaka",
    district: "Dhaka",
    views: 18700,
    sectionRole: "spotlight-grid",
  },

  // ================= 4-COLUMN CATEGORY SHOWCASE: OPINION =================
  {
    slug: "opinion-planet-over-profit-climate-finance-imperative",
    title: "Planet over profit: Why climate finance must become grant-first",
    kicker: "EDITORIAL",
    excerpt: "Loan-heavy climate pledges deepen debt burdens for vulnerable delta nations.",
    content: makeBody(
      "Developing economies on the frontlines of sea-level rise cannot borrow their way out of a climate crisis they did not create.",
      [
        "Recent global climate balance sheets show nearly seventy percent of adaptation flows still arrive as interest-bearing loans rather than transparent grants.",
        "Bangladesh's negotiating teams rightly insist that loss-and-damage mechanisms must fund local embankments and crop resilience directly."
      ],
      "True climate solidarity demands predictable grants, not recycled debt instruments."
    ),
    category: "opinion",
    author: { name: "Editorial Board", role: "The Daily Staff" },
    publishedAt: "2026-12-01T06:00:00+06:00",
    relativeTime: "4 hrs ago",
    readTime: "4 min read",
    image: "/images/news/opinion-climate.jpg",
    imageCaption: "Youth climate advocates call for equitable adaptation finance.",
    imageCredit: "The Daily Staff / File",
    tags: ["Editorial", "Climate Finance", "Policy"],
    views: 26400,
    sectionRole: "category-lead",
  },
  {
    slug: "opinion-reforming-municipal-tax-to-fund-walkable-cities",
    title: "Reforming municipal property taxes to build genuinely walkable cities",
    kicker: "COMMENTARY",
    excerpt: "Without predictable local revenue, city corporations cannot maintain sidewalks or parks.",
    content: makeBody(
      "Every discussion about Dhaka's sidewalks eventually collides with municipal finance.",
      [
        "Transparent digital property valuation and dedicated sidewalk maintenance funds can align citizen taxpayers with visible neighborhood improvements."
      ],
      "Decentralized accountability starts when city halls publish ward-by-ward spending."
    ),
    category: "opinion",
    author: { name: "Prof. Shireen Akhter", role: "Urban Policy Columnist" },
    publishedAt: "2026-11-30T17:00:00+06:00",
    relativeTime: "17 hrs ago",
    readTime: "5 min read",
    image: "/images/news/dhaka-traffic.jpg",
    imageCaption: "Dense street corridors require pedestrian-first municipal planning.",
    imageCredit: "The Daily Staff",
    tags: ["Urban Policy", "Taxation", "Opinion"],
    views: 11500,
  },
  {
    slug: "opinion-vocational-curricula-must-match-green-manufacturing",
    title: "Vocational curricula must catch up with green manufacturing",
    kicker: "ANALYSIS",
    excerpt: "Polytechnic graduates need hands-on training in solar automation and industrial efficiency.",
    content: makeBody(
      "Factories across Bangladesh are investing heavily in automated energy monitoring, yet technical curricula lag by nearly a decade.",
      [
        "Partnering polytechnic institutes directly with industrial zones will raise wages and reduce reliance on expatriate technicians."
      ],
      "Skills policy is industrial policy."
    ),
    category: "opinion",
    author: { name: "Dr. Ashraful Karim", role: "Guest Columnist" },
    publishedAt: "2026-11-30T14:00:00+06:00",
    relativeTime: "20 hrs ago",
    readTime: "4 min read",
    image: "/images/news/garment-factory.jpg",
    imageCaption: "Modern industrial floors increasingly rely on automated energy controls.",
    imageCredit: "The Daily Staff",
    tags: ["Education", "Skills", "Industry"],
    views: 9200,
  },
  {
    slug: "opinion-public-libraries-are-our-quietest-civic-anchors",
    title: "Public libraries remain our quietest and most vital civic anchors",
    kicker: "ESSAY",
    excerpt: "District reading rooms need evening hours, fast Wi-Fi, and fresh Bengali translations.",
    content: makeBody(
      "In an era of fragmented social feeds, district public libraries offer something rare: free, unhurried access to verified knowledge.",
      [
        "Modest municipal grants for modern lighting and digital archives can turn sleepy halls into bustling youth hubs."
      ],
      "Every upazila town deserves a well-lit reading room open past 8 pm."
    ),
    category: "opinion",
    author: { name: "Mehnaz Tabassum", role: "Literary Columnist" },
    publishedAt: "2026-11-30T11:00:00+06:00",
    relativeTime: "23 hrs ago",
    readTime: "4 min read",
    image: "/images/news/voices-3.jpg",
    imageCaption: "Community reading shelves inside a public library.",
    imageCredit: "The Daily Staff",
    tags: ["Libraries", "Civic Life", "Books"],
    views: 8800,
  },
  {
    slug: "opinion-transparent-data-for-clean-air-accountability",
    title: "Why open real-time air quality sensors belong at every school gate",
    kicker: "PUBLIC HEALTH",
    excerpt: "Publicly visible PM2.5 dashboards empower parents and accelerate brick-kiln enforcement.",
    content: makeBody(
      "Winter smog arrives like clockwork every December, yet neighborhood-level air data remains scarce.",
      [
        "Installing calibrated sensors at public schools builds civic consensus for cleaner construction dust rules and kiln modernization."
      ],
      "What cities measure openly, citizens help fix."
    ),
    category: "opinion",
    author: { name: "Zafar Iqbal Chowdhury", role: "Contributing Editor" },
    publishedAt: "2026-11-29T18:00:00+06:00",
    relativeTime: "1 day ago",
    readTime: "4 min read",
    image: "/images/news/focus-2.jpg",
    imageCaption: "Winter haze settles over urban streets during morning rush hour.",
    imageCredit: "The Daily Staff",
    tags: ["Air Quality", "Health", "Environment"],
    views: 10400,
  },

  // ================= 4-COLUMN CATEGORY SHOWCASE: BUSINESS =================
  {
    slug: "dse-index-rebounds-on-banking-and-pharma-earnings",
    title: "DSEX rebounds as banking, pharma stocks lead steady institutional buying",
    kicker: "MARKETS",
    excerpt: "Turnover crossed Tk 780 crore in Motijheel as quarterly export earnings beat forecasts.",
    content: makeBody(
      "The Dhaka Stock Exchange benchmark index closed 1.4 percent higher Tuesday, buoyed by steady institutional accumulation in top-tier commercial banks and pharmaceutical exporters.",
      [
        "Market analysts attributed the improved sentiment to stabilizing foreign exchange reserves and stronger inward remittances through official banking channels.",
        "Pharmaceutical shares gained 2.8 percent following new regulatory approvals in Southeast Asian markets."
      ],
      "Brokerage houses expect selective buying to continue ahead of year-end dividend declarations."
    ),
    category: "business",
    author: { name: "Rezaul Karim", role: "Markets Editor" },
    publishedAt: "2026-12-01T07:00:00+06:00",
    relativeTime: "3 hrs ago",
    readTime: "4 min read",
    image: "/images/news/business-stock.jpg",
    imageCaption: "Financial district towers along Motijheel Commercial Area in Dhaka.",
    imageCredit: "The Daily Staff",
    tags: ["DSE", "Stock Market", "Banking"],
    division: "Dhaka",
    district: "Dhaka",
    views: 23400,
    sectionRole: "category-lead",
  },
  {
    slug: "remittance-inflows-post-14-percent-november-surge",
    title: "Inward remittances post 14% November surge via formal banking apps",
    kicker: "MACROECONOMY",
    excerpt: "Instant mobile wallet settlement narrows gap with informal channels.",
    content: makeBody(
      "Expatriate workers sent home over $2.35 billion in November, marking a fourteen percent year-on-year rise aided by streamlined banking apps.",
      [
        "Commercial banks reported faster instant settlement directly into rural beneficiary accounts."
      ],
      "Economists project steady reserve accumulation into Q1."
    ),
    category: "business",
    author: { name: "Sadia Islam", role: "Banking Correspondent" },
    publishedAt: "2026-11-30T19:30:00+06:00",
    relativeTime: "14 hrs ago",
    readTime: "3 min read",
    image: "/images/news/voices-2.jpg",
    imageCaption: "Digital remittance apps accelerate formal transfers.",
    imageCredit: "The Daily Staff",
    tags: ["Remittance", "Banking", "Economy"],
    views: 17100,
  },
  {
    slug: "bangladesh-pharma-exports-expand-latin-america",
    title: "Local drugmakers win new bioequivalence approvals in Latin America",
    kicker: "EXPORTS",
    excerpt: "Specialized oncology and inhaler lines open high-margin export corridors.",
    content: makeBody(
      "Three leading Bangladeshi pharmaceutical manufacturers secured fresh regulatory registrations across Brazil and Chile this quarter.",
      [
        "Industry executives say shifting from basic generics toward specialty formulations is boosting per-unit export margins."
      ],
      "Export Promotion Bureau figures show pharma shipments up 19 percent year-to-date."
    ),
    category: "business",
    author: { name: "Farzana Yasmin", role: "Trade Reporter" },
    publishedAt: "2026-11-30T15:30:00+06:00",
    relativeTime: "18 hrs ago",
    readTime: "3 min read",
    image: "/images/news/business-cargo.jpg",
    imageCaption: "Export consignments await customs clearance for overseas shipment.",
    imageCredit: "The Daily Staff",
    tags: ["Pharmaceuticals", "Exports", "Trade"],
    views: 12100,
  },
  {
    slug: "narayanganj-inland-container-depot-adds-automated-cranes",
    title: "Inland river container terminal adds automated yard cranes",
    kicker: "LOGISTICS",
    excerpt: "River barges cut highway congestion between Chattogram and central industrial belts.",
    content: makeBody(
      "Two new rail-mounted gantry cranes have entered service at the Pangaon inland river terminal, doubling daily container handling capacity.",
      [
        "Manufacturers in Narayanganj say river barges offer lower carbon emissions and predictable customs clearance."
      ],
      "Port planners expect barge volume to climb 25 percent in 2027."
    ),
    category: "business",
    author: { name: "Sajid Hossain", role: "Business Desk" },
    publishedAt: "2026-11-30T12:00:00+06:00",
    relativeTime: "22 hrs ago",
    readTime: "3 min read",
    image: "/images/news/chittagong-port.jpg",
    imageCaption: "Container cranes transfer cargo along river and port terminals.",
    imageCredit: "The Daily Staff",
    tags: ["Logistics", "Narayanganj", "Shipping"],
    division: "Dhaka",
    district: "Narayanganj",
    views: 9500,
  },

  // ================= 4-COLUMN CATEGORY SHOWCASE: SPORTS =================
  {
    slug: "tigers-pace-quartet-sharpens-reverse-swing-mirpur-camp",
    title: "Tigers pace quartet sharpens reverse-swing drills ahead of winter Test series",
    kicker: "CRICKET",
    excerpt: "Bowling coaches emphasize disciplined fourth-stump lines and sustained spell intensity at Sher-e-Bangla.",
    content: makeBody(
      "MIRPUR — Bangladesh's fast-bowling unit spent three intense hours under overcast skies Tuesday fine-tuning old-ball reverse swing ahead of next week's opening Test.",
      [
        "Pace spearheads worked closely with video analysts to disguise slower cutters while keeping speeds above 140 km/h during afternoon sessions.",
        "Selectors confirmed that pitch curators in Dhaka and Chattogram are preparing balanced surfaces with genuine early seam movement."
      ],
      "Head coach described squad fitness levels as the sharpest seen in three home seasons."
    ),
    category: "sports",
    author: { name: "Mohammad Isam", role: "Chief Cricket Writer" },
    publishedAt: "2026-12-01T07:35:00+06:00",
    relativeTime: "2 hrs ago",
    readTime: "4 min read",
    image: "/images/news/sports-cricket.jpg",
    imageCaption: "Action unfolds under floodlights at Sher-e-Bangla National Cricket Stadium in Mirpur.",
    imageCredit: "The Daily Staff",
    tags: ["Bangladesh Cricket", "Test Cricket", "Mirpur"],
    division: "Dhaka",
    district: "Dhaka",
    views: 34200,
    sectionRole: "category-lead",
  },
  {
    slug: "dhaka-grandmaster-open-draws-record-international-field",
    title: "Dhaka International Chess Open draws record 18 grandmasters",
    kicker: "CHESS",
    excerpt: "Teenage prodigies from Narayanganj and Chattogram eye norm breakthroughs on home boards.",
    content: makeBody(
      "Eighteen grandmasters from nine countries have checked in for the annual Dhaka International Chess Open beginning Wednesday.",
      [
        "Three Bangladeshi FIDE Masters are within striking distance of International Master norms.",
        "Live digital boards will broadcast every top-twenty match online."
      ],
      "Organizers credited school chess leagues for surging youth participation."
    ),
    category: "sports",
    author: { name: "Nayeem Chowdhury", role: "Sports Reporter" },
    publishedAt: "2026-11-30T20:00:00+06:00",
    relativeTime: "14 hrs ago",
    readTime: "3 min read",
    image: "/images/news/sports-chess.jpg",
    imageCaption: "Competitors study endgame variations during a regional chess tournament.",
    imageCredit: "The Daily Staff",
    tags: ["Chess", "Grandmaster", "Dhaka"],
    views: 15600,
  },
  {
    slug: "sylhet-hosts-national-womens-t20-franchise-finals",
    title: "Sylhet stadium set for sold-out Women's Premier T20 final",
    kicker: "CRICKET",
    excerpt: "High-scoring group matches spotlight emerging power-hitters from Khulna and Rajshahi.",
    content: makeBody(
      "Lush green outfields in Sylhet have produced thrilling high-scoring contests throughout the Women's Premier T20 tournament.",
      [
        "Ticket booths reported full sellouts for Friday's floodlit championship clash."
      ],
      "Broadcasters confirmed full multi-camera coverage across digital platforms."
    ),
    category: "sports",
    author: { name: "Zahirul Haque", role: "Sports Desk" },
    publishedAt: "2026-11-30T16:40:00+06:00",
    relativeTime: "17 hrs ago",
    readTime: "3 min read",
    image: "/images/news/sports-cricket.jpg",
    imageCaption: "Spectators pack stadium stands for evening limited-overs action.",
    imageCredit: "The Daily Staff",
    tags: ["Women's Cricket", "Sylhet", "T20"],
    division: "Sylhet",
    district: "Sylhet",
    views: 13900,
  },
  {
    slug: "national-archery-squad-clinches-three-asian-cup-medals",
    title: "Archery squad bags three medals at Asian Cup leg in Bangkok",
    kicker: "ARCHERY",
    excerpt: "Recurve mixed pair seals gold with clinical final-set 10s.",
    content: makeBody(
      "Bangladesh's recurve archers continued their strong international run Tuesday, clinching one gold and two bronze medals at the Asian Cup stage.",
      [
        "The mixed team overcame windy range conditions to hit four consecutive center bullseyes in the decider."
      ],
      "The federation announced an expanded residential camp in Tongi starting January."
    ),
    category: "sports",
    author: { name: "Sports Desk", role: "The Daily Staff" },
    publishedAt: "2026-11-30T13:10:00+06:00",
    relativeTime: "21 hrs ago",
    readTime: "2 min read",
    image: "/images/news/sports-chess.jpg",
    imageCaption: "Precision athletes prepare for international championship brackets.",
    imageCredit: "The Daily Staff",
    tags: ["Archery", "Asian Cup", "Medals"],
    views: 11100,
  },

  // ================= 4-COLUMN CATEGORY SHOWCASE: ENTERTAINMENT =================
  {
    slug: "dhaka-international-film-festival-announces-south-asian-slate",
    title: "Dhaka Film Festival unveils 64-country slate led by young South Asian auteurs",
    kicker: "CINEMA",
    excerpt: "Restored classics, debut riverine dramas, and filmmaker masterclasses headline the January showcase.",
    content: makeBody(
      "Festival programmers unveiled the official competition lineup Tuesday, spotlighting bold independent features from Dhaka, Kolkata, Colombo, and Kathmandu.",
      [
        "For the first time, outdoor courtyard screenings will run alongside auditorium premieres at the National Museum and Shilpakala Academy.",
        "Ticket passes will remain free for university film-society students."
      ],
      "A restored 4K print of a landmark 1970s Bengali classic will open the retrospective."
    ),
    category: "entertainment",
    author: { name: "Sarah Zabin", role: "Culture & Cinema" },
    publishedAt: "2026-12-01T06:15:00+06:00",
    relativeTime: "4 hrs ago",
    readTime: "4 min read",
    image: "/images/news/entertainment-stage.jpg",
    imageCaption: "Artists perform under stage lights at an annual cultural festival.",
    imageCredit: "The Daily Staff",
    tags: ["Film Festival", "Cinema", "Dhaka"],
    division: "Dhaka",
    district: "Dhaka",
    views: 19300,
    sectionRole: "category-lead",
  },
  {
    slug: "acoustic-baul-and-folk-concert-draws-thousands-to-army-stadium",
    title: "Acoustic folk night blends Lalon melodies with contemporary strings",
    kicker: "MUSIC",
    excerpt: "Three-hour showcase honors veteran Kushtia vocalists alongside indie ensembles.",
    content: makeBody(
      "More than twelve thousand music lovers gathered under crisp winter skies for a celebratory acoustic folk concert spotlighting Kushtia's enduring Baul tradition.",
      [
        "Younger indie bands shared the stage with senior dotara masters in unhurried acoustic arrangements."
      ],
      "Proceeds support rural instrument-making workshops."
    ),
    category: "entertainment",
    author: { name: "Arnob Sen", role: "Music Desk" },
    publishedAt: "2026-11-30T21:00:00+06:00",
    relativeTime: "13 hrs ago",
    readTime: "3 min read",
    image: "/images/news/spotlight-arts.jpg",
    imageCaption: "Ensemble musicians perform traditional melodies on stage.",
    imageCredit: "The Daily Staff",
    tags: ["Music", "Folk", "Kushtia"],
    division: "Khulna",
    district: "Kushtia",
    views: 15800,
  },
  {
    slug: "bangladeshi-animated-short-shortlisted-for-annecy-showcase",
    title: "Dhaka animation studio's hand-drawn river tale heads to European festival",
    kicker: "ANIMATION",
    excerpt: "Eight-minute watercolor short captures childhood memories along the Buriganga.",
    content: makeBody(
      "A twelve-person independent animation collective in Dhanmondi has earned a prestigious international festival selection for its hand-painted short film.",
      [
        "Every background frame was painted on textured cotton paper before digital compositing."
      ],
      "A public screening and Q&A is scheduled next Saturday."
    ),
    category: "entertainment",
    author: { name: "Sarah Zabin", role: "Culture & Cinema" },
    publishedAt: "2026-11-30T16:00:00+06:00",
    relativeTime: "18 hrs ago",
    readTime: "3 min read",
    image: "/images/news/entertainment-cinema.jpg",
    imageCaption: "Independent filmmakers review frame projections before a festival premiere.",
    imageCredit: "The Daily Staff",
    tags: ["Animation", "Indie Film", "Dhaka"],
    views: 11400,
  },
  {
    slug: "chattogram-theatre-week-stages-seven-original-bangla-plays",
    title: "Chattogram Theatre Week opens with seven original Bangla dramas",
    kicker: "THEATRE",
    excerpt: "Repertory troupes explore coastal migration and generational memory.",
    content: makeBody(
      "Theatergoers packed District Shilpakala auditoriums in Chattogram as seven repertory groups debuted newly written stage scripts.",
      [
        "Directors praised enthusiastic student audiences filling balcony rows each night."
      ],
      "The festival concludes Sunday with an open playwrights' roundtable."
    ),
    category: "entertainment",
    author: { name: "Culture Desk", role: "The Daily Staff" },
    publishedAt: "2026-11-30T11:30:00+06:00",
    relativeTime: "22 hrs ago",
    readTime: "3 min read",
    image: "/images/news/entertainment-stage.jpg",
    imageCaption: "Stage lighting frames an ensemble performance in Chattogram.",
    imageCredit: "The Daily Staff",
    tags: ["Theatre", "Chattogram", "Stage"],
    division: "Chattogram",
    district: "Chattogram",
    views: 8900,
  },

  // ================= VOICES SECTION (4 CARDS + 8 TEXT LINKS) =================
  {
    slug: "voices-press-freedom-and-local-investigative-reporting",
    title: "Why district-level investigative reporting is the bedrock of public accountability",
    kicker: "VOICES",
    excerpt: "Local journalists working far from capital newsrooms uncover the contracts and water crises that shape daily life.",
    content: makeBody(
      "When national headlines focus overwhelmingly on parliament and capital ministries, quiet procurement irregularities and school shortages in outer districts often slip past scrutiny.",
      [
        "Supporting district correspondents with legal defense, fact-checking editors, and fair retainers strengthens democracy from the ground up.",
        "Newsrooms that invest in regional bureaus consistently produce the most trusted civic journalism."
      ],
      "Protecting local reporting is an investment every reader shares."
    ),
    category: "voices",
    author: { name: "Mahfuzur Rahman", role: "Senior Editor" },
    publishedAt: "2026-12-01T05:00:00+06:00",
    relativeTime: "5 hrs ago",
    readTime: "5 min read",
    image: "/images/news/voices-1.jpg",
    imageCaption: "Journalists gather questions at a public policy briefing.",
    imageCredit: "The Daily Staff",
    tags: ["Journalism", "Voices", "Accountability"],
    views: 21400,
    sectionRole: "voices-card",
  },
  {
    slug: "voices-digital-privacy-in-an-era-of-instant-microcredit",
    title: "Protecting borrower privacy in Bangladesh's booming digital credit apps",
    kicker: "TECH & RIGHTS",
    excerpt: "Clear consent rules must stop predatory lending apps from scraping contact lists.",
    content: makeBody(
      "Smartphone lending has unlocked vital working capital for thousands of urban gig workers, yet unchecked data permissions remain a troubling blind spot.",
      [
        "Regulators must require plain-Bangla privacy summaries and ban third-party contact harvesting as a condition of licensing."
      ],
      "Financial inclusion should never come at the price of personal dignity."
    ),
    category: "voices",
    author: { name: "Barrister Sabrina Haque", role: "Digital Rights Fellow" },
    publishedAt: "2026-11-30T21:30:00+06:00",
    relativeTime: "12 hrs ago",
    readTime: "5 min read",
    image: "/images/news/voices-2.jpg",
    imageCaption: "Mobile finance screens require transparent data-consent protections.",
    imageCredit: "The Daily Staff",
    tags: ["Privacy", "Fintech", "Digital Rights"],
    views: 17900,
    sectionRole: "voices-card",
  },
  {
    slug: "voices-reimagining-secondary-science-classrooms-without-rote",
    title: "Reimagining secondary science labs beyond rote memorization",
    kicker: "EDUCATION",
    excerpt: "Low-cost water-testing and optics kits can spark curiosity in every district school.",
    content: makeBody(
      "Too many talented high schoolers encounter physics and chemistry purely as memorized exam definitions rather than living experiments.",
      [
        "Empowering teachers with simple lab kits and open-ended project grading transforms classroom confidence."
      ],
      "Curiosity flourishes when students measure their own rivers and skies."
    ),
    category: "voices",
    author: { name: "Dr. Farhana Chowdhury", role: "Science Educator" },
    publishedAt: "2026-11-30T18:30:00+06:00",
    relativeTime: "15 hrs ago",
    readTime: "4 min read",
    image: "/images/news/voices-3.jpg",
    imageCaption: "Students explore reference texts and experimental workbooks.",
    imageCredit: "The Daily Staff",
    tags: ["STEM", "Schools", "Voices"],
    views: 14600,
    sectionRole: "voices-card",
  },
  {
    slug: "voices-rooftop-solar-cooperatives-for-urban-apartment-blocks",
    title: "How Dhaka's apartment rooftops could become neighborhood clean power plants",
    kicker: "ENERGY",
    excerpt: "Simple net-metering rules would let housing societies cut summer peak outages.",
    content: makeBody(
      "Across Dhaka and Chattogram, thousands of flat concrete rooftops sit baking in the sun while backup diesel generators hum below.",
      [
        "Streamlining net-metering approvals for residential housing cooperatives can turn idle roof space into clean daytime electricity."
      ],
      "Urban energy transition starts right overhead."
    ),
    category: "voices",
    author: { name: "Engr. Tariq Mahmud", role: "Energy Analyst" },
    publishedAt: "2026-11-30T15:00:00+06:00",
    relativeTime: "19 hrs ago",
    readTime: "4 min read",
    image: "/images/news/voices-4.jpg",
    imageCaption: "High-efficiency solar panels capture afternoon sunlight.",
    imageCredit: "The Daily Staff",
    tags: ["Solar", "Urban Energy", "Voices"],
    views: 16100,
    sectionRole: "voices-card",
  },

  // ================= MULTIMEDIA / VIDEOS (FOR POPULAR & MULTIMEDIA SECTION) =================
  {
    slug: "video-inside-the-sundarbans-coastal-cyclone-shelter-network",
    title: "Inside the Sundarbans cyclone shelter network saving coastal villages",
    kicker: "VIDEO REPORT",
    excerpt: "Watch how amphibious rescue boats and raised school-shelters operate during storm warnings.",
    content: makeBody(
      "Our video unit traveled across Shyamnagar and Koyra to document how multi-purpose school shelters double as storm sanctuaries.",
      [
        "Volunteers demonstrated solar-powered megaphone networks that reach remote shrimp farms within twenty minutes of a signal."
      ],
      "Watch the full four-minute field documentary on The Daily Staff."
    ),
    category: "videos",
    author: { name: "Multimedia Desk", role: "The Daily Staff" },
    publishedAt: "2026-12-01T04:00:00+06:00",
    relativeTime: "6 hrs ago",
    readTime: "4 min watch",
    image: "/images/news/climate-farmland.jpg",
    imageCaption: "Coastal embankments protect low-lying villages near the Sundarbans.",
    imageCredit: "The Daily Staff",
    tags: ["Video", "Cyclone Shelter", "Khulna"],
    division: "Khulna",
    district: "Satkhira",
    views: 27400,
    isVideo: true,
    videoDuration: "04:18",
    sectionRole: "multimedia",
  },
  {
    slug: "video-explainer-why-south-asian-cities-are-cooling-with-blue-corridors",
    title: "Explainer: Why South Asian megacities are restoring lakes to beat heatwaves",
    kicker: "EXPLAINER",
    excerpt: "Thermal imaging reveals up to 4°C neighborhood cooling near tree-lined urban waterways.",
    content: makeBody(
      "Using summer satellite thermal maps, urban climate researchers show how concrete surfaces trap nocturnal heat—and how restored lakes reverse the trend.",
      [
        "Neighborhoods bordering Hatirjheel and Dhanmondi Lake consistently record lower evening heat stress."
      ],
      "Watch our animated data breakdown."
    ),
    category: "videos",
    author: { name: "Data & Video Team", role: "The Daily Staff" },
    publishedAt: "2026-11-30T19:00:00+06:00",
    relativeTime: "15 hrs ago",
    readTime: "3 min watch",
    image: "/images/news/focus-5.jpg",
    imageCaption: "Urban waterways act as vital natural cooling corridors.",
    imageCredit: "The Daily Staff",
    tags: ["Heatwaves", "Urban Cooling", "Explainer"],
    views: 24900,
    isVideo: true,
    videoDuration: "03:12",
    sectionRole: "multimedia",
  },

  // ================= ACROSS THE WORLD SECTION =================
  {
    slug: "world-joint-maritime-patrols-expand-bay-of-bengal-search-rescue",
    title: "Regional navies expand Bay of Bengal maritime search-and-rescue coordination",
    kicker: "BAY OF BENGAL",
    excerpt:
      "Joint coast-guard protocols aim to speed vessel distress responses and protect commercial shipping lanes ahead of winter cyclones.",
    content: makeBody(
      "CHATTOGRAM / COLOMBO — Maritime commanders from Bay of Bengal littoral nations concluded a three-day operational dialogue Tuesday with a shared satellite distress-relay protocol.",
      [
        "Under the accord, coast guard vessels and coastal radar stations will share real-time fishing trawler beacon alerts during severe weather advisories.",
        "Maritime analysts noted that clearer civilian search-and-rescue coordination reduces both shipping insurance premiums and loss of life among small-boat fishers."
      ],
      "Joint tabletop drills are scheduled off the southeastern coast in February."
    ),
    category: "world",
    author: { name: "Humayun Kabir", role: "Diplomatic Editor" },
    publishedAt: "2026-12-01T07:10:00+06:00",
    relativeTime: "3 hrs ago",
    readTime: "5 min read",
    image: "/images/news/world-navy.jpg",
    imageCaption: "Coast guard and naval patrol ships conduct joint maritime rescue drills.",
    imageCredit: "The Daily Staff / Agencies",
    tags: ["Bay of Bengal", "Maritime", "Diplomacy"],
    views: 28700,
    sectionRole: "world-lead",
  },
  {
    slug: "world-un-climate-adaptation-pledges-face-disbursement-gap",
    title: "UN report flags 42% disbursement gap in promised adaptation funds",
    kicker: "GLOBAL CLIMATE",
    excerpt: "Independent auditors urge faster direct-access windows for municipal resilience boards.",
    content: makeBody(
      "A new United Nations audit shows that less than sixty percent of pledged international adaptation grants have reached frontline countries on schedule.",
      [
        "Economists called for simplified accreditation so city governments and regional river commissions can access capital directly."
      ],
      "Donor ministers will review disbursement timelines next quarter."
    ),
    category: "world",
    author: { name: "Global Desk", role: "The Daily Staff" },
    publishedAt: "2026-12-01T06:00:00+06:00",
    relativeTime: "4 hrs ago",
    readTime: "4 min read",
    image: "/images/news/world-summit.jpg",
    imageCaption: "Delegates debate international climate finance inside the UN assembly chamber.",
    imageCredit: "Agencies",
    tags: ["UN", "Climate", "World"],
    views: 16400,
    sectionRole: "world-analytical",
  },
  {
    slug: "world-asian-central-banks-signal-measured-rate-easing",
    title: "Asian central banks signal cautious rate easing as food inflation cools",
    kicker: "GLOBAL ECONOMY",
    excerpt: "Steady grain harvests ease regional currency pressures across South and Southeast Asia.",
    content: makeBody(
      "Monetary policymakers across Jakarta, Manila, and Bangkok indicated measured room for policy easing as global energy and grain benchmarks stabilize.",
      [
        "Trade economists say steady Asian consumer demand will bolster regional apparel and electronics exporters in early 2027."
      ],
      "Investors remain attentive to global freight insurance trends."
    ),
    category: "world",
    author: { name: "Global Economy Desk", role: "The Daily Staff" },
    publishedAt: "2026-12-01T05:20:00+06:00",
    relativeTime: "5 hrs ago",
    readTime: "4 min read",
    image: "/images/news/world-economy.jpg",
    imageCaption: "Container cranes transfer export cargo across a major Asian maritime hub.",
    imageCredit: "Agencies",
    tags: ["Global Economy", "Asia", "Central Banks"],
    views: 14200,
    sectionRole: "world-analytical",
  },
  {
    slug: "world-tokyo-singapore-fast-track-green-shipping-fuel-corridor",
    title: "Tokyo and Singapore test low-emission methanol bunker corridor",
    kicker: "ASIA PACIFIC",
    excerpt: "Major port operators offer reduced berthing fees for green-methanol cargo carriers.",
    content: makeBody(
      "Port authorities in Singapore and Tokyo signed an agreement Tuesday to standardize green-methanol refueling safety protocols for container vessels.",
      [
        "Shipping lines hope cleaner maritime corridors will help meet 2030 decarbonization targets."
      ],
      "Regional bunkering hubs across South Asia are studying similar incentives."
    ),
    category: "world",
    author: { name: "International Desk", role: "The Daily Staff" },
    publishedAt: "2026-11-30T22:40:00+06:00",
    relativeTime: "11 hrs ago",
    readTime: "3 min read",
    image: "/images/news/world-city.jpg",
    imageCaption: "Skyline along a bustling Asian harbor financial hub.",
    imageCredit: "Agencies",
    tags: ["Shipping", "Green Fuel", "Singapore"],
    views: 11900,
    sectionRole: "world-grid",
  },
  {
    slug: "world-semiconductor-packaging-plants-expand-malaysia-vietnam",
    title: "Semiconductor packaging investments surge across Southeast Asia",
    kicker: "GLOBAL TECH",
    excerpt: "Chipmakers diversify assembly and testing capacity amid rising AI hardware orders.",
    content: makeBody(
      "Global chipmakers announced $4.8 billion in new assembly and testing facilities across Penang and Ho Chi Minh City.",
      [
        "University engineering partnerships are expanding simultaneously to train specialized test engineers."
      ],
      "Analysts expect regional tech supply chains to remain robust."
    ),
    category: "world",
    author: { name: "International Desk", role: "The Daily Staff" },
    publishedAt: "2026-11-30T20:30:00+06:00",
    relativeTime: "13 hrs ago",
    readTime: "3 min read",
    image: "/images/news/world-tech.jpg",
    imageCaption: "Engineers oversee silicon wafer inspection inside a cleanroom facility.",
    imageCredit: "Agencies",
    tags: ["Semiconductors", "Asia", "Tech"],
    views: 13500,
    sectionRole: "world-grid",
  },
  {
    slug: "world-un-high-seas-biodiversity-treaty-gains-new-ratifications",
    title: "High Seas biodiversity treaty passes milestone ratifications",
    kicker: "OCEANS",
    excerpt: "New marine sanctuaries in international waters move closer to legal enforcement.",
    content: makeBody(
      "Six additional coastal states ratified the United Nations High Seas Treaty this week, accelerating protections for deep-ocean ecosystems beyond national jurisdictions.",
      [
        "Marine scientists hailed the move as vital for migratory tuna and pelagic fish stocks."
      ],
      "Preparatory commission meetings resume in New York early next year."
    ),
    category: "world",
    author: { name: "International Desk", role: "The Daily Staff" },
    publishedAt: "2026-11-30T18:15:00+06:00",
    relativeTime: "16 hrs ago",
    readTime: "3 min read",
    image: "/images/news/world-navy.jpg",
    imageCaption: "Ocean research vessels monitor open-water marine corridors.",
    imageCredit: "Agencies",
    tags: ["Oceans", "Treaty", "Biodiversity"],
    views: 9800,
    sectionRole: "world-grid",
  },
  {
    slug: "world-european-rail-operators-launch-overnight-cargo-express",
    title: "European rail corridors test high-speed overnight parcel express",
    kicker: "EUROPE",
    excerpt: "Cross-border electric freight aims to shift short-haul parcels off highways.",
    content: makeBody(
      "A consortium of European rail operators began running 160 km/h overnight parcel trains between Lyon, Frankfurt, and Milan.",
      [
        "Logistics planners estimate each train replaces up to forty heavy diesel trucks."
      ],
      "Standardized customs clearances cut border dwell times to under fifteen minutes."
    ),
    category: "world",
    author: { name: "International Desk", role: "The Daily Staff" },
    publishedAt: "2026-11-30T16:10:00+06:00",
    relativeTime: "18 hrs ago",
    readTime: "3 min read",
    image: "/images/news/metro-rail.jpg",
    imageCaption: "Electric rail transit speeds clean overland logistics.",
    imageCredit: "Agencies",
    tags: ["Railways", "Europe", "Clean Transit"],
    views: 8400,
    sectionRole: "world-grid",
  },
  {
    slug: "world-global-rice-reserves-rebound-on-favorable-monsoon",
    title: "Global rice inventories rebound as South and Southeast Asian harvests top estimates",
    kicker: "COMMODITIES",
    excerpt: "Easing export curbs lower benchmark wholesale rice quotes by 9% since September.",
    content: makeBody(
      "Favorable late-season rains across major Asian rice bowls have lifted projected global ending stocks to a four-year high.",
      [
        "Food security agencies welcomed lower wholesale prices for import-dependent African and island markets."
      ],
      "Agronomists cautioned that heat-tolerant seed research must still accelerate."
    ),
    category: "world",
    author: { name: "International Desk", role: "The Daily Staff" },
    publishedAt: "2026-11-30T14:20:00+06:00",
    relativeTime: "20 hrs ago",
    readTime: "3 min read",
    image: "/images/news/focus-4.jpg",
    imageCaption: "Farmers harvest golden paddy across irrigated delta fields.",
    imageCredit: "Agencies",
    tags: ["Food Security", "Rice", "Commodities"],
    views: 10200,
    sectionRole: "world-grid",
  },

  // ================= WORLD BRIEFS (5 TEXT-ONLY COLUMNS) =================
  {
    slug: "world-brief-geneva-trade-talks-focus-on-e-commerce-moratorium",
    title: "Geneva trade delegates debate extension of digital customs moratorium",
    kicker: "WORLD BRIEF",
    excerpt: "Developing nations seek clearer revenue-sharing formulas on cross-border software flows.",
    content: makeBody(
      "Trade negotiators in Geneva entered intensive consultations Tuesday on whether to renew the long-standing customs moratorium on electronic transmissions.",
      ["Small-economy delegations pressed for technical assistance to tax global digital platforms fairly."],
      "A draft ministerial text is expected by week's end."
    ),
    category: "world",
    author: { name: "Global Desk", role: "The Daily Staff" },
    publishedAt: "2026-11-30T12:40:00+06:00",
    relativeTime: "21 hrs ago",
    readTime: "2 min read",
    image: "/images/news/world-summit.jpg",
    imageCaption: "Trade delegates meet in Geneva.",
    imageCredit: "Agencies",
    tags: ["WTO", "Digital Trade"],
    views: 6800,
    sectionRole: "world-brief",
  },
  {
    slug: "world-brief-nordic-grid-links-expand-offshore-wind-sharing",
    title: "Nordic grid operators sign new offshore wind interconnection pact",
    kicker: "ENERGY",
    excerpt: "Subsea HVDC cables will balance winter electricity demand across four nations.",
    content: makeBody(
      "Transmission operators across Northern Europe agreed Tuesday to synchronize subsea wind interconnectors.",
      ["Shared balancing reserves lower wholesale winter volatility for households."],
      "Construction on the newest link begins next summer."
    ),
    category: "world",
    author: { name: "Global Desk", role: "The Daily Staff" },
    publishedAt: "2026-11-30T11:20:00+06:00",
    relativeTime: "23 hrs ago",
    readTime: "2 min read",
    image: "/images/news/voices-4.jpg",
    imageCaption: "Renewable generation feeds regional power grids.",
    imageCredit: "Agencies",
    tags: ["Renewables", "Europe"],
    views: 5900,
    sectionRole: "world-brief",
  },
  {
    slug: "world-brief-south-asian-universities-launch-monsoon-research-fellowship",
    title: "South Asian universities launch joint monsoon hydrology fellowship",
    kicker: "SCIENCE",
    excerpt: "Early-career hydrologists from five countries will share open river-gauge datasets.",
    content: makeBody(
      "Six regional universities unveiled a cross-border hydrology fellowship designed to improve flash-flood forecasting across Himalayan river basins.",
      ["Open rainfall modeling is expected to improve lead times by 24 hours."],
      "Applications open until January 15."
    ),
    category: "world",
    author: { name: "Global Desk", role: "The Daily Staff" },
    publishedAt: "2026-11-30T10:15:00+06:00",
    relativeTime: "1 day ago",
    readTime: "2 min read",
    image: "/images/news/university-campus.jpg",
    imageCaption: "University researchers collaborate on regional hydrology.",
    imageCredit: "Agencies",
    tags: ["Hydrology", "South Asia"],
    views: 7400,
    sectionRole: "world-brief",
  },
  {
    slug: "world-brief-who-updates-heatwave-workplace-safety-guidance",
    title: "WHO updates workplace cooling standards for outdoor urban workers",
    kicker: "HEALTH",
    excerpt: "New guidelines recommend shaded rest intervals and electrolyte hydration stations.",
    content: makeBody(
      "World Health Organization labor specialists published updated guidance Tuesday for cities grappling with prolonged urban heatwaves.",
      ["Municipal employers are urged to shift heavy outdoor roadworks to early morning hours."],
      "Health ministries worldwide are reviewing local adoption."
    ),
    category: "world",
    author: { name: "Global Desk", role: "The Daily Staff" },
    publishedAt: "2026-11-30T09:00:00+06:00",
    relativeTime: "1 day ago",
    readTime: "2 min read",
    image: "/images/news/dhaka-traffic.jpg",
    imageCaption: "Outdoor workers adapt schedules during high heat.",
    imageCredit: "Agencies",
    tags: ["WHO", "Heat Safety"],
    views: 6500,
    sectionRole: "world-brief",
  },
  {
    slug: "world-brief-open-source-ai-models-gain-multilingual-bengali-benchmarks",
    title: "Open-source language consortium releases expanded Bangla evaluation suite",
    kicker: "AI & TECH",
    excerpt: "New public benchmarks test accuracy on regional dialects, legal prose, and science.",
    content: makeBody(
      "A coalition of computational linguists released an open-access Bengali language evaluation dataset covering news, medicine, and civic documents.",
      ["Researchers say stronger benchmarks prevent translation errors in public health tools."],
      "The corpus is freely downloadable for university labs."
    ),
    category: "tech-startup",
    author: { name: "Tech Desk", role: "The Daily Staff" },
    publishedAt: "2026-11-30T08:00:00+06:00",
    relativeTime: "1 day ago",
    readTime: "3 min read",
    image: "/images/news/world-tech.jpg",
    imageCaption: "Engineers evaluate open multilingual AI models.",
    imageCredit: "The Daily Staff",
    tags: ["AI", "Bangla NLP", "Open Source"],
    views: 14900,
    sectionRole: "world-brief",
  },
];
