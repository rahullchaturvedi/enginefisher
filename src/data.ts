import { Product, Franchise, Testimonial } from './types';

export const COMPANYS_INFO = {
  name: "Enginefisher",
  established: 2025,
  headOffice: "F-Block, 2nd Street, Sadar Bazar, Delhi, India",
  email: "enginefisher.info@gmail.com",
  about: "Founded in 2025, Enginefisher is committed to delivering dependable two-wheeler spare parts through a strong network of dealers, distributors, and franchise partners. Our focus is quality, trust, and long-term business relationships that help our partners grow while ensuring reliable products for end customers."
};

export const STATISTICS = [
  { value: "2025", label: "Established", description: "Serving the Indian spare parts market since our registration" },
  { value: "3", label: "Active Franchises", description: "Established hub locations in metropolitan centers" },
  { value: "15 Days", label: "Replacement Warranty", description: "Full cover against any manufacturing defects" },
  { value: "100%", label: "Quality Tested", description: "Every product batch checked by engineering experts" }
];

export const BRAND_FEATURES = [
  {
    title: "15 Days Warranty",
    description: "Every part comes with a comprehensive 15-day backup guarantee for manufacturer-related issues.",
    icon: "ShieldAlert"
  },
  {
    title: "Quality Tested Products",
    description: "Our engineered components undergo double-inspection testing before shipment to secure end-user safety.",
    icon: "CheckCircle2"
  },
  {
    title: "Genuine Quality Parts",
    description: "Engineered to exact OEM specifications, offering high performance, smooth running, and exact clearance.",
    icon: "Wrench"
  },
  {
    title: "Dedicated Dealer Support",
    description: "Full point-of-sale branding material, marketing support, and priority dispatch queues for all partners.",
    icon: "LifeBuoy"
  },
  {
    title: "Reliable Distribution",
    description: "Centrally structured shipping system ensuring quick replacement deliveries and restocks for regional stores.",
    icon: "Truck"
  },
  {
    title: "Easy Replacement",
    description: "Zero-friction claim process for manufacturing flaws, ensuring dealers can satisfy downstream mechanics instantly.",
    icon: "RefreshCw"
  }
];

export const PRODUCT_CATEGORIES = [
  "All Component Categories",
  "Engine & Core Components",
  "Braking Systems",
  "Electrical & Ignition",
  "Filtration & Lubrication"
];

