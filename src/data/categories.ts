export interface CategoryItem {
  id: string;
  pillar: "civil" | "interior";
  group: string;
  title: string;
  desc: string;
  overview: string;
  specs: string[];
  examples: string[];
  isPro?: boolean;
}

export interface LocationInfo {
  suppliers: number;
  pros: number;
  sla: string;
  zones: string;
}

export const CATEGORY_IMAGES: Record<string, string> = {
  // Civil Structure - Verified Indian Site & Architectural Imagery
  "civ-mat-1": "https://images.unsplash.com/photo-1589939705384-5185137a7f0f?auto=format&fit=crop&w=700&q=80",
  "civ-mat-2": "https://images.unsplash.com/photo-1632759145351-1d592919f522?auto=format&fit=crop&w=700&q=80",
  "civ-mat-3": "https://images.unsplash.com/photo-1542013936693-884638332954?auto=format&fit=crop&w=700&q=80",
  "civ-mat-4": "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=700&q=80",
  "civ-work-1": "https://images.unsplash.com/photo-1517581177682-a085bb7ffb15?auto=format&fit=crop&w=700&q=80",
  "civ-work-2": "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=700&q=80",
  "civ-work-3": "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=700&q=80",
  "civ-work-4": "https://images.unsplash.com/photo-1542013936693-884638332954?auto=format&fit=crop&w=700&q=80",
  "civ-work-5": "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=700&q=80",
  "civ-work-6": "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=700&q=80",
  "civ-work-7": "https://images.unsplash.com/photo-1589939705384-5185137a7f0f?auto=format&fit=crop&w=700&q=80",
  "civ-work-8": "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=700&q=80",
  "civ-pro-1": "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=700&q=80",
  "civ-pro-2": "https://images.unsplash.com/photo-1590381105924-c72589b9ef3f?auto=format&fit=crop&w=700&q=80",
  "civ-pro-3": "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=700&q=80",
  "civ-pro-4": "https://images.unsplash.com/photo-1542013936693-884638332954?auto=format&fit=crop&w=700&q=80",

  // Interior & Finishing - Verified Indian Homes & Materials
  "int-work-1": "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=700&q=80",
  "int-work-2": "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=700&q=80",
  "int-work-3": "https://images.unsplash.com/photo-1538688525198-9b88f6f53126?auto=format&fit=crop&w=700&q=80",
  "int-work-4": "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=700&q=80",
  "int-work-5": "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=700&q=80",
  "int-work-6": "https://images.unsplash.com/photo-1584622781564-1d987f7333c1?auto=format&fit=crop&w=700&q=80",
  "int-work-7": "https://images.unsplash.com/photo-1615529182904-14819c35db37?auto=format&fit=crop&w=700&q=80",
  "int-work-8": "https://images.unsplash.com/photo-1581858726788-75bc0f6a952d?auto=format&fit=crop&w=700&q=80",
  "int-work-9": "https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?auto=format&fit=crop&w=700&q=80",
  "int-work-10": "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=700&q=80",
  "int-furn-1": "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=700&q=80",
  "int-furn-2": "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=700&q=80",
  "int-furn-3": "https://images.unsplash.com/photo-1617806118233-18e1de247200?auto=format&fit=crop&w=700&q=80",
  "int-furn-4": "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=700&q=80",
  "int-cust-1": "https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&w=700&q=80",
  "int-cust-2": "https://images.unsplash.com/photo-1600565193348-f74bd3c7ccdf?auto=format&fit=crop&w=700&q=80",
  "int-cust-3": "https://images.unsplash.com/photo-1509644851169-2acc08aa25b5?auto=format&fit=crop&w=700&q=80",
  "int-cust-4": "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=700&q=80",
  "int-cust-5": "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=700&q=80",
  "int-cool-1": "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=700&q=80",
  "int-cool-2": "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=700&q=80",
  "int-cool-3": "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=700&q=80",
  "int-cool-4": "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=700&q=80",
  "int-pro-1": "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=700&q=80",
  "int-pro-2": "https://images.unsplash.com/photo-1538688525198-9b88f6f53126?auto=format&fit=crop&w=700&q=80",
  "int-pro-3": "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=700&q=80",
  "int-pro-4": "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=700&q=80",
  "int-pro-5": "https://images.unsplash.com/photo-1578328819058-b69f3a3b0f6b?auto=format&fit=crop&w=700&q=80",
  "int-pro-6": "https://images.unsplash.com/photo-1600565193348-f74bd3c7ccdf?auto=format&fit=crop&w=700&q=80",
  "int-pro-7": "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=700&q=80",
  "int-pro-8": "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=700&q=80"
};

export const LOCATION_DATA: Record<string, LocationInfo> = {
  Indore: { suppliers: 48, pros: 85, sla: "Site visit within 24 hours", zones: "Vijay Nagar, AB Road, Super Corridor, Rau, Palasia" },
  Bhopal: { suppliers: 36, pros: 64, sla: "Site visit within 24–36 hours", zones: "Arera Colony, Kolar Road, MP Nagar, Hoshangabad Rd" },
  Ujjain: { suppliers: 22, pros: 41, sla: "Site visit within 48 hours", zones: "Freeganj, Nanakheda, Dewas Road, Rishi Nagar" },
  Jaipur: { suppliers: 54, pros: 96, sla: "Site visit within 24 hours", zones: "Vaishali Nagar, Malviya Nagar, Mansarovar, C-Scheme" },
  Pune: { suppliers: 72, pros: 120, sla: "Site visit within 24 hours", zones: "Baner, Wakad, Kothrud, Kharadi, Viman Nagar" },
  "Delhi NCR": { suppliers: 110, pros: 190, sla: "Same-day / next-day consultation", zones: "Gurugram, Noida, South Delhi, Dwarka, Ghaziabad" },
  Bengaluru: { suppliers: 94, pros: 165, sla: "Site visit within 24 hours", zones: "Whitefield, Indiranagar, HSR, Yelahanka, Sarjapur" }
};