export const PRODUCTS_CATALOG: Product[] = [
  // Engine & Core Components
  {
    id: "EF-PIS-150",
    name: "Premium Alloy Cylinder Piston Kit",
    partNumber: "EF-PIS-12501",
    category: "Engine & Core Components",
    compatibility: "Honda Activa 5G/6G, Hero Splendor Plus, Bajaj Pulsar 150",
    description: "High-grade aluminum matrix alloy piston featuring low-thermal expansion and high-friction resilience. Delivers robust compression ratios.",
    warranty: "15 Days Manufacturing Warranty",
    specifications: [
      { key: "Material", value: "High-Silicon Eutectic Aluminum Alloy" },
      { key: "Thermal Expansion Coeff.", value: "Minimal Heat Retention" },
      { key: "O-Ring Configuration", value: "Triple Segment Gas Rings" },
      { key: "Surface Hardness", value: "HV 420+" }
    ]
  },
  {
    id: "EF-VLV-490",
    name: "Chrome-Vanadium Engine Valve Set (Inlet & Exhaust)",
    partNumber: "EF-VLV-33491",
    category: "Engine & Core Components",
    compatibility: "Hero Super Splendor, Passion Pro, Splendor Pro",
    description: "Manufactured from hardened chrome-vanadium steel with high-velocity gas dynamics profile. Built to survive operating temperatures of up to 850°C.",
    warranty: "15 Days Manufacturing Warranty",
    specifications: [
      { key: "Material", value: "Stellite Faced Hardened Vanadium Steel" },
      { key: "Corrosion Proofing", value: "Nitrided Stem Overlay" },
      { key: "Operating Limit", value: "Up to 850°C Cylinder Temp" },
      { key: "Stem Straightness Tolerance", value: "±0.002mm" }
    ]
  },
  {
    id: "EF-SPK-IXP",
    name: "Iridium Core Heavy-Duty Spark Plug",
    partNumber: "EF-SPK-99023",
    category: "Engine & Core Components",
    compatibility: "Yamaha FZ, Suzuki Gixxer, TVS Apache RTR 160/180",
    description: "Laser-welded iridium tip spark plug provides higher energy ignition spark, better cold start response, and long operational lifespan.",
    warranty: "15 Days Manufacturing Warranty",
    specifications: [
      { key: "Electrode Core", value: "Laser-Welded Solid Iridium" },
      { key: "Thread Configuration", value: "M10 x 12.7mm Hex" },
      { key: "Insulator Type", value: "Alumina Powder Ceramic Isolation" },
      { key: "Ignition Voltage Boost", value: "+15% Stable Core Spark" }
    ]
  },
  // Braking Systems
  {
    id: "EF-BRD-MXP",
    name: "Ceramic-Composite Disc Brake Pads",
    partNumber: "EF-BRP-50493",
    category: "Braking Systems",
    compatibility: "Bajaj Pulsar 150/180/220, KTM Duke 200, Royal Enfield Classic 350",
    description: "Eco-friendly non-asbestos ceramic composite brake pads. High heat dissipation, minimal brake noise, and reliable stopping distance under wet roads.",
    warranty: "15 Days Manufacturing Warranty",
    specifications: [
      { key: "Friction Substance", value: "Ceramic Carbon Sintered Composite" },
      { key: "Heat Threshold", value: "Up to 600°C Braking Heat" },
      { key: "Noise Coeff.", value: "Ultra Low Vibrational Humming" },
      { key: "Backing Plate Thickness", value: "4.5mm Machined Steel" }
    ]
  },
  {
    id: "EF-BSH-501",
    name: "High-Traction Brake Shoe Set with Coil Springs",
    partNumber: "EF-BSH-22301",
    category: "Braking Systems",
    compatibility: "Hero Splendor, HF Deluxe, Honda Activa (Rear Wheel)",
    description: "Designed for high-load drum braking. Exceptional heat dissipation grooves on lining material. Includes anti-rust coated steel return tension springs.",
    warranty: "15 Days Manufacturing Warranty",
    specifications: [
      { key: "Body Base", value: "Pressure-Die Cast Aluminium Frame" },
      { key: "Lining Grade", value: "High-Mu Semi-Metallic Friction Coating" },
      { key: "Grooves Style", value: "Radial Heat & Dust Dissipation Lines" },
      { key: "Spring Tension", value: "120N Restoring Rate" }
    ]
  },
  // Electrical & Ignition
  {
    id: "EF-COI-TTR",
    name: "Silicon-Coated High Tension Ignition Coil",
    partNumber: "EF-COI-18044",
    category: "Electrical & Ignition",
    compatibility: "Fits all 100cc to 200cc Two-Wheelers",
    description: "Supplies dynamic high-voltage energy directly into the spark plug. Wrapped with high-temp silicon insulating sleeve to prevent high voltage current leaks.",
    warranty: "15 Days Manufacturing Warranty",
    specifications: [
      { key: "Winding Material", value: "Grade-A Oxygen-Free Premium Copper" },
      { key: "Peak Output Voltage", value: "32,000 Volts" },
      { key: "Waterproofing", value: "Epoxy Resin Vacuum Polyurethane Cast" },
      { key: "Operating Range", value: "-25°C to 125°C" }
    ]
  },
  {
    id: "EF-HLP-LED",
    name: "Super-Bright Projector LED Dual Headlamp",
    partNumber: "EF-HLP-66291",
    category: "Electrical & Ignition",
    compatibility: "Yamaha FZ V3, Bajaj Pulsar, Honda Shine, TVS Jupiter",
    description: "Pure white 6000K high-intensity projector headlamp. Features custom heat dissipating turbofan back-housing, drawing less amperage while producing double the lumens.",
    warranty: "15 Days Manufacturing Warranty",
    specifications: [
      { key: "Color Spectrum", value: "6000K Crystal White Light" },
      { key: "Luminous Efficiency", value: "4800 Lumens Output" },
      { key: "Cooling Structure", value: "Heat Sinks with 7000 RPM Turbofan" },
      { key: "Current Load", value: "12V DC, 25 Watts Rating" }
    ]
  },
  // Filtration & Lubrication
  {
    id: "EF-AIR-ACT",
    name: "Multi-Ply Fibrous Polyurethane Air Filter",
    partNumber: "EF-FLT-80029",
    category: "Filtration & Lubrication",
    compatibility: "Honda Activa 5G/6G, Jupiter, Hero Maestro Edge",
    description: "Designed with custom micro-pore pleated layers ensuring high air volumetric flow while filtering out 98.9% of dust microparticles from clogging carburetion/fuel injectors.",
    warranty: "15 Days Manufacturing Warranty",
    specifications: [
      { key: "Element Base", value: "Highly Pleated Virgin Alpha Cellulose" },
      { key: "Dust Retention Efficiency", value: "98.9% down to 5 Microns" },
      { key: "Structural Frame", value: "Buna-N Synthetic Leakproof Gasket" },
      { key: "Gutter Resistance", value: "Slight volumetric drop even in humid seasons" }
    ]
  },
  {
    id: "EF-FLT-SPL",
    name: "Synthetic Blend Oil Filter Assembly",
    partNumber: "EF-FLT-11202",
    category: "Filtration & Lubrication",
    compatibility: "Bajaj Pulsar 220, KTM Duke, Suzuki Gixxer, Yamaha R15",
    description: "Traps metal shavings and abrasive particles suspended inside motor oil. Safeguards cylinder sleeves from fine scratching.",
    warranty: "15 Days Manufacturing Warranty",
    specifications: [
      { key: "Filtration Grade", value: "High-grade Glass & Cellulose Fiber Blend" },
      { key: "Bypass Valve Support", value: "Integrated Steel Spring Relief Valve" },
      { key: "Burst Pressure Rating", value: "25 Bars" },
      { key: "Ingress Prevention", value: "Anti-Drainback Silicon Flap" }
    ]
  }
];