export const CATEGORIES: CategoryItem[] = [
  // ================= CIVIL STRUCTURE =================
  {
    id: "civ-mat-1", pillar: "civil", group: "Materials",
    title: "Cement, Steel, Bricks, Blocks, Sand & Aggregates",
    desc: "Grade-certified structural building materials delivered directly to your site.",
    overview: "Bulk and phased supply of OPC/PPC cement, Fe500D/550D TMT bars, red clay bricks, AAC blocks, river/M-sand, and graded aggregates.",
    specs: ["OPC 43 / 53 & PPC Cement", "Fe500D / Fe550D TMT Steel", "AAC Blocks (4/6/8 inch) & Red Bricks", "Washed M-Sand & 10/20mm Aggregates"],
    examples: ["2,500 sq.ft duplex foundation & slab package", "AAC block partition wall bulk lot"]
  },
  {
    id: "civ-mat-2", pillar: "civil", group: "Materials",
    title: "Roofing & Waterproofing Materials",
    desc: "High-grade polymer membranes, SBS sheets, elastomeric coatings, and flashing.",
    overview: "Leak-proof protection for flat slabs, basement retaining walls, sunken slabs, and terrace gardens.",
    specs: ["APP modified bitu-membranes", "2K acrylic polymer coatings", "Crystalline waterproofing chemicals", "PU crack injection sealants"],
    examples: ["Sunken toilet & terrace waterproofing kit", "Sloped roof clay/metal tile system"]
  },
  {
    id: "civ-mat-3", pillar: "civil", group: "Materials",
    title: "Plumbing & Electrical Materials (Concealed/Core)",
    desc: "Heavy-duty CPVC/UPVC pipes, SWR fittings, conduits, copper wires, and DBs.",
    overview: "Under-slab and in-wall plumbing lines and electrical conduits tested for pressure and fire safety.",
    specs: ["SDR-11 CPVC & Schedule 40 UPVC", "SWR ring-fit drainage pipes", "FR/FRLS copper wires (ISI marked)", "PVC conduits & metal junction boxes"],
    examples: ["Core plumbing line set for 3-storey bungalow", "Full conduit and earthing package"]
  },
  {
    id: "civ-mat-4", pillar: "civil", group: "Materials",
    title: "Tiles, Flooring & Stone (Sub-base & Raw)",
    desc: "Kota stone, granite, marble slabs, vitrified tiles, and tile adhesives.",
    overview: "Sourced directly from certified quarries and manufacturers for exterior and structural floors.",
    specs: ["Natural Kota Stone & Dholpur", "Indian & Imported Marble", "Full-body vitrified parking tiles", "C2TE grade polymer tile adhesives"],
    examples: ["Driveway granite & parking cobbles lot", "Staircase bullnosed granite risers"]
  },
  {
    id: "civ-work-1", pillar: "civil", group: "Construction & Site Work",
    title: "Foundation & Excavation",
    desc: "Site clearing, soil testing, machine/manual excavation, and PCC footing casting.",
    overview: "Complete earthwork execution overseen by our civil engineers with stage-wise compaction checks.",
    specs: ["JCB/Excavator site clearing & digging", "Anti-termite soil treatment", "M15/M20 grade PCC bed casting", "Column footing & plinth beam steel tying"],
    examples: ["Isolated footing excavation for G+2 villa", "Basement retaining wall trenching"]
  },
  {
    id: "civ-work-2", pillar: "civil", group: "Construction & Site Work",
    title: "Brickwork & Blockwork",
    desc: "High-precision masonry with AAC blocks or country red bricks.",
    overview: "Load-bearing and partition wall construction with plumb-line accuracy and chemical block-joint adhesive.",
    specs: ["AAC block bonding adhesive", "RCC sill & lintel band casting", "Chicken-mesh joint reinforcement", "Daily water curing / curing compound"],
    examples: ["9-inch perimeter & 4-inch inner partition walls", "Boundary wall with concrete coping"]
  },
  {
    id: "civ-work-3", pillar: "civil", group: "Construction & Site Work",
    title: "Plastering & POP (Civil Surface Prep)",
    desc: "Internal sand-cement plaster, external double-coat waterproof plaster, and punning.",
    overview: "Smooth, level substrate preparation ready for putty, texture paint, or tiling.",
    specs: ["1:4 cement-sand internal finish", "Water-repellent external groove plaster", "Corner bead alignment & level checks", "Gypsum punning over brickwork"],
    examples: ["External weather-coat rough cast plaster", "Internal gypsum finish ready for paint"]
  },
  {
    id: "civ-work-4", pillar: "civil", group: "Construction & Site Work",
    title: "Plumbing & Electrical Site Work (Rough-in)",
    desc: "Wall chasing, conduit laying, drop testing, pressure testing, and sanitary drainage.",
    overview: "Concealed installation of electrical boxes and plumbing lines prior to plastering.",
    specs: ["Laser-leveled box positioning", "10 bar hydraulic line pressure test", "Concealed manifold & diverter fitments", "Earthing pits and main cable pull"],
    examples: ["Complete concealed MEP rough-in for 4BHK", "Bathroom water supply & drainage loop"]
  },
  {
    id: "civ-work-5", pillar: "civil", group: "Construction & Site Work",
    title: "Roofing & Waterproofing Site Work",
    desc: "Slope screeding, membrane torching, pond testing, and protective plaster.",
    overview: "72-hour flood-tested waterproofing systems backed by milestone quality inspection.",
    specs: ["Coving and fillet at all slab edges", "Heat-welded torch-on membranes", "72-hour standing water pond test", "Geotextile and protective screed coat"],
    examples: ["Terrace garden waterproofing with drainboard", "Balcony & wash area waterproofing"]
  },
  {
    id: "civ-work-6", pillar: "civil", group: "Construction & Site Work",
    title: "Flooring & Tiling Work",
    desc: "Floor screed, leveling, laser-guided tile laying, marble fixing, and epoxy grouting.",
    overview: "Seamless, hollow-free floor and wall tile installation with anti-stain joint grouts.",
    specs: ["Tile spacers (2mm–4mm) & leveling clips", "100% back-buttering coverage", "Epoxy stain-resistant tile grout", "Granite threshold & sill cutting"],
    examples: ["1,800 sq.ft 4x2 GVT tile installation", "Italian marble laying & mirror polishing"]
  },
  {
    id: "civ-work-7", pillar: "civil", group: "Construction & Site Work",
    title: "Civil Painting & Base Finishing",
    desc: "Exterior primer, waterproofing basecoats, weather-defense paints, and primer prep.",
    overview: "High-durability exterior paints resisting UV fading, algae, and monsoon dampness.",
    specs: ["Alkali-resistant exterior primer", "Elastomeric rain-proof coatings", "Scaffolding safety and surface sanding", "Texture paint coats (roller/trowel)"],
    examples: ["Full bungalow exterior waterproof paint", "Compound wall weather-proof coating"]
  },
  {
    id: "civ-work-8", pillar: "civil", group: "Construction & Site Work",
    title: "Repairs & Renovation (Structural)",
    desc: "Column micro-concreting, beam jacketing, crack repair, and dampness rectification.",
    overview: "Restoration of structural integrity for existing residential and commercial properties.",
    specs: ["Non-shrink polymer micro-concrete", "Rust remover & zinc rich primer", "Epoxy pressure grouting", "Slab core cutting and reinforcement"],
    examples: ["Old house beam jacketing & floor repair", "Severe terrace leakage rehabilitation"]
  },
  {
    id: "civ-pro-1", pillar: "civil", group: "Professionals (Civil)",
    title: "Civil & Structural Engineers",
    desc: "Structural drawings, BOQ estimation, rebar checks, and quality audits.",
    overview: "Qualified engineers for safe, code-compliant RCC design and periodic site inspections.",
    specs: ["RCC Structural Design", "Bar Bending Schedules (BBS)", "Stage-wise Quality Audits", "BOQ & Cost Estimation"],
    examples: ["G+3 residential structural design & site visits"],
    isPro: true
  },
  {
    id: "civ-pro-2", pillar: "civil", group: "Professionals (Civil)",
    title: "Contractors & Project Supervisors",
    desc: "Dedicated turnkey execution, labour management, and daily site reporting.",
    overview: "Single-team site supervision coordinated by GharBanao to keep timelines and quality on track.",
    specs: ["Turnkey Grey Structure", "Daily Progress Photos", "Material Reconciliation", "Multi-trade Site Coordination"],
    examples: ["Full bungalow construction supervision"],
    isPro: true
  },
  {
    id: "civ-pro-3", pillar: "civil", group: "Professionals (Civil)",
    title: "Masons & Construction Workers",
    desc: "Skilled brickwork, plastering, concreting, and tile-laying teams.",
    overview: "Vetted masonry crews assigned based on project size and location.",
    specs: ["Brick & AAC Block Masons", "Plaster & Punning Specialists", "Bar Benders & Shuttering", "Helper & Site Prep Teams"],
    examples: ["6-mason crew for 2-floor plastering"],
    isPro: true
  },
  {
    id: "civ-pro-4", pillar: "civil", group: "Professionals (Civil)",
    title: "Plumbers, Electricians, Painters & Installers",
    desc: "Certified trade technicians for site rough-in, finishing, and repairs.",
    overview: "Experienced technicians coordinated under your single GharBanao project schedule.",
    specs: ["Licensed Electricians", "Sanitary & Pressure Plumbers", "Putty & Texture Painters", "Sanitaryware Installers"],
    examples: ["Dedicated MEP + painting finishing squad"],
    isPro: true
  },

  // ================= INTERIOR & FINISHING =================
  {
    id: "int-work-1", pillar: "interior", group: "Interior Work & Installation",
    title: "Interior Design & Consultation",
    desc: "Concept planning, 3D photorealistic walkthroughs, material palettes, and working drawings.",
    overview: "Bespoke architectural space planning tailored to your budget, ergonomics, and aesthetic taste.",
    specs: ["AutoCAD 2D working floor plans", "3D photorealistic view renders", "Detailed joinery & electrical plans", "Curated material & finish boards"],
    examples: ["Complete 3BHK turnkey interior design package", "Villa living-dining spatial redesign"]
  },
  {
    id: "int-work-2", pillar: "interior", group: "Interior Work & Installation",
    title: "POP & False Ceilings",
    desc: "Gypsum board false ceilings, cove lighting channels, grid ceilings, and acoustic baffles.",
    overview: "Precision framed suspended ceilings that house recessed lights, AC diffusers, and mood coves.",
    specs: ["G.I. channel frame suspension", "Saint-Gobain / USG gypsum boards", "Concealed LED strip coves", "Shadow-line edge trims"],
    examples: ["Hall & master bedroom stepped cove ceiling", "Acoustic grid ceiling for home theatre"]
  },
  {
    id: "int-work-3", pillar: "interior", group: "Interior Work & Installation",
    title: "Woodwork & Carpentry",
    desc: "Custom plywood paneling, TV media consoles, veneer fluted walls, and flush door framing.",
    overview: "Site-crafted and precision factory carpentry with calibrated BWP ply and teak accents.",
    specs: ["BWP/BWR grade calibrated plywood", "Natural veneer / fluted charcoal louvers", "Solid teak wood door frames & beading", "PU / Melamine polish finish"],
    examples: ["Full-height veneer TV backer wall", "Concealed storage beneath staircase"]
  },
  {
    id: "int-work-4", pillar: "interior", group: "Interior Work & Installation",
    title: "Modular Kitchens & Wardrobes",
    desc: "Bespoke modular kitchens and floor-to-ceiling wardrobes with soft-close mechanisms.",
    overview: "Ergonomic kitchen and wardrobe systems manufactured with CNC precision.",
    specs: ["Marine ply (IS 710) carcase & HDHMR", "Acrylic / PU lacquer / laminate shutters", "Blum / Hettich soft-close hinges & tandem drawers", "Anti-fingerprint matte finishes"],
    examples: ["L-shaped island kitchen with pantry unit", "Sliding glass wardrobe with profile lights"]
  },
  {
    id: "int-work-5", pillar: "interior", group: "Interior Work & Installation",
    title: "Kitchen Accessories & Storage Solutions",
    desc: "Pullout pantries, magic corners, cutlery trays, plate racks, and under-sink organizers.",
    overview: "High-grade stainless steel wire baskets and soft-closing organizer mechanisms.",
    specs: ["SS 304 chrome wire baskets", "Tall pantry larder units (6 tiers)", "Blind corner carousel pullouts", "D-waste segregation bins"],
    examples: ["Complete 12-piece organizer fitting package", "Spice rack & bottle pullout combo"]
  },
  {
    id: "int-work-6", pillar: "interior", group: "Interior Work & Installation",
    title: "Plumbing, Bathroom Fittings & Accessories",
    desc: "Thermostatic shower mixers, wall-hung WC with concealed tanks, brass faucets, and vanities.",
    overview: "Premium bath spaces fitted with precision concealed diverters and luxury sanitaryware.",
    specs: ["Brass quarter-turn single lever mixers", "Rimless wall-hung WC with soft-close seat", "Concealed pneumatic dual-flush tanks", "Toughened glass shower partition clamps"],
    examples: ["Master bathroom rain shower & vanity install", "Powder room wall-mounted sensor faucet"]
  },
  {
    id: "int-work-7", pillar: "interior", group: "Interior Work & Installation",
    title: "Painting, Wallpaper & Wall Panels",
    desc: "Luxury interior emulsions, designer wallpapers, PVC/WPC fluted panels, and stucco textures.",
    overview: "Flawless wall finishes featuring anti-bacterial velvet sheen and acoustic texture coats.",
    specs: ["Acrylic wall putty with mechanical sanding", "Ultra-luxury washable emulsions", "Non-woven imported textured wallpapers", "WPC exterior/interior fluted louvers"],
    examples: ["Living room feature wall wallpaper + louvers", "Full flat 3-coat washable emulsion finish"]
  },
  {
    id: "int-work-8", pillar: "interior", group: "Interior Work & Installation",
    title: "Flooring & Tiles (Interior Finish)",
    desc: "Large-format glazed vitrified tiles, engineered hardwood, herringbone flooring, and Italian marble.",
    overview: "High-end interior floor finishes laid with precision leveling and diamond polishing.",
    specs: ["GVT/PGVT slabs up to 6x4 feet", "Solid oak / teak engineered hardwood", "Seamless epoxy color-matched grouts", "Silicate floor densifier and polishing"],
    examples: ["Living area seamless Italian marble layout", "Bedroom warm wooden laminate flooring"]
  },
  {
    id: "int-work-9", pillar: "interior", group: "Interior Work & Installation",
    title: "Lighting & Fixtures",
    desc: "Architectural magnetic track lights, profile lighting, chandeliers, pendants, and smart dimmers.",
    overview: "Tiered architectural illumination combining ambient, task, and accent lighting.",
    specs: ["Surface & recessed magnetic tracks (48V)", "Slim aluminum profile LED channels", "Anti-glare COB architectural downlights", "Smart Wi-Fi / Zigbee dimmable drivers"],
    examples: ["Curated warm 3000K mood lighting setup", "Dining table statement chandelier & track"]
  },
  {
    id: "int-work-10", pillar: "interior", group: "Interior Work & Installation",
    title: "Beautification & Décor",
    desc: "Decorative mirrors, indoor planter partitions, pooja unit jali carvings, and hardware accents.",
    overview: "Curated styling touches that transform functional interiors into warm, elegant living homes.",
    specs: ["Beveled & backlit smart LED mirrors", "CNC brass / Corian cut pooja screens", "Cast brass & brushed gold cabinet handles", "Indoor vertical biophilic planters"],
    examples: ["Foyer console with backlit fluted mirror", "CNC jali carved mandir shrine niche"]
  },
  {
    id: "int-furn-1", pillar: "interior", group: "Furniture & Soft Furnishings",
    title: "Curtains, Blinds & Window Coverings",
    desc: "Motorized tracks, blackout drapes, sheer linen curtains, roman blinds, and wooden venetians.",
    overview: "Custom-stitched window coverings offering daylight control, privacy, and acoustic comfort.",
    specs: ["100% triple-weave blackout drapes", "Linen-look flowing sheer curtains", "Somfy / Tuya smart motorized curtain tracks", "Custom cassette zebra & roller blinds"],
    examples: ["Double-height hall motorized sheer & drapes", "Bedroom blackout roman shade package"]
  },
  {
    id: "int-furn-2", pillar: "interior", group: "Furniture & Soft Furnishings",
    title: "Sofas & Upholstery",
    desc: "Sectional sofas, chesterfields, accent armchairs, daybeds, and custom fabric selection.",
    overview: "Solid hardwood framed living room seating crafted with high-density ergonomic foam.",
    specs: ["Kiln-dried solid marandi/teak frames", "High resilience 40-density foam + feather wrap", "Stain-resistant velvet, suede & leatherette", "Zig-zag steel spring & web suspension"],
    examples: ["8-seater L-shape sofa with chaise", "Wingback accent chairs in emerald suede"]
  },
  {
    id: "int-furn-3", pillar: "interior", group: "Furniture & Soft Furnishings",
    title: "Chairs & Tables",
    desc: "Solid wood dining tables, sintered stone tops, ergonomic study desks, and coffee tables.",
    overview: "Bespoke dining and occasional furniture built to standard architectural ergonomics.",
    specs: ["Italian sintered stone / marble table tops", "Solid wood turned legs & powder-coated steel", "Cushioned dining chairs with lumbar support", "Nesting coffee table & side poufs"],
    examples: ["6-seater sintered stone dining ensemble", "Home office teak desk with wire grommet"]
  },
  {
    id: "int-furn-4", pillar: "interior", group: "Furniture & Soft Furnishings",
    title: "Beds & Other Furniture",
    desc: "King/queen storage beds, upholstered headboards, bedside consoles, and shoe cabinets.",
    overview: "Sturdy bedroom collections featuring hydraulic lift storage and plush acoustic headboards.",
    specs: ["German hydraulic lift gas-spring storage", "Floor-to-ceiling fluted headboard panels", "MDF/ply wood shoe racks with seating bench", "Bar cabinets with wine glass racks"],
    examples: ["Master suite king bed with velvet headboard", "Foyer integrated shoe & coat organizer"]
  },
  {
    id: "int-cust-1", pillar: "interior", group: "Custom & Decorative Work",
    title: "Murals & Wall Art",
    desc: "Hand-painted frescoes, 3D relief plaster murals, metallic resin art, and textured canvas.",
    overview: "Commissioned artist installations creating one-of-a-kind focal points in living areas and foyers.",
    specs: ["Lime wash & plaster relief sculpting", "Metallic leaf gilding (gold/copper/silver)", "UV-resistant acrylic paints & varnish", "Custom scale to match ceiling heights"],
    examples: ["Foyer Pichwai / modern abstract wall mural", "Double-height stairway textured relief art"]
  },
  {
    id: "int-cust-2", pillar: "interior", group: "Custom & Decorative Work",
    title: "Railings (Glass, Steel, Brass & Wood)",
    desc: "Frameless toughened glass railings, SS 304 balustrades, brass inserts, and wooden handrails.",
    overview: "Safety-tested architectural balustrades for balconies, internal staircases, and voids.",
    specs: ["12mm/15mm toughened laminated glass", "Continuous aluminum base shoe channels", "SS 304 / 316 brushed satin hardware", "Solid teak slotted top handrails"],
    examples: ["Staircase frameless glass railing with LED slot", "Terrace SS 304 glass balustrade system"]
  },
  {
    id: "int-cust-3", pillar: "interior", group: "Custom & Decorative Work",
    title: "Aluminium Work: Doors, Windows & Partitions",
    desc: "Slim-profile aluminium sliding systems, thermal-break windows, casement, and office partitions.",
    overview: "Sleek European architectural aluminium profiles with acoustic double-glazing.",
    specs: ["System aluminium profiles (1.8mm–2.5mm)", "Double glazed hermetic units (DGU)", "Smooth heavy-duty roller bearings (up to 300kg)", "Anodized & architectural powder-coat colors"],
    examples: ["Floor-to-ceiling 3-track sliding patio doors", "Soundproof casement bedroom windows with mesh"]
  },
  {
    id: "int-cust-4", pillar: "interior", group: "Custom & Decorative Work",
    title: "Iron Work: Gates, Grills & Custom Fabrication",
    desc: "Laser-cut main gates, safety window grills, spiral staircases, and structural pergola frames.",
    overview: "Robust CNC-cut and wrought-iron metalcraft treated with anti-rust primers and PU finish.",
    specs: ["CNC fiber-laser cut steel panels", "Heavy gauge wrought iron & mild steel", "Zinc-chromate anti-rust primer coat", "Automated motorized sliding gate setup"],
    examples: ["Modern geometric boundary wall gate", "Terrace steel pergola with glass canopy"]
  },
  {
    id: "int-cust-5", pillar: "interior", group: "Custom & Decorative Work",
    title: "Glass Work: Doors, Windows, Partitions & Mirrors",
    desc: "Shower cubicles, fluted glass barn doors, acoustic glass partitions, and antique mirrors.",
    overview: "Custom-tempered architectural glass crafted for safety, transparency, and modern partition aesthetics.",
    specs: ["Toughened clear, frosted & fluted/reeded glass", "Matte black / brass slim aluminum slim frames", "Soft-close hydraulic floor springs & patch fittings", "Copper-free silver backing mirrors"],
    examples: ["Wet-dry bathroom glass cubicle with sliding door", "Living to study fluted glass folding partition"]
  },
  {
    id: "int-cool-1", pillar: "interior", group: "Cooling & Ventilation",
    title: "Air Conditioners: Split, Window, Cassette",
    desc: "5-star inverter split ACs, 4-way ceiling cassettes, copper piping, and drain line routing.",
    overview: "Sized and positioned based on room heat-load calculation for silent, energy-efficient cooling.",
    specs: ["100% inner-grooved copper coil units", "Twin-rotary inverter compressors", "Ceiling recessed 4-way round flow cassettes", "Concealed insulated copper piping & drain lines"],
    examples: ["2.0 Ton cassette AC for living room", "1.5 Ton 5-star inverter split for bedroom"]
  },
  {
    id: "int-cool-2", pillar: "interior", group: "Cooling & Ventilation",
    title: "Central Cooling & VRV / VRF Systems",
    desc: "Multi-zone VRV/VRF central systems, concealed ductable indoor units, and slim linear diffusers.",
    overview: "High-efficiency commercial-grade central AC where one outdoor unit powers the entire home.",
    specs: ["Single outdoor unit driving up to 14 indoors", "Variable refrigerant volume technology", "Concealed slim low-static ductable units", "Architectural slot line diffusers in POP ceiling"],
    examples: ["Complete 5BHK villa VRV cooling system", "Duplex central climate control solution"]
  },
  {
    id: "int-cool-3", pillar: "interior", group: "Cooling & Ventilation",
    title: "Ducting & Fresh Air Ventilation",
    desc: "Galvanized sheet ducting, thermal insulation, fresh air heat recovery (HRV), and bathroom exhaust.",
    overview: "Engineered duct layout ensuring uniform airflow, zero noise, and filtered fresh air exchange.",
    specs: ["Class-1 fire retardant nitrile rubber insulation", "Galvanized iron (GI) precision bent ducts", "Energy Recovery Ventilators (ERV/HRV)", "Acoustic line baffles for whisper-quiet ops"],
    examples: ["Central AC duct network for ground floor", "Multi-toilet inline centrifugal exhaust system"]
  },
  {
    id: "int-cool-4", pillar: "interior", group: "Cooling & Ventilation",
    title: "AC Supply, Design, Installation, Repair & AMC",
    desc: "Heat-load calculation, site piping pre-installation, gas charging, testing, and annual maintenance.",
    overview: "End-to-end HVAC lifecycle care managed solely by our certified in-house cooling technicians.",
    specs: ["Trained & certified HVAC installation squad", "Nitrogen pressure leak testing at 450 PSI", "Digital vacuum pump air evacuation", "GharBanao 1-year installation warranty"],
    examples: ["Pre-piping rough-in before false ceiling", "Comprehensive villa annual cooling maintenance"]
  },
  {
    id: "int-pro-1", pillar: "interior", group: "Professionals (Interior)",
    title: "Interior Designers & 3D Visualizers",
    desc: "Lead designers, space planners, 3D artists, and site coordinators.",
    overview: "Creative experts who guide material choices, color palettes, and lighting design.",
    specs: ["Architecture/Interior Design Degrees", "3ds Max & V-Ray photorealism", "Material specification dossiers", "Weekly design site audits"],
    examples: ["Dedicated interior designer assigned to your project"],
    isPro: true
  },
  {
    id: "int-pro-2", pillar: "interior", group: "Professionals (Interior)",
    title: "Carpenters & Master Woodworkers",
    desc: "Veneer pressing, joinery, modular furniture assembly, and polishing artisans.",
    overview: "Skilled carpenters equipped with laser levels and precision portable saws.",
    specs: ["Master joinery craftsmen", "PU & polyester high-gloss polishers", "Veneer edge-banding & trimming", "Concealed hardware specialists"],
    examples: ["4-carpenter squad for on-site bespoke woodwork"],
    isPro: true
  },
  {
    id: "int-pro-3", pillar: "interior", group: "Professionals (Interior)",
    title: "Kitchen & Wardrobe Installation Teams",
    desc: "Factory-trained technicians for modular cabinet leveling, hinge adjustment, and countertop mounting.",
    overview: "Specialized installation crews ensuring millimeter-perfect alignment of modular boxes.",
    specs: ["Laser level wall bracket mounting", "Hettich/Blum certified fitters", "Under-sink plumbing collar seals", "Appliance cut-out & integration"],
    examples: ["Modular kitchen and 3 wardrobes install team"],
    isPro: true
  },
  {
    id: "int-pro-4", pillar: "interior", group: "Professionals (Interior)",
    title: "Curtain, Upholstery & Furniture Specialists",
    desc: "Drapery tailors, motorized track technicians, and custom furniture upholsterers.",
    overview: "Textile and furnishing experts ensuring perfect drapes, pleats, and sofa cushion comfort.",
    specs: ["Site measurement & steam pressing", "Motorized track wiring & remote pairing", "High-density foam re-upholstery", "Leatherette & velvet stitching"],
    examples: ["Full home curtain stitching & motorized track setup"],
    isPro: true
  },
  {
    id: "int-pro-5", pillar: "interior", group: "Professionals (Interior)",
    title: "POP Workers, Painters & Mural Artists",
    desc: "Gypsum framework technicians, punning artists, airless spray painters, and muralists.",
    overview: "Finishing craftsmen providing razor-sharp ceiling coves and velvety smooth walls.",
    specs: ["True-level channel framers", "Airless spray paint operators", "Texture finish trowel masters", "Fine art & gold-leaf gilding artists"],
    examples: ["False ceiling & painting team for 3BHK flat"],
    isPro: true
  },
  {
    id: "int-pro-6", pillar: "interior", group: "Professionals (Interior)",
    title: "Aluminium, Iron, Railing & Glass Fabricators",
    desc: "Certified welders, glass cutting specialists, and architectural system window installers.",
    overview: "Metal and glazing artisans equipped with modern jigs and argon welding equipment.",
    specs: ["Precision miter cutting equipment", "TIG/MIG welding technicians", "Heavy glass vacuum lifter teams", "Water-tight silicone sealant application"],
    examples: ["Balcony railing & aluminium window fabrication squad"],
    isPro: true
  },
  {
    id: "int-pro-7", pillar: "interior", group: "Professionals (Interior)",
    title: "AC & Central Cooling Technicians",
    desc: "Refrigeration engineers, sheet-metal duct fabricators, and VRV commission specialists.",
    overview: "HVAC specialists handling everything from copper brazing to digital airflow balancing.",
    specs: ["Oxy-acetylene copper brazing", "Digital vacuum & micron gauge testing", "CFM anemometer airflow balancing", "Central controller programming"],
    examples: ["VRV commissioning & ducting technician team"],
    isPro: true
  },
  {
    id: "int-pro-8", pillar: "interior", group: "Professionals (Interior)",
    title: "Plumbers, Electricians & Installation Teams",
    desc: "Luxury sanitaryware installers, smart switchboard technicians, and appliance fitters.",
    overview: "Final trade finishing squad ensuring leak-free bathrooms and flawlessly functioning switches.",
    specs: ["Concealed cistern & diverter specialists", "LED profile & track light wiring", "Water heater & pressure pump fitment", "Post-handover functional testing"],
    examples: ["Final finishing squad for handover readiness"],
    isPro: true
  }
];