export const FRANCHISES: Franchise[] = [
  {
    id: "FR-DEL",
    name: "Enginefisher Delhi Center",
    city: "Delhi",
    state: "Delhi, India",
    imageSeed: "delhi-storefront",
    authorizedBadge: "Authorized Capital Hub"
  },
  {
    id: "FR-JAI",
    name: "Enginefisher Jaipur Center",
    city: "Jaipur",
    state: "Jaipur, Rajasthan",
    imageSeed: "jaipur-automotive",
    authorizedBadge: "Authorized State Hub"
  },
  {
    id: "FR-CHD",
    name: "Enginefisher Chandigarh Center",
    city: "Chandigarh",
    state: "Chandigarh, India",
    imageSeed: "chandigarh-spareparts",
    authorizedBadge: "Authorized Regional Hub"
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "TS-1",
    author: "Mr. Rajeev Sharma",
    businessType: "Franchise Partner",
    location: "Sadar Bazar, Delhi",
    quote: "Partnering as the main Delhi Hub for Enginefisher in 2025 has been highly rewarding. Their strict focus on quality testing means we get almost zero mechanic complaints. Highly dependable people and excellent backup support.",
    rating: 5
  },
  {
    id: "TS-2",
    author: "Mr. Kailash Choudhary",
    businessType: "Distributor",
    location: "Mansarovar, Jaipur",
    quote: "The 15 days manufacturing warranty gives our retailers incredible peace of mind. Enginefisher's supply chain is highly organized, and replacements for manufacturing faults are resolved without any arguments.",
    rating: 5
  },
  {
    id: "TS-3",
    author: "Mr. Amitpreet Singh",
    businessType: "Dealer",
    location: "Sector 35, Chandigarh",
    quote: "With Delhi being our head partner, we receive replacement items within 48 hours. Our mechanics trust the Enginefisher valves and pistons as perfect genuine replacements. Highly recommended brand for 2-wheeler parts.",
    rating: 5
  }
];

export const FAQS = [
  {
    question: "What warranty do you provide?",
    answer: "We provide an industry-leading 15-day comprehensive replacement warranty against any manufacturing defects on all our two-wheeler spare parts. Our aim is to build complete peace of mind for our distributors and retail clients."
  },
  {
    question: "How can I become a dealer?",
    answer: "You can apply directly via our online Lead Inquiry Form on this website. Simply fill in your details, select 'Dealer' as your business type, and submit. Our Delhi business onboarding team will review your application and get in touch with you within 24 to 48 hours."
  },
  {
    question: "How can I apply for a franchise?",
    answer: "We are actively expanding across strategic regions in India. You must have a commercial outlet or godown layout spanning at least 300 to 500 sq.ft., regional business connections with workshop owners, and appropriate capital investment capacity. Please complete the business inquiry form selecting 'Franchise Partner' to review the prospectus."
  },
  {
    question: "What products do you currently offer?",
    answer: "We offer a wide catalog under major categories such as Engine Components (pistons, valves, spark plugs), Braking Systems (disc brake pads, high friction shoes), Electrical Accessories (high-tension ignition coils, headlamp assemblies), and Filtration Solutions (polyurethane engine air filters, synthetic oil filters)."
  },
  {
    question: "How does replacement support work?",
    answer: "Our replacement process is straightforward and zero-friction. If a dealer detects a rare manufacturing flaw within 15 days, they log it with their respective central franchise center. Upon validation (usually matching the batch code), we ship a replacement assembly free of charge with the next cargo."
  },
  {
    question: "Do you provide distributor support?",
    answer: "Yes, we support our distributors with marketing collateral, including physical catalogs, branded shop signage files, promotional dealer brochures, and technical training seminars for major regional mechanics to boost awareness."
  }
];

export const INDIA_STATES = [
  "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chhattisgarh", "Goa", "Gujarat", "Haryana", "Himachal Pradesh", "Jharkhand", "Karnataka", "Kerala", "Madhya Pradesh", "Maharashtra", "Manipur", "Meghalaya", "Mizoram", "Nagaland", "Odisha", "Punjab", "Rajasthan", "Sikkim", "Tamil Nadu", "Telangana", "Tripura", "Uttar Pradesh", "Uttarakhand", "West Bengal", "Delhi", "Chandigarh", "Puducherry", "Jammu & Kashmir", "Ladakh"
].sort();