export interface TrackedEnquiry {
  ref: string;
  name: string;
  phone: string;
  email: string;
  location: string;
  locality: string;
  date: string;
  scope: string;
  items: string[];
  scopeType: "civil" | "interior" | "both";
  status: "Review" | "Matching" | "Proposal" | "Approved" | "Active" | "Completed";
  currentStageIdx: number;
  assignedManager: string;
  supplierMatches: { name: string; role: string; location: string; status: string }[];
  proMatches: { name: string; role: string; status: string }[];
  milestones: { name: string; date: string; status: "completed" | "in_progress" | "pending"; cost: string }[];
  proposal: {
    materialTotal: number;
    laborTotal: number;
    managementFee: number;
    tax: number;
    grandTotal: number;
    validTill: string;
  };
}

export const DEMO_ENQUIRIES: Record<string, TrackedEnquiry> = {
  "GB-2026-1042": {
    ref: "GB-2026-1042",
    name: "Vikramaditya Sharma",
    phone: "+91 98260 11234",
    email: "vikram.sharma@gmail.com",
    location: "Indore",
    locality: "Super Corridor, Scheme 151",
    date: "24 Nov 2026",
    scope: "Full Villa Turnkey: Foundation, Modular Kitchen, POP & Central VRV",
    scopeType: "both",
    items: ["civ-mat-1", "civ-work-1", "int-work-2", "int-work-4", "int-cool-2"],
    status: "Proposal",
    currentStageIdx: 2,
    assignedManager: "Er. Rajesh Verma (Lead Project Coordinator, Indore)",
    supplierMatches: [
      { name: "MP Infra Materials Hub", role: "TMT & UltraTech Cement", location: "Laxmibai Nagar, Indore", status: "Pricing Locked" },
      { name: "EuroWood Modular Factory", role: "Marine BWP Ply & Acrylic", location: "Sanwer Road Industrial Area", status: "Drawings Approved" },
      { name: "Daikin VRV Commercial Channel", role: "Central AC Outdoor & Diffusers", location: "AB Road, Indore", status: "Heat-load verified" }
    ],
    proMatches: [
      { name: "Er. Amit Chouksey", role: "Structural Engineer (BBS & RCC Audits)", status: "Assigned" },
      { name: "Shri Balaji Masonry & Civil Squad", role: "Footing, AAC Blockwork & Plaster", status: "Allocated (8 Masons)" },
      { name: "Craftsman Kitchen Joiners", role: "Factory CNC Assembly & Hardware", status: "Ready for Dispatch" }
    ],
    milestones: [
      { name: "1. Foundation & Footing Casting", date: "10 Dec 2026", status: "pending", cost: "₹ 4,85,000" },
      { name: "2. G+1 RCC Frame & AAC Blockwork", date: "05 Jan 2027", status: "pending", cost: "₹ 7,20,000" },
      { name: "3. Concealed MEP & VRV Copper Rough-in", date: "25 Jan 2027", status: "pending", cost: "₹ 3,40,000" },
      { name: "4. Modular Kitchen & Wardrobe Installation", date: "15 Feb 2027", status: "pending", cost: "₹ 4,60,000" },
      { name: "5. Final Coat Paint, Lighting & Handover", date: "05 Mar 2027", status: "pending", cost: "₹ 2,35,000" }
    ],
    proposal: {
      materialTotal: 1485000,
      laborTotal: 520000,
      managementFee: 140000,
      tax: 95000,
      grandTotal: 2240000,
      validTill: "15 Dec 2026"
    }
  },
  "GB-2026-1088": {
    ref: "GB-2026-1088",
    name: "Sunita Agrawal",
    phone: "+91 94250 88712",
    email: "sunita.agrawal@yahoo.co.in",
    location: "Bhopal",
    locality: "Arera Colony, E-3",
    date: "26 Nov 2026",
    scope: "Modular Kitchen, False Ceilings & Teak Woodwork",
    scopeType: "interior",
    items: ["int-work-2", "int-work-3", "int-work-4", "int-furn-1"],
    status: "Matching",
    currentStageIdx: 1,
    assignedManager: "Ananya Saxena (Interior Coordinator, Bhopal)",
    supplierMatches: [
      { name: "Bhopal Woodworks Co.", role: "BWP Grade Marine Plywood", location: "Govindpura, Bhopal", status: "Matching" },
      { name: "Gyproc Saint-Gobain Channel", role: "Gypsum Boards & G.I. Frame", location: "MP Nagar Zone II", status: "Confirmed" }
    ],
    proMatches: [
      { name: "Master Suresh & Joinery Team", role: "Veneer Fluted Wall & Wardrobes", status: "Shortlisted" },
      { name: "Pooja POP & Lighting Electricians", role: "Stepped Cove Ceiling & Tracks", status: "Pending Schedule" }
    ],
    milestones: [
      { name: "1. 3D Design Approval & Site Verification", date: "02 Dec 2026", status: "completed", cost: "₹ 35,000" },
      { name: "2. POP Framing & Ambient Lighting Channels", date: "18 Dec 2026", status: "in_progress", cost: "₹ 1,15,000" },
      { name: "3. Factory Modular Kitchen Carcase Dispatch", date: "05 Jan 2027", status: "pending", cost: "₹ 2,40,000" },
      { name: "4. Wardrobes, Curtains & Handover", date: "20 Jan 2027", status: "pending", cost: "₹ 1,60,000" }
    ],
    proposal: {
      materialTotal: 345000,
      laborTotal: 135000,
      managementFee: 42000,
      tax: 28000,
      grandTotal: 550000,
      validTill: "20 Dec 2026"
    }
  }
};
