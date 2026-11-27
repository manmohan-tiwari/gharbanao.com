// =========================================================================
// GharBanao — Clean Architectural Catalog & Coordination System
// =========================================================================

const CATEGORY_IMAGES = {
  // Civil Structure - Pure Architectural & Site Imagery (No stock faces)
  "civ-mat-1": "https://images.unsplash.com/photo-1589939705384-5185137a7f0f?auto=format&fit=crop&w=700&q=80", // Bricks & Aggregates
  "civ-mat-2": "https://images.unsplash.com/photo-1632759145351-1d592919f522?auto=format&fit=crop&w=700&q=80", // Roofing & Waterproofing
  "civ-mat-3": "https://images.unsplash.com/photo-1542013936693-884638332954?auto=format&fit=crop&w=700&q=80", // Plumbing Conduits & Pipes
  "civ-mat-4": "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=700&q=80", // Tiles & Natural Stone
  "civ-work-1": "https://images.unsplash.com/photo-1517581177682-a085bb7ffb15?auto=format&fit=crop&w=700&q=80", // Foundation & Site Excavation
  "civ-work-2": "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=700&q=80", // Brickwork & Blockwork Site
  "civ-work-3": "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=700&q=80", // Plastering & POP Architectural Prep
  "civ-work-4": "https://images.unsplash.com/photo-1542013936693-884638332954?auto=format&fit=crop&w=700&q=80", // Plumbing & Electrical Piping Layout
  "civ-work-5": "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=700&q=80", // Roofing & Villa Structure
  "civ-work-6": "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=700&q=80", // Flooring & Tiling Polish
  "civ-work-7": "https://images.unsplash.com/photo-1589939705384-5185137a7f0f?auto=format&fit=crop&w=700&q=80", // Wall Finishing & Surface Prep
  "civ-work-8": "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=700&q=80", // Renovation & Structural Layout
  "civ-pro-1": "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=700&q=80", // Structural & Civil Engineers (Drawings & Calc)
  "civ-pro-2": "https://images.unsplash.com/photo-1590381105924-c72589b9ef3f?auto=format&fit=crop&w=700&q=80", // Project Supervisors & Site Ops (Turnkey Grey Structure)
  "civ-pro-3": "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=700&q=80", // Masonry & Construction Teams
  "civ-pro-4": "https://images.unsplash.com/photo-1542013936693-884638332954?auto=format&fit=crop&w=700&q=80", // MEP Site Teams & Installers

  // Interior & Finishing - Modern Indian Homes & Materials
  "int-work-1": "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=700&q=80", // Interior Design & Consultation
  "int-work-2": "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=700&q=80", // False Ceilings & POP Lighting
  "int-work-3": "https://images.unsplash.com/photo-1538688525198-9b88f6f53126?auto=format&fit=crop&w=700&q=80", // Woodwork & Architectural Carpentry
  "int-work-4": "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=700&q=80", // Modular Kitchens & Wardrobes
  "int-work-5": "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=700&q=80", // Kitchen Hardware & Pullouts
  "int-work-6": "https://images.unsplash.com/photo-1584622781564-1d987f7333c1?auto=format&fit=crop&w=700&q=80", // Premium Bathroom Fittings
  "int-work-7": "https://images.unsplash.com/photo-1615529182904-14819c35db37?auto=format&fit=crop&w=700&q=80", // Wallpaper & Wall Fluted Panels
  "int-work-8": "https://images.unsplash.com/photo-1581858726788-75bc0f6a952d?auto=format&fit=crop&w=700&q=80", // Wooden & Marble Flooring
  "int-work-9": "https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?auto=format&fit=crop&w=700&q=80", // Architectural Lighting & Fixtures
  "int-work-10": "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=700&q=80", // Beautification & Décor Styling
  "int-furn-1": "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=700&q=80", // Sheer Drapes & Curtains
  "int-furn-2": "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=700&q=80", // Sofas & Bespoke Upholstery
  "int-furn-3": "https://images.unsplash.com/photo-1617806118233-18e1de247200?auto=format&fit=crop&w=700&q=80", // Dining Tables & Seating
  "int-furn-4": "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=700&q=80", // Beds & Bedroom Suites
  "int-cust-1": "https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&w=700&q=80", // Murals & Wall Art Craft
  "int-cust-2": "https://images.unsplash.com/photo-1600565193348-f74bd3c7ccdf?auto=format&fit=crop&w=700&q=80", // Glass & Steel Railings
  "int-cust-3": "https://images.unsplash.com/photo-1509644851169-2acc08aa25b5?auto=format&fit=crop&w=700&q=80", // Aluminium Windows & Partitions
  "int-cust-4": "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=700&q=80", // Iron Gates & Custom Fabrication
  "int-cust-5": "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=700&q=80", // Glass Partitions & Mirrors
  "int-cool-1": "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=700&q=80", // Air Conditioners
  "int-cool-2": "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=700&q=80", // Central VRV Cooling
  "int-cool-3": "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=700&q=80", // Ducting & Fresh Air Ventilation
  "int-cool-4": "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=700&q=80", // AC Installation & Maintenance
  "int-pro-1": "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=700&q=80", // Interior Designers & 3D Visualizers
  "int-pro-2": "https://images.unsplash.com/photo-1538688525198-9b88f6f53126?auto=format&fit=crop&w=700&q=80", // Master Carpenters & Joiners
  "int-pro-3": "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=700&q=80", // Modular Installers
  "int-pro-4": "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=700&q=80", // Upholstery & Soft Furnishing Pros
  "int-pro-5": "https://images.unsplash.com/photo-1578328819058-b69f3a3b0f6b?auto=format&fit=crop&w=700&q=80", // POP & Mural Artists
  "int-pro-6": "https://images.unsplash.com/photo-1600565193348-f74bd3c7ccdf?auto=format&fit=crop&w=700&q=80", // Glass & Metal Fabricators
  "int-pro-7": "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=700&q=80", // HVAC & Central Cooling Engineers
  "int-pro-8": "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=700&q=80"  // Plumbing & Electrical Finishing Teams
};

const LOCATION_DATA = {
  "Indore": { suppliers: 48, pros: 85, sla: "Site visit within 24 hours", zones: "Vijay Nagar, AB Road, Super Corridor, Rau, Palasia" },
  "Bhopal": { suppliers: 36, pros: 64, sla: "Site visit within 24–36 hours", zones: "Arera Colony, Kolar Road, MP Nagar, Hoshangabad Rd" },
  "Ujjain": { suppliers: 22, pros: 41, sla: "Site visit within 48 hours", zones: "Freeganj, Nanakheda, Dewas Road, Rishi Nagar" },
  "Jaipur": { suppliers: 54, pros: 96, sla: "Site visit within 24 hours", zones: "Vaishali Nagar, Malviya Nagar, Mansarovar, C-Scheme" },
  "Pune": { suppliers: 72, pros: 120, sla: "Site visit within 24 hours", zones: "Baner, Wakad, Kothrud, Kharadi, Viman Nagar" },
  "Delhi NCR": { suppliers: 110, pros: 190, sla: "Same-day / next-day consultation", zones: "Gurugram, Noida, South Delhi, Dwarka, Ghaziabad" },
  "Bengaluru": { suppliers: 94, pros: 165, sla: "Site visit within 24 hours", zones: "Whitefield, Indiranagar, HSR, Yelahanka, Sarjapur" }
};

const CATEGORIES = [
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
    desc: "Terrace, basement, and wet-area waterproofing membranes and roofing sheets.",
    overview: "Elastomeric coatings, crystalline waterproofing compounds, APP membranes, and insulated roofing sheets.",
    specs: ["2K Acrylic / PU Waterproofing", "SBS / APP Torch-on Membranes", "Stone-coated & Color-coated Roofing", "Heat-reflective Terrace Coatings"],
    examples: ["Terrace heat-proofing + leak seal", "Sunken bathroom & balcony treatment"]
  },
  {
    id: "civ-mat-3", pillar: "civil", group: "Materials",
    title: "Plumbing & Electrical Materials",
    desc: "CPVC/UPVC pipes, concealed conduits, FRLS wiring, switchgear, and DBs.",
    overview: "Concealed piping systems, drainage fittings, flame-retardant copper wiring, and modular distribution boards.",
    specs: ["CPVC / UPVC / SWR Piping Systems", "FRLS Copper Wires (1.0–6.0 sq.mm)", "MCB / RCCB Distribution Panels", "Concealed Cisterns & Valves"],
    examples: ["3BHK concealed plumbing & electrical rough-in kit"]
  },
  {
    id: "civ-mat-4", pillar: "civil", group: "Materials",
    title: "Tiles, Flooring & Stone",
    desc: "Vitrified tiles, Italian/Indian marble, granite, Kota, and outdoor pavers.",
    overview: "Curated floor and wall tiles, natural stone slabs, staircases, and heavy-duty parking pavers.",
    specs: ["GVT / PGVT Vitrified (600x1200mm+)", "Granite & Quartz Counter Slabs", "Anti-skid Bathroom & Balcony Tiles", "Adhesives & Epoxy Grouts"],
    examples: ["Living room large-format marble-look flooring", "Parking interlocking pavers"]
  },
  {
    id: "civ-work-1", pillar: "civil", group: "Construction & Site Work",
    title: "Foundation & Excavation",
    desc: "Site clearing, earthwork, footing excavation, PCC, and plinth beams.",
    overview: "End-to-end substructure execution as per structural drawings with level verification.",
    specs: ["JCB / Manual Excavation", "Anti-termite Soil Treatment", "PCC Bed & RCC Footings", "Plinth Beam & Backfilling"],
    examples: ["G+2 residential plot excavation & plinth"]
  },
  {
    id: "civ-work-2", pillar: "civil", group: "Construction & Site Work",
    title: "Brickwork & Blockwork",
    desc: "Load-bearing and partition walls with plumb, curing, and lintel bands.",
    overview: "Accurate masonry using clay bricks, fly-ash bricks, or AAC blocks with thin-bed mortar.",
    specs: ["9-inch & 4.5-inch Brick Walls", "AAC Block Masonry with Polymer Mortar", "RCC Lintel & Sill Bands", "10-day Curing Protocol"],
    examples: ["Full floor AAC partition & exterior walls"]
  },
  {
    id: "civ-work-3", pillar: "civil", group: "Construction & Site Work",
    title: "Plastering & POP",
    desc: "Internal/external cement plastering, chicken-mesh joints, and gypsum punning.",
    overview: "Smooth, plumb wall finishing ready for primer and paint with crack-resistant joint treatment.",
    specs: ["12mm Internal & 18mm External Plaster", "Fiber / Chicken Mesh at RCC Joints", "POP Punning & Leveling", "Weatherproof External Finish"],
    examples: ["Complete interior POP wall punning for 3BHK"]
  },
  {
    id: "civ-work-4", pillar: "civil", group: "Construction & Site Work",
    title: "Plumbing & Electrical Work",
    desc: "Concealed chasing, pressure-tested piping, wiring, earthing, and DB setup.",
    overview: "Licensed execution of water supply, drainage lines, pressure testing, and safe 3-phase wiring.",
    specs: ["Wall Chasing & Conduit Laying", "Hydro-pressure Pipe Testing", "Earthing & Inverter/DG Wiring", "Final Fixture Termination"],
    examples: ["Full house concealed MEP rough-in & testing"]
  },
  {
    id: "civ-work-5", pillar: "civil", group: "Construction & Site Work",
    title: "Roofing & Waterproofing",
    desc: "Slope screed, brick-bat coba, chemical coats, and pergola/shed roofing.",
    overview: "Multi-layer waterproofing execution for roofs, water tanks, and wet areas with flood testing.",
    specs: ["Brick-bat Coba & Screeding", "72-Hour Ponding Test", "Polycarbonate / Metal Pergola Roof", "Expansion Joint Sealing"],
    examples: ["2,000 sq.ft terrace waterproofing with 5-yr warranty"]
  },
  {
    id: "civ-work-6", pillar: "civil", group: "Construction & Site Work",
    title: "Flooring & Tiling",
    desc: "Laser-leveled tile laying, stone polishing, skirting, and epoxy grouting.",
    overview: "Precision installation using tile spacers, leveling clips, and diamond polishing for natural stone.",
    specs: ["Zero-joint Spacer Laying", "Staircase Granite Bullnosing", "Diamond Marble Polishing", "Stain-free Epoxy Grouting"],
    examples: ["Italian marble laying & mirror polish"]
  },
  {
    id: "civ-work-7", pillar: "civil", group: "Construction & Site Work",
    title: "Painting",
    desc: "Interior emulsion, exterior weather-coat, texture finishes, and wood/metal polish.",
    overview: "Surface preparation, 2-coat putty, primer, and roller/spray finish with dust-free sanding.",
    specs: ["2-Coat Wall Putty + Primer", "Washable Matte / Silk Emulsion", "Weather-shield Exterior Coat", "PU / Melamine Wood Polish"],
    examples: ["Full exterior & interior repainting"]
  },
  {
    id: "civ-work-8", pillar: "civil", group: "Construction & Site Work",
    title: "Repairs & Renovation",
    desc: "Structural retrofitting, dampness cure, bathroom remodeling, and wall alterations.",
    overview: "Targeted renovation without disrupting the rest of your home, managed with debris clearance.",
    specs: ["Seepage & Crack Injection", "Bathroom & Kitchen Remodel", "Layout Wall Modification", "Balcony & Facade Facelift"],
    examples: ["Complete 2-bathroom modern renovation in 18 days"]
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
    desc: "Space planning, 3D renders, material boards, lighting layouts, and BOQs.",
    overview: "Tailored interior concepts balancing aesthetics, storage, ergonomics, and your target budget.",
    specs: ["2D Furniture & Electrical Layouts", "Photorealistic 3D Views", "Material & Color Palette Boards", "Working Drawings for Site"],
    examples: ["Complete 3BHK modern warm-minimalist design"]
  },
  {
    id: "int-work-2", pillar: "interior", group: "Interior Work & Installation",
    title: "POP & False Ceilings",
    desc: "Gypsum board, POP coves, recessed profile lighting, and wooden/PVC ceilings.",
    overview: "GI-framed false ceilings with integrated AC vents, curtain pelmets, and cove LEDs.",
    specs: ["12.5mm Moisture-resistant Gypsum", "GI Channel Framing (0.5mm+)", "Cove, Profile & Magnetic Tracks", "POP Cornices & Mouldings"],
    examples: ["Living + 3 bedrooms false ceiling with cove pelmets"]
  },
  {
    id: "int-work-3", pillar: "interior", group: "Interior Work & Installation",
    title: "Woodwork & Carpentry",
    desc: "Doors, TV units, wall paneling, pooja units, study desks, and custom storage.",
    overview: "Precision site carpentry and factory-finished woodwork using BWP/BWR plywood and HDHMR.",
    specs: ["BWP 710 Marine Ply / HDHMR", "Veneer, Laminate, Fluted & PU", "Soft-close Hardware", "Main Door & Veneer Paneling"],
    examples: ["Double-height TV console + fluted oak paneling"]
  },
  {
    id: "int-work-4", pillar: "interior", group: "Interior Work & Installation",
    title: "Modular Kitchens & Wardrobes",
    desc: "L-shape, parallel, island kitchens & sliding/hinged floor-to-ceiling wardrobes.",
    overview: "Factory-pressed edge-banded modules with ergonomic storage, tall units, and corner carousels.",
    specs: ["Acrylic, Membrane, PU & Laminate", "Carcass: BWP Ply / Stainless / HDHMR", "Quartz / Granite Countertops", "Loft & Walk-in Wardrobe Systems"],
    examples: ["12x10 ft Acrylic L-kitchen + 3 sliding wardrobes"]
  },
  {
    id: "int-work-5", pillar: "interior", group: "Interior Work & Installation",
    title: "Kitchen Accessories",
    desc: "Tandem drawers, magic corners, pantry pull-outs, built-in bins, and chimneys.",
    overview: "Curated internal organizers and appliances integrated seamlessly during kitchen installation.",
    specs: ["Soft-close Tandem & Cutlery Trays", "Magic Corner & Tall Pantry Units", "Under-sink Pull-outs & Bins", "Chimney, Hob & Built-in Oven Fitment"],
    examples: ["Complete 15-piece modular kitchen hardware kit"]
  },
  {
    id: "int-work-6", pillar: "interior", group: "Interior Work & Installation",
    title: "Plumbing, Bathroom Fittings & Accessories",
    desc: "Rain showers, concealed diverters, vanities, mirrors, and glass enclosures.",
    overview: "Supply and leak-free installation of modern sanitaryware, CP fittings, and vanity counters.",
    specs: ["Concealed Diverters & Thermostats", "Wall-hung WCs & Table-top Basins", "Floating Waterproof Vanities", "Towel Rails & Niche Lighting"],
    examples: ["3 luxury bathroom fit-outs with LED mirrors"]
  },
  {
    id: "int-work-7", pillar: "interior", group: "Interior Work & Installation",
    title: "Painting, Wallpaper & Wall Panels",
    desc: "Designer wallpapers, WPC/charcoal louvers, 3D wall panels, and limewash.",
    overview: "Transform feature walls with textured paints, imported wallpapers, and acoustic/WPC paneling.",
    specs: ["Non-woven & Vinyl Wallpapers", "WPC Fluted & Charcoal Louvers", "PU Stone & 3D Wall Panels", "Royal Play & Limewash Textures"],
    examples: ["Master bedroom headboard wall with louvers + wallpaper"]
  },
  {
    id: "int-work-8", pillar: "interior", group: "Interior Work & Installation",
    title: "Flooring & Tiles",
    desc: "Wooden laminate, SPC/vinyl flooring, deck tiles, and designer bathroom tiles.",
    overview: "Warm interior flooring options installed over leveled subfloors with matching skirting.",
    specs: ["Engineered & Laminate Wood", "100% Waterproof SPC Flooring", "WPC Outdoor Balcony Decking", "Subway & Mosaic Feature Tiles"],
    examples: ["Master bedroom herringbone wooden flooring"]
  },
  {
    id: "int-work-9", pillar: "interior", group: "Interior Work & Installation",
    title: "Lighting & Fixtures",
    desc: "COB spots, profile LEDs, chandeliers, wall sconces, and smart switches.",
    overview: "Layered ambient, task, and accent lighting supplied and installed with clean wiring.",
    specs: ["Warm/Tunable COB & Track Lights", "Recessed Aluminium Profile LEDs", "Dining Chandeliers & Pendants", "Touch / Automation Switches"],
    examples: ["Whole-home 3000K warm architectural lighting"]
  },
  {
    id: "int-work-10", pillar: "interior", group: "Interior Work & Installation",
    title: "Beautification & Décor",
    desc: "Statement mirrors, indoor planters, art frames, rugs, and styling.",
    overview: "Final styling layer that brings warmth, balance, and personality to every room.",
    specs: ["Backlit & Brass-frame Mirrors", "Curated Wall Art & Rugs", "Balcony Planters & Artificial Turf", "Console & Table Styling"],
    examples: ["Foyer & living room complete styling package"]
  },
  {
    id: "int-furn-1", pillar: "interior", group: "Furniture & Soft Furnishings",
    title: "Curtains, Blinds & Window Coverings",
    desc: "Sheer + blackout drapes, motorized tracks, Roman, roller, and zebra blinds.",
    overview: "Custom-measured fabrics, concealed ceiling tracks, and neat pleating installed on site.",
    specs: ["Blackout + Linen Sheer Layering", "Motorized & Remote Tracks", "Wooden Venetian & Roller Blinds", "Pelmet & Tie-back Hardware"],
    examples: ["Full 3BHK double-track sheer + blackout curtains"]
  },
  {
    id: "int-furn-2", pillar: "interior", group: "Furniture & Soft Furnishings",
    title: "Sofas & Upholstery",
    desc: "Custom L-shape sofas, Chesterfield, recliners, loungers, and fabric re-upholstery.",
    overview: "Kiln-dried hardwood frames, high-density HR foam, and stain-resistant bouclé/velvet/leatherette.",
    specs: ["Solid Teak / Pine Inner Frame", "40-Density HR Foam + Pocket Springs", "Spill-resistant Fabrics", "Custom Sizing to Room Plan"],
    examples: ["8-seater L-shape living room sofa + accent chairs"]
  },
  {
    id: "int-furn-3", pillar: "interior", group: "Furniture & Soft Furnishings",
    title: "Chairs & Tables",
    desc: "Dining sets, marble/wood coffee tables, bar stools, and ergonomic study chairs.",
    overview: "Crafted solid wood, metal-base, and stone-top tables paired with comfortable seating.",
    specs: ["6/8-Seater Marble & Teak Dining", "Nesting Coffee & Side Tables", "Upholstered Dining & Accent Chairs", "Home-office Desks & Seating"],
    examples: ["6-seater fluted base dining table with chairs"]
  },
  {
    id: "int-furn-4", pillar: "interior", group: "Furniture & Soft Furnishings",
    title: "Beds & Other Furniture",
    desc: "Hydraulic storage beds, upholstered headboards, side tables, and dressers.",
    overview: "Durable bedroom and utility furniture built to exact room dimensions and finish theme.",
    specs: ["King / Queen Hydraulic Storage Beds", "Cushioned & Cane Headboards", "Bedside Tables & Chest of Drawers", "Shoe Racks & Console Units"],
    examples: ["3 custom hydraulic beds with upholstered headboards"]
  },
  {
    id: "int-cust-1", pillar: "interior", group: "Custom & Decorative Work",
    title: "Murals & Wall Art",
    desc: "Hand-painted murals, 3D relief sculptures, CNC jalis, and brass inlays.",
    overview: "Bespoke artistic focal points crafted by specialist muralists for foyers, living rooms, and temples.",
    specs: ["Hand-painted Botanical / Abstract", "3D POP / Siporex Relief Murals", "Metal & Brass Wall Installations", "Custom Pooja Backdrop Art"],
    examples: ["Double-height foyer 3D relief mural"]
  },
  {
    id: "int-cust-2", pillar: "interior", group: "Custom & Decorative Work",
    title: "Railings",
    desc: "SS, toughened glass, mild steel, brass, and wood-capped staircase & balcony railings.",
    overview: "Architectural railings fabricated and installed with clean structural anchoring.",
    specs: ["12mm Toughened Glass + SS Spigots", "MS Powder-coated Minimalist Bars", "Teak Handrail + Brass Balusters", "Balcony & Terrace Safety Railings"],
    examples: ["Duplex internal staircase glass & teak railing"]
  },
  {
    id: "int-cust-3", pillar: "interior", group: "Custom & Decorative Work",
    title: "Aluminium Work: Doors, Windows, Partitions & Custom",
    desc: "Slim-profile sliding doors, acoustic windows, office partitions, and mosquito mesh.",
    overview: "Powder-coated and anodized architectural aluminium systems with multi-point locking.",
    specs: ["Slim-line Sliding Balcony Doors", "Casement & Tilt-Turn Windows", "Fluted Glass Slim Partitions", "Pleated Mosquito Mesh Systems"],
    examples: ["Living-to-balcony 3-track slim aluminium slider"]
  },
  {
    id: "int-cust-4", pillar: "interior", group: "Custom & Decorative Work",
    title: "Iron Work: Gates, Grills, Railings & Custom",
    desc: "CNC laser-cut main gates, safety grills, pergolas, and wrought-iron fabrication.",
    overview: "Heavy-gauge MS fabrication with anti-rust epoxy primer and automotive PU/powder finish.",
    specs: ["Automated / Manual Main Gates", "Designer Window Grills", "MS Staircase & Loft Structures", "Terrace Pergolas & Gazebos"],
    examples: ["CNC laser-cut main gate with wood-finish louvers"]
  },
  {
    id: "int-cust-5", pillar: "interior", group: "Custom & Decorative Work",
    title: "Glass Work: Doors, Windows, Partitions, Mirrors & Railings",
    desc: "Frameless shower cubicles, lacquered glass, fluted partitions, and bevelled mirrors.",
    overview: "Toughened, frosted, tinted, and acoustic architectural glass installations.",
    specs: ["10/12mm Toughened Shower Cubicles", "Fluted & Tinted Kitchen Partitions", "Lacquered Back-painted Glass", "LED & Rose-gold Bevelled Mirrors"],
    examples: ["2 frameless bathroom glass cubicles + fluted partition"]
  },
  {
    id: "int-cool-1", pillar: "interior", group: "Cooling & Ventilation",
    title: "Air Conditioners (Split, Window, Cassette & More)",
    desc: "Inverter split, 4-way cassette, tower, and window ACs sized for your rooms.",
    overview: "Heat-load calculation, unit supply, copper piping concealment, and commissioning.",
    specs: ["3-Star / 5-Star Inverter Splits", "4-Way & 1-Way Ceiling Cassettes", "Concealed Copper & Drain Piping", "Heavy-duty Outdoor Brackets"],
    examples: ["4 inverter splits + 1 living room cassette AC"]
  },
  {
    id: "int-cool-2", pillar: "interior", group: "Cooling & Ventilation",
    title: "Central Cooling & Air-Conditioning Systems",
    desc: "VRV/VRF systems and ductable ACs for villas, duplexes, and large living spaces.",
    overview: "Concealed ceiling cooling with zone-wise thermostat control and low-noise indoor units.",
    specs: ["VRV / VRF Multi-zone Systems", "Concealed Ductable Units", "Linear Slot & Grille Diffusers", "Individual Room Thermostats"],
    examples: ["3,500 sq.ft villa VRF central air-conditioning"]
  },
  {
    id: "int-cool-3", pillar: "interior", group: "Cooling & Ventilation",
    title: "Ducting & Ventilation",
    desc: "GI/pre-insulated ducting, kitchen exhaust, fresh-air ERVs, and bathroom fans.",
    overview: "Balanced airflow design to keep kitchens, basements, and washrooms fresh and odour-free.",
    specs: ["GI & PIR Pre-insulated Ducts", "Fresh Air & ERV Ventilation", "Inline Silent Exhaust Fans", "Acoustic Duct Insulation"],
    examples: ["Basement + kitchen exhaust & fresh-air ducting"]
  },
  {
    id: "int-cool-4", pillar: "interior", group: "Cooling & Ventilation",
    title: "Cooling: Supply, Design, Installation, Repair & Maintenance",
    desc: "End-to-end HVAC lifecycle—design, piping before POP, servicing, and AMC.",
    overview: "Coordinated with your false-ceiling team so copper lines and ducts are hidden cleanly.",
    specs: ["Pre-POP Piping & Pressure Test", "Gas Charging & Deep Cleaning", "PCB & Compressor Repair", "Annual Maintenance Contracts"],
    examples: ["Pre-POP AC piping + final commissioning for 6 rooms"]
  },
  {
    id: "int-pro-1", pillar: "interior", group: "Professionals (Interior)",
    title: "Interior Designers & Engineers",
    desc: "Concept-to-execution designers and MEP/site engineers.",
    overview: "Matched to your home style and budget, managed through GharBanao.",
    specs: ["Space & 3D Designers", "Lighting & Acoustic Planners", "Site Execution Engineers", "Turnkey Project Leads"],
    examples: ["Dedicated interior lead for 3BHK finishing"],
    isPro: true
  },
  {
    id: "int-pro-2", pillar: "interior", group: "Professionals (Interior)",
    title: "Carpenters & Woodworkers",
    desc: "Master carpenters for custom furniture, paneling, doors, and polish.",
    overview: "Skilled teams equipped with precision cutters and edge-banders.",
    specs: ["Custom Site Carpenters", "Veneer & Polish Artisans", "Door & Lock Fitters", "Repair & Alteration Crew"],
    examples: ["4-carpenter team for 30-day woodwork"],
    isPro: true
  },
  {
    id: "int-pro-3", pillar: "interior", group: "Professionals (Interior)",
    title: "Kitchen & Wardrobe Installers",
    desc: "Specialist modular fitment crews for accurate alignment.",
    overview: "Dedicated modular installers for carcasses, shutters, and hardware.",
    specs: ["Modular Carcass & Shutter Fitment", "Tandem & Corner Alignment", "Appliance Cutout & Sealing", "Post-install Adjustment"],
    examples: ["2-day modular kitchen & 3-wardrobe installation"],
    isPro: true
  },
  {
    id: "int-pro-4", pillar: "interior", group: "Professionals (Interior)",
    title: "Curtain, Upholstery & Furniture Specialists",
    desc: "Tailors, track fitters, and custom upholstery craftsmen.",
    overview: "On-site measurement, stitching, steaming, and final curtain hanging.",
    specs: ["Laser Window Measurement", "Motorized Track Electricians", "Custom Sofa Upholsterers", "Drapery & Blind Fitters"],
    examples: ["Complete soft-furnishing measurement & fitment"],
    isPro: true
  },
  {
    id: "int-pro-5", pillar: "interior", group: "Professionals (Interior)",
    title: "POP Workers, Painters, Decorators & Mural Artists",
    desc: "Finishing artisans for ceilings, textures, wallpapers, and custom art.",
    overview: "Coordinated finishing teams ensuring spotless surfaces and clean site handover.",
    specs: ["Gypsum & POP Ceiling Teams", "Texture & PU Painters", "Wallpaper & Panel Installers", "Fine Art Muralists"],
    examples: ["Ceiling + texture + wallpaper finishing crew"],
    isPro: true
  },
  {
    id: "int-pro-6", pillar: "interior", group: "Professionals (Interior)",
    title: "Aluminium, Iron, Railing & Glass Fabricators",
    desc: "Precision metal and glass workshops for custom architectural fabrication.",
    overview: "Site templating, factory fabrication, and clean on-site anchoring.",
    specs: ["Slim Aluminium Fabricators", "CNC & MS Gate Welders", "Toughened Glass Fitters", "SS & Brass Railing Teams"],
    examples: ["Gate, balcony railings & shower glass crew"],
    isPro: true
  },
  {
    id: "int-pro-7", pillar: "interior", group: "Professionals (Interior)",
    title: "AC & Central-Cooling Technicians",
    desc: "Certified HVAC technicians for VRF, ducting, splits, and maintenance.",
    overview: "Pre-ceiling piping, vacuuming, nitrogen testing, and final commissioning.",
    specs: ["VRF & Ductable Engineers", "Split & Cassette Installers", "Copper Brazing & Pressure Test", "Servicing & Repair Techs"],
    examples: ["2-tech HVAC team for pre-POP + final fitment"],
    isPro: true
  },
  {
    id: "int-pro-8", pillar: "interior", group: "Professionals (Interior)",
    title: "Plumbers, Electricians & Installation Teams",
    desc: "Final-fix specialists for sanitaryware, lights, smart switches, and fixtures.",
    overview: "Careful installation over finished tiles and painted walls without damage.",
    specs: ["Sanitary & Vanity Fitters", "Chandelier & Profile LED Techs", "Smart Switch Installers", "Hardware & Mirror Mounting"],
    examples: ["Final-fix MEP & fixture commissioning team"],
    isPro: true
  }
];

// Internal-only supplier pool (Never exposed to customers)
const INTERNAL_SUPPLIERS = [
  { id: "sup-1", name: "Narmada BuildMart Distributors", type: "Materials Supplier", city: "Indore", rating: "4.9", baseRate: "Wholesale + 4% logistics" },
  { id: "sup-2", name: "VastuCraft Civil & MEP Contractors", type: "Contractor Team", city: "Indore", rating: "4.8", baseRate: "₹1,450 / sq.ft turnkey" },
  { id: "sup-3", name: "Aakar Modular & Woodworks", type: "Factory Workshop", city: "Indore", rating: "4.9", baseRate: "₹1,680 / sq.ft BWP" },
  { id: "sup-4", name: "Loom & Drape Studio", type: "Soft Furnishings", city: "Indore", rating: "4.7", baseRate: "Custom quote per window" },
  { id: "sup-5", name: "BreezeTech HVAC Solutions", type: "Cooling & VRF Partner", city: "Indore", rating: "4.9", baseRate: "Dealer rate + ₹2,200/unit install" },
  { id: "sup-6", name: "KalaMetal & Glass Fabricators", type: "Metal & Glass", city: "Bhopal", rating: "4.8", baseRate: "₹480 / sq.ft toughened" }
];

let enquiries = [
  {
    ref: "GB-2026-1042",
    customerName: "Rohan & Meera Kulkarni",
    contact: "+91 98260 44120",
    location: "Indore — Vijay Nagar",
    scope: "Both (Civil + Interior)",
    categories: [
      "Plumbing & Electrical Work",
      "POP & False Ceilings",
      "Modular Kitchens & Wardrobes",
      "Curtains, Blinds & Window Coverings",
      "Sofas & Upholstery",
      "Air Conditioners (Split, Window, Cassette & More)"
    ],
    workDetails: "3BHK full finishing: concealed bathroom plumbing, gypsum false ceiling with cove lighting, L-shape acrylic kitchen + 3 wardrobes, blackout curtains, 7-seater sofa, and 4 inverter split ACs.",
    area: "1,780 sq.ft (3BHK)",
    finishPref: "Warm teak, matte beige acrylic, 3000K warm lighting",
    serviceType: "Complete Solution",
    timeline: "60 days total",
    budget: "₹15 Lakhs – ₹40 Lakhs",
    stageIndex: 5,
    clarificationNotes: "Called customer on 24 Nov. Confirmed kitchen chimney ducting needs core-cut before POP. Customer prefers weekend site visits.",
    matchedInternals: ["VastuCraft Civil & MEP Contractors", "Aakar Modular & Woodworks", "Loom & Drape Studio", "BreezeTech HVAC Solutions"],
    proposal: {
      items: [
        { category: "Plumbing & Bathroom Fittings", desc: "Concealed diverters, vanity & sanitary fitment (3 baths)", amount: 145000 },
        { category: "POP & False Ceilings", desc: "1,400 sq.ft gypsum ceiling + cove pelmets + profile lights", amount: 168000 },
        { category: "Modular Kitchen & Wardrobes", desc: "BWP ply + acrylic kitchen + 3 sliding wardrobes", amount: 640000 },
        { category: "Curtains & Sofa Upholstery", desc: "Sheer + blackout drapes (7 windows) & custom L-sofa", amount: 185000 },
        { category: "AC Supply & Concealed Piping", desc: "4x 1.5T 5-star inverter splits + pre-POP copper piping", amount: 218000 }
      ],
      serviceFee: 94920,
      status: "Approved",
      customerComment: "Approved. Please ensure AC copper piping is pressure-tested before false ceiling closes."
    },
    schedules: [
      { trade: "Plumbing & Pre-POP AC Piping", dates: "Nov 28 – Dec 05", progress: 100, status: "Completed", badge: "green" },
      { trade: "POP & False Ceilings", dates: "Dec 06 – Dec 16", progress: 75, status: "In Progress", badge: "brick" },
      { trade: "Modular Kitchen & Wardrobes", dates: "Dec 18 – Jan 04", progress: 30, status: "Factory Production", badge: "brass" },
      { trade: "Curtains, Sofa & Furniture", dates: "Jan 05 – Jan 12", progress: 0, status: "Scheduled", badge: "slate" },
      { trade: "AC Indoor Fitment & Commissioning", dates: "Jan 13 – Jan 15", progress: 0, status: "Scheduled", badge: "slate" }
    ]
  },
  {
    ref: "GB-2026-1038",
    customerName: "Ananya Deshmukh",
    contact: "ananya.d@example.com",
    location: "Bhopal — Arera Colony",
    scope: "Interior & Finishing",
    categories: [
      "Glass Work: Doors, Windows, Partitions, Mirrors & Railings",
      "Railings",
      "Painting, Wallpaper & Wall Panels"
    ],
    workDetails: "Duplex staircase toughened glass railing with teak handrail, 2 frameless shower cubicles, and living room WPC fluted wall paneling.",
    area: "Duplex Staircase + 2 Baths + 180 sq.ft wall",
    finishPref: "Smoked grey glass, brushed brass spigots, walnut WPC",
    serviceType: "Complete Solution",
    timeline: "3 weeks",
    budget: "₹1 Lakh – ₹5 Lakhs",
    stageIndex: 3,
    clarificationNotes: "Site measurements taken. Staircase treads are granite; side-mounted SS spigots recommended.",
    matchedInternals: ["KalaMetal & Glass Fabricators", "Aakar Modular & Woodworks"],
    proposal: {
      items: [
        { category: "Glass & Teak Staircase Railing", desc: "38 r.ft 12mm toughened glass + brushed brass spigots + teak top", amount: 114000 },
        { category: "2x Frameless Shower Cubicles", desc: "10mm Saint-Gobain toughened glass + soft-close hinges", amount: 58000 },
        { category: "WPC Fluted Wall Paneling", desc: "180 sq.ft walnut WPC louvers + concealed warm LED strip", amount: 46800 }
      ],
      serviceFee: 15300,
      status: "Sent to Customer",
      customerComment: ""
    },
    schedules: [
      { trade: "Site Templating & Glass Ordering", dates: "Pending Approval", progress: 0, status: "Awaiting Approval", badge: "brass" },
      { trade: "WPC Paneling & Railing Installation", dates: "Pending Approval", progress: 0, status: "Awaiting Approval", badge: "slate" }
    ]
  }
];

const PIPELINE_LABELS = [
  "1. Request Received",
  "2. Team Reviewing",
  "3. Matched & Priced",
  "4. Proposal Sent",
  "5. Approved",
  "6. In Progress"
];

let state = {
  view: "customer",
  location: "Indore",
  locality: "",
  activeCatTab: "all",
  searchQuery: "",
  basket: [],
  selectedTeamRef: "GB-2026-1042",
  selectedTrackRef: "GB-2026-1042",
  uploadedFiles: []
};

document.addEventListener("DOMContentLoaded", () => {
  initHeroCarousel();
  initLocationSync();
  initViewSwitcher();
  initCategoryFilters();
  initModalsAndDrawers();
  initRequestForm();
  initTracker();
  renderAll();
});

function renderAll() {
  renderLocationCoverage();
  renderCategories();
  renderBasketUI();
  renderDemoRefChips();
  renderTrackedEnquiry(state.selectedTrackRef);
  renderTeamDashboard();
}

function initLocationSync() {
  const headerSel = document.getElementById("headerLocationSelect");
  const heroSel = document.getElementById("heroLocationSelect");
  const localityInp = document.getElementById("heroLocalityInput");
  const reqLocInp = document.getElementById("reqLocation");

  const updateLoc = (city) => {
    state.location = city;
    if (headerSel) headerSel.value = city;
    if (heroSel) heroSel.value = city;
    if (reqLocInp) reqLocInp.value = state.locality ? `${city} — ${state.locality}` : city;
    renderLocationCoverage();
    renderCategories();
  };

  if (headerSel) headerSel.addEventListener("change", (e) => updateLoc(e.target.value));
  if (heroSel) heroSel.addEventListener("change", (e) => updateLoc(e.target.value));
  if (localityInp) {
    localityInp.addEventListener("input", (e) => {
      state.locality = e.target.value.trim();
      if (reqLocInp) reqLocInp.value = state.locality ? `${state.location} — ${state.locality}` : state.location;
    });
  }

  if (reqLocInp) reqLocInp.value = state.location;
}

function renderLocationCoverage() {
  const data = LOCATION_DATA[state.location] || LOCATION_DATA["Indore"];
  const strip = document.getElementById("locationCoverageStrip");
  if (!strip) return;
  strip.innerHTML = `
    <span><strong>Active in ${state.location}:</strong> ${data.suppliers} verified suppliers</span>
    <span class="sep">•</span>
    <span>${data.pros} specialist professionals</span>
    <span class="sep">•</span>
    <span>${data.sla}</span>
    <span class="sep">•</span>
    <span class="zones-text">${data.zones}</span>
  `;
}

function initViewSwitcher() {
  document.querySelectorAll(".switch-btn").forEach((btn) => {
    btn.addEventListener("click", () => switchView(btn.dataset.view));
  });
}

function switchView(viewName) {
  state.view = viewName;
  const custView = document.getElementById("customerView");
  const teamView = document.getElementById("teamView");
  const custNav = document.getElementById("customerNav");

  if (custView) custView.hidden = viewName !== "customer";
  if (teamView) teamView.hidden = viewName !== "team";
  if (custNav) custNav.style.display = viewName === "customer" ? "flex" : "none";

  document.querySelectorAll(".switch-btn").forEach((b) => {
    const active = b.dataset.view === viewName;
    b.classList.toggle("active", active);
    b.setAttribute("aria-selected", active);
  });

  if (viewName === "team") renderTeamDashboard();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

window.scrollToCategory = function (pillar) {
  if (state.view !== "customer") switchView("customer");
  state.activeCatTab = pillar;
  document.querySelectorAll(".cat-tab").forEach((t) => {
    t.classList.toggle("active", t.dataset.catTab === pillar);
  });
  renderCategories();
  const catEl = document.getElementById("categories");
  if (catEl) catEl.scrollIntoView({ behavior: "smooth" });
};

function initCategoryFilters() {
  document.querySelectorAll(".cat-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      state.activeCatTab = tab.dataset.catTab;
      document.querySelectorAll(".cat-tab").forEach((t) => t.classList.toggle("active", t === tab));
      renderCategories();
    });
  });

  const searchInput = document.getElementById("categorySearchInput");
  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      state.searchQuery = e.target.value.toLowerCase().trim();
      renderCategories();
    });
  }
}

function renderCategories() {
  const container = document.getElementById("categoriesContainer");
  if (!container) return;
  const pillarsToShow = state.activeCatTab === "all" ? ["civil", "interior"] : [state.activeCatTab];

  let html = "";
  pillarsToShow.forEach((pillar) => {
    const filtered = CATEGORIES.filter((c) => {
      if (c.pillar !== pillar) return false;
      if (!state.searchQuery) return true;
      return (
        c.title.toLowerCase().includes(state.searchQuery) ||
        c.desc.toLowerCase().includes(state.searchQuery) ||
        c.group.toLowerCase().includes(state.searchQuery)
      );
    });

    if (filtered.length === 0) return;

    const isCivil = pillar === "civil";
    html += `
      <div class="pillar-block">
        <div class="pillar-banner ${pillar}">
          <div class="pillar-banner-content">
            <span class="pillar-eyebrow">${isCivil ? "Foundation, Core Structure & Materials" : "Interior Architecture, Finishes & Cooling"}</span>
            <h3>${isCivil ? "Civil Structure" : "Interior & Finishing"}</h3>
            <p>${isCivil ? "Certified structural materials, excavation, masonry, MEP rough-in, and engineering supervisors." : "Modular kitchens, false ceilings, furniture, bespoke glass/iron fabrication, and central cooling."}</p>
          </div>
          <div class="pillar-badge">
            Coverage: ${state.location}
          </div>
        </div>
    `;

    const groups = [...new Set(filtered.map((c) => c.group))];
    groups.forEach((groupName, gIdx) => {
      const items = filtered.filter((c) => c.group === groupName);
      const carouselId = `cat-carousel-${pillar}-${gIdx}`;
      html += `
        <div class="subcat-group">
          <div class="subcat-group-header">
            <div class="subcat-title-wrap">
              <h4>${groupName}</h4>
              <span class="subcat-count">${items.length} Options</span>
            </div>
            <div class="group-carousel-nav">
              <span class="carousel-hint">Swipe or slide →</span>
              <button type="button" class="group-nav-btn prev" onclick="scrollSectionCarousel('${carouselId}', -1)" aria-label="Previous options">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="15 18 9 12 15 6"/></svg>
              </button>
              <button type="button" class="group-nav-btn next" onclick="scrollSectionCarousel('${carouselId}', 1)" aria-label="Next options">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="9 18 15 12 9 6"/></svg>
              </button>
            </div>
          </div>
          <div class="group-carousel-container" id="${carouselId}">
            <div class="group-carousel-track">
              ${items.map((item) => renderCategoryCard(item)).join("")}
            </div>
          </div>
        </div>
      `;
    });

    html += `</div>`;
  });

  container.innerHTML = html || `<p class="no-results-msg">No categories match "${state.searchQuery}". Try searching "kitchen", "steel", "POP", or "AC".</p>`;
  initAllCategoryCarousels();
}

function renderCategoryCard(item) {
  const inBasket = state.basket.includes(item.id);
  const imgUrl = CATEGORY_IMAGES[item.id] || "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=700&q=80";

  return `
    <article class="item-card" onclick="openCategoryModal('${item.id}')">
      <div class="item-card-media">
        <img src="${imgUrl}" alt="${item.title}" loading="lazy" />
        <span class="card-pillar-tag ${item.pillar}">${item.pillar === "civil" ? "Civil" : "Interior"}</span>
      </div>
      <div class="item-card-body">
        <h4>${item.title}</h4>
        <div class="card-chip-list">
          ${(item.specs || []).slice(0, 2).map(s => `<span class="card-spec-chip">${s}</span>`).join("")}
        </div>
      </div>
      <div class="item-card-foot">
        <span class="item-link">Specs &amp; Quote →</span>
        <button type="button" class="mini-add-btn ${inBasket ? "added" : ""}" onclick="event.stopPropagation(); toggleBasket('${item.id}')">
          ${inBasket ? "Selected" : "+ Add to Project"}
        </button>
      </div>
    </article>
  `;
}

// =========================================================================
// Hero Horizontal Carousel Engine
// =========================================================================
function initHeroCarousel() {
  const track = document.getElementById("carouselTrack");
  const slides = document.querySelectorAll(".carousel-slide");
  const dots = document.querySelectorAll(".indicator-dot");
  const prevBtn = document.getElementById("carouselPrev");
  const nextBtn = document.getElementById("carouselNext");
  const counter = document.getElementById("carouselCounter");
  const container = document.getElementById("heroCarousel");

  if (!track || slides.length === 0) return;

  let currentIndex = 0;
  const totalSlides = slides.length;
  let autoPlayTimer = null;

  function updateCarousel(newIndex) {
    if (newIndex < 0) {
      currentIndex = totalSlides - 1;
    } else if (newIndex >= totalSlides) {
      currentIndex = 0;
    } else {
      currentIndex = newIndex;
    }

    track.style.transform = `translateX(-${currentIndex * 100}%)`;

    slides.forEach((s, idx) => {
      s.classList.toggle("active", idx === currentIndex);
    });

    dots.forEach((d, idx) => {
      d.classList.toggle("active", idx === currentIndex);
    });

    if (counter) {
      counter.textContent = `0${currentIndex + 1} / 0${totalSlides}`;
    }
  }

  function startAutoPlay() {
    stopAutoPlay();
    autoPlayTimer = setInterval(() => {
      updateCarousel(currentIndex + 1);
    }, 4500);
  }

  function stopAutoPlay() {
    if (autoPlayTimer) {
      clearInterval(autoPlayTimer);
      autoPlayTimer = null;
    }
  }

  if (prevBtn) {
    prevBtn.addEventListener("click", () => {
      updateCarousel(currentIndex - 1);
      startAutoPlay();
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener("click", () => {
      updateCarousel(currentIndex + 1);
      startAutoPlay();
    });
  }

  dots.forEach(dot => {
    dot.addEventListener("click", (e) => {
      const targetIndex = parseInt(e.currentTarget.getAttribute("data-slide"), 10);
      if (!isNaN(targetIndex)) {
        updateCarousel(targetIndex);
        startAutoPlay();
      }
    });
  });

  if (container) {
    container.addEventListener("mouseenter", stopAutoPlay);
    container.addEventListener("mouseleave", startAutoPlay);

    // Touch Swipe Support for Mobile
    let startX = 0;
    let endX = 0;

    container.addEventListener("touchstart", (e) => {
      startX = e.touches[0].clientX;
      stopAutoPlay();
    }, { passive: true });

    container.addEventListener("touchend", (e) => {
      endX = e.changedTouches[0].clientX;
      const diffX = startX - endX;
      if (Math.abs(diffX) > 40) {
        if (diffX > 0) {
          updateCarousel(currentIndex + 1);
        } else {
          updateCarousel(currentIndex - 1);
        }
      }
      startAutoPlay();
    }, { passive: true });
  }

  updateCarousel(0);
  startAutoPlay();
}

// =========================================================================
// Category Sections Horizontal Moving Carousels
// =========================================================================
window.scrollSectionCarousel = function(carouselId, direction) {
  const container = document.getElementById(carouselId);
  if (!container) return;
  const firstCard = container.querySelector(".item-card");
  const cardWidth = firstCard ? firstCard.offsetWidth + 18 : 310;
  const scrollDistance = cardWidth * (direction > 0 ? 1 : -1) * 1.5;
  container.scrollBy({ left: scrollDistance, behavior: "smooth" });
};

let activeCategoryTimers = [];

function initAllCategoryCarousels() {
  // Clear any existing carousel timers
  activeCategoryTimers.forEach(t => clearInterval(t));
  activeCategoryTimers = [];

  const carousels = document.querySelectorAll(".group-carousel-container");
  carousels.forEach((container) => {
    // 1. Desktop drag-to-scroll
    let isDown = false;
    let startX = 0;
    let scrollLeft = 0;
    let hasDragged = false;

    container.addEventListener("mousedown", (e) => {
      if (e.target.closest("button") || e.target.closest("a")) return;
      isDown = true;
      hasDragged = false;
      container.classList.add("is-dragging");
      startX = e.pageX - container.offsetLeft;
      scrollLeft = container.scrollLeft;
    });

    window.addEventListener("mouseup", () => {
      if (isDown) {
        isDown = false;
        container.classList.remove("is-dragging");
      }
    });

    container.addEventListener("mousemove", (e) => {
      if (!isDown) return;
      e.preventDefault();
      const x = e.pageX - container.offsetLeft;
      const walk = (x - startX) * 1.4;
      if (Math.abs(walk) > 4) hasDragged = true;
      container.scrollLeft = scrollLeft - walk;
    });

    container.addEventListener("click", (e) => {
      if (hasDragged) {
        e.stopPropagation();
        hasDragged = false;
      }
    }, true);

    // 2. Subtle auto-moving glide (Horizontal moving carousel)
    let autoMoveTimer = null;
    function startAutoGlide() {
      if (autoMoveTimer) clearInterval(autoMoveTimer);
      if (container.scrollWidth <= container.clientWidth + 10) return;

      autoMoveTimer = setInterval(() => {
        const maxScroll = container.scrollWidth - container.clientWidth;
        if (container.scrollLeft >= maxScroll - 12) {
          container.scrollTo({ left: 0, behavior: "smooth" });
        } else {
          const firstCard = container.querySelector(".item-card");
          const step = firstCard ? firstCard.offsetWidth + 18 : 310;
          container.scrollBy({ left: step, behavior: "smooth" });
        }
      }, 5500);
      activeCategoryTimers.push(autoMoveTimer);
    }

    function stopAutoGlide() {
      if (autoMoveTimer) {
        clearInterval(autoMoveTimer);
        autoMoveTimer = null;
      }
    }

    container.addEventListener("mouseenter", stopAutoGlide);
    container.addEventListener("mouseleave", startAutoGlide);
    container.addEventListener("touchstart", stopAutoGlide, { passive: true });
    container.addEventListener("touchend", startAutoGlide, { passive: true });

    startAutoGlide();
  });
}

function initModalsAndDrawers() {
  const catModal = document.getElementById("categoryModal");
  const basketModal = document.getElementById("basketModal");

  const closeCat = document.getElementById("closeCategoryModal");
  if (closeCat) closeCat.addEventListener("click", () => (catModal.hidden = true));
  if (catModal) catModal.addEventListener("click", (e) => { if (e.target === catModal) catModal.hidden = true; });

  const openBasket = document.getElementById("openBasketBtn");
  if (openBasket) openBasket.addEventListener("click", () => (basketModal.hidden = false));

  const closeBasket = document.getElementById("closeBasketModal");
  if (closeBasket) closeBasket.addEventListener("click", () => (basketModal.hidden = true));
  if (basketModal) basketModal.addEventListener("click", (e) => { if (e.target === basketModal) basketModal.hidden = true; });

  const proceedBtn = document.getElementById("proceedToFormBtn");
  if (proceedBtn) {
    proceedBtn.addEventListener("click", () => {
      basketModal.hidden = true;
      document.getElementById("request-section").scrollIntoView({ behavior: "smooth" });
    });
  }
}

window.openCategoryModal = function (id) {
  const item = CATEGORIES.find((c) => c.id === id);
  if (!item) return;
  const loc = LOCATION_DATA[state.location] || LOCATION_DATA["Indore"];
  const inBasket = state.basket.includes(id);
  const imgUrl = CATEGORY_IMAGES[item.id] || "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=80";

  const modalBody = document.getElementById("categoryModalBody");
  if (!modalBody) return;

  modalBody.innerHTML = `
    <div class="modal-banner-img">
      <img src="${imgUrl}" alt="${item.title}" />
      <div class="modal-banner-overlay">
        <span class="banner-chip">${item.pillar === "civil" ? "Civil Structure" : "Interior & Finishing"} • ${item.group}</span>
        <h2>${item.title}</h2>
      </div>
    </div>

    <div class="modal-content-inner">
      <p class="modal-overview-text">${item.overview}</p>

      <div class="modal-specs-box">
        <strong class="specs-title">Available Specifications, Materials &amp; Finishes:</strong>
        <div class="spec-pills">
          ${item.specs.map((s, idx) => `<button type="button" class="spec-pill ${idx === 0 ? "selected" : ""}" onclick="this.classList.toggle('selected')">${s}</button>`).join("")}
        </div>
        <strong class="specs-title">Project Scope Examples:</strong>
        <ul class="modal-examples-list">
          ${item.examples.map((ex) => `<li>${ex}</li>`).join("")}
        </ul>
      </div>

      <div class="modal-dual-cards">
        <div class="coverage-box">
          <div class="cov-title">Location Coverage: ${state.location}</div>
          <p>Available in ${loc.zones}. Site visit within ${loc.sla.toLowerCase()}.</p>
        </div>
        <div class="privacy-box">
          <div class="priv-title">Single Point of Contact</div>
          <p>Supplier and contractor identities remain internal. All pricing, contracts, and quality audits are handled by GharBanao.</p>
        </div>
      </div>

      <div class="modal-actions">
        <button type="button" class="btn btn-primary" onclick="requestSingleCategory('${item.id}', 'quote')">
          Request a Quote
        </button>
        <button type="button" class="btn btn-secondary" onclick="requestSingleCategory('${item.id}', 'pro')">
          Hire a Professional
        </button>
        <button type="button" class="btn btn-outline" onclick="toggleBasket('${item.id}'); openCategoryModal('${item.id}')">
          ${inBasket ? "Selected for Project" : "+ Add to Project List"}
        </button>
      </div>
    </div>
  `;

  document.getElementById("categoryModal").hidden = false;
};

window.requestSingleCategory = function (id, mode) {
  if (!state.basket.includes(id)) state.basket.push(id);
  renderBasketUI();
  renderCategories();
  document.getElementById("categoryModal").hidden = true;

  const item = CATEGORIES.find((c) => c.id === id);
  const workField = document.getElementById("reqWork");
  if (workField) {
    if (!workField.value.includes(item.title)) {
      workField.value = workField.value
        ? `${workField.value}, ${item.title}`
        : `${mode === "pro" ? "Professional required for: " : "Quote required for: "}${item.title}`;
    }
  }
  document.getElementById("request-section").scrollIntoView({ behavior: "smooth" });
};

window.toggleBasket = function (id) {
  const idx = state.basket.indexOf(id);
  if (idx === -1) state.basket.push(id);
  else state.basket.splice(idx, 1);
  renderBasketUI();
  renderCategories();
};

function renderBasketUI() {
  const count = state.basket.length;
  const b1 = document.getElementById("basketCount");
  const b2 = document.getElementById("formBasketCount");
  if (b1) b1.textContent = count;
  if (b2) b2.textContent = count;

  const items = state.basket.map((id) => CATEGORIES.find((c) => c.id === id)).filter(Boolean);

  const formList = document.getElementById("formBasketList");
  if (formList) {
    if (items.length === 0) {
      formList.innerHTML = `<p class="sbc-empty">No specific categories selected yet. Click <em>+ Add to Project</em> on any category or specify your requirements in the form.</p>`;
    } else {
      formList.innerHTML = items
        .map((i) => `<span class="basket-chip">${i.title} <button type="button" onclick="toggleBasket('${i.id}')" aria-label="Remove">&times;</button></span>`)
        .join("");
    }
  }

  const drawerList = document.getElementById("drawerBasketItems");
  if (drawerList) {
    if (items.length === 0) {
      drawerList.innerHTML = `<div class="empty-drawer"><p>Your project request list is empty.</p><span>Browse Civil Structure and Interior &amp; Finishing to combine multiple categories into one project.</span></div>`;
    } else {
      drawerList.innerHTML = items
        .map((i) => `
          <div class="drawer-item-row">
            <div class="dir-info">
              <strong>${i.title}</strong>
              <span>${i.group}</span>
            </div>
            <button type="button" class="text-btn danger" onclick="toggleBasket('${i.id}')">Remove</button>
          </div>
        `)
        .join("");
    }
  }
}

function initRequestForm() {
  const fileInput = document.getElementById("reqFiles");
  const previewList = document.getElementById("filePreviewList");

  if (fileInput && previewList) {
    fileInput.addEventListener("change", (e) => {
      state.uploadedFiles = Array.from(e.target.files);
      previewList.innerHTML = "";
      state.uploadedFiles.forEach((file) => {
        const div = document.createElement("div");
        div.className = "file-thumb";
        if (file.type.startsWith("image/")) {
          const img = document.createElement("img");
          img.src = URL.createObjectURL(file);
          div.appendChild(img);
        }
        const span = document.createElement("span");
        span.textContent = file.name;
        div.appendChild(span);
        previewList.appendChild(div);
      });
    });
  }

  const form = document.getElementById("projectRequestForm");
  const conf = document.getElementById("requestConfirmation");

  if (form && conf) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const ref = "GB-2026-" + Math.floor(1000 + Math.random() * 9000);
      const selectedTitles = state.basket.map((id) => CATEGORIES.find((c) => c.id === id)?.title).filter(Boolean);

      const newEnquiry = {
        ref,
        customerName: document.getElementById("reqName").value.trim(),
        contact: document.getElementById("reqContact").value.trim(),
        location: document.getElementById("reqLocation").value.trim(),
        scope: document.getElementById("reqScope").value,
        categories: selectedTitles.length ? selectedTitles : ["Multi-Category Project Request"],
        workDetails: document.getElementById("reqWork").value.trim(),
        area: document.getElementById("reqArea").value.trim() || "To be measured on site",
        finishPref: document.getElementById("reqFinish").value.trim() || "Standard specifications",
        serviceType: document.getElementById("reqServiceType").value,
        timeline: document.getElementById("reqTimeline").value.trim() || "Flexible",
        budget: document.getElementById("reqBudget").value,
        stageIndex: 0,
        clarificationNotes: "",
        matchedInternals: [],
        proposal: null,
        schedules: []
      };

      enquiries.unshift(newEnquiry);
      state.selectedTrackRef = ref;
      state.selectedTeamRef = ref;

      document.getElementById("generatedRefNumber").textContent = ref;
      form.hidden = true;
      conf.hidden = false;

      renderDemoRefChips();
      renderTrackedEnquiry(ref);
      renderTeamDashboard();
    });
  }

  const trackNewBtn = document.getElementById("trackNewRefBtn");
  if (trackNewBtn) {
    trackNewBtn.addEventListener("click", () => {
      document.getElementById("track-section").scrollIntoView({ behavior: "smooth" });
    });
  }

  const openInTeamBtn = document.getElementById("openInTeamBtn");
  if (openInTeamBtn) {
    openInTeamBtn.addEventListener("click", () => {
      switchView("team");
    });
  }

  const submitAnotherBtn = document.getElementById("submitAnotherBtn");
  if (submitAnotherBtn) {
    submitAnotherBtn.addEventListener("click", () => {
      form.reset();
      document.getElementById("reqLocation").value = state.location;
      document.getElementById("filePreviewList").innerHTML = "";
      form.hidden = false;
      conf.hidden = true;
    });
  }
}

function initTracker() {
  const searchBtn = document.getElementById("trackSearchBtn");
  if (searchBtn) {
    searchBtn.addEventListener("click", () => {
      const val = document.getElementById("trackRefInput").value.trim().toUpperCase();
      if (val) {
        state.selectedTrackRef = val;
        renderDemoRefChips();
        renderTrackedEnquiry(val);
      }
    });
  }
}

function renderDemoRefChips() {
  const box = document.getElementById("demoRefChips");
  if (!box) return;
  box.innerHTML = `<span class="chips-label">Sample Enquiries:</span>` + enquiries.map((enq) => `
    <button type="button" class="ref-chip ${enq.ref === state.selectedTrackRef ? "active" : ""}" onclick="selectTrackedRef('${enq.ref}')">
      ${enq.ref} — ${enq.customerName.split(" ")[0]}
    </button>
  `).join("");
}

window.selectTrackedRef = function (ref) {
  state.selectedTrackRef = ref;
  const inp = document.getElementById("trackRefInput");
  if (inp) inp.value = ref;
  renderDemoRefChips();
  renderTrackedEnquiry(ref);
};

function renderTrackedEnquiry(ref) {
  const container = document.getElementById("trackedEnquiryView");
  if (!container) return;
  const enq = enquiries.find((e) => e.ref === ref);

  if (!enq) {
    container.innerHTML = `<div class="empty-track-msg">No enquiry found with reference <strong>${ref}</strong>. Select one of the sample references above.</div>`;
    return;
  }

  let proposalHtml = "";
  if (enq.proposal) {
    const subtotal = enq.proposal.items.reduce((s, i) => s + i.amount, 0);
    const total = subtotal + enq.proposal.serviceFee;

    proposalHtml = `
      <div class="proposal-box">
        <div class="proposal-head">
          <div>
            <h4>Combined GharBanao Proposal</h4>
            <p>Single contract covering materials, execution labour, and project supervision</p>
          </div>
          <span class="status-pill ${enq.proposal.status === "Approved" ? "green" : "brass"}">${enq.proposal.status}</span>
        </div>

        <table class="proposal-table">
          <thead>
            <tr><th>Work / Item Category</th><th>Scope Summary</th><th style="text-align:right;">Amount (₹)</th></tr>
          </thead>
          <tbody>
            ${enq.proposal.items.map((it) => `
              <tr>
                <td><strong>${it.category}</strong></td>
                <td>${it.desc}</td>
                <td style="text-align:right;">₹${it.amount.toLocaleString("en-IN")}</td>
              </tr>
            `).join("")}
            <tr class="service-fee-row">
              <td><strong>GharBanao Coordination &amp; QA Fee</strong></td>
              <td>Single point of contact, quality audits, site supervision &amp; schedule management</td>
              <td style="text-align:right;">₹${enq.proposal.serviceFee.toLocaleString("en-IN")}</td>
            </tr>
            <tr class="total-row">
              <td colspan="2"><strong>Total Combined Project Cost</strong></td>
              <td style="text-align:right;"><strong>₹${total.toLocaleString("en-IN")}</strong></td>
            </tr>
          </tbody>
        </table>

        ${enq.proposal.status !== "Approved" ? `
          <div class="proposal-actions">
            <button type="button" class="btn btn-primary" onclick="approveProposalCustomer('${enq.ref}')">Approve Proposal &amp; Confirm Schedule</button>
            <button type="button" class="btn btn-outline" onclick="requestProposalChange('${enq.ref}')">Request Changes / Revisions</button>
          </div>
        ` : `<div class="approved-banner">Proposal approved. GharBanao project supervisor assigned. Site visits and material coordination active.</div>`}
      </div>
    `;
  } else {
    proposalHtml = `
      <div class="proposal-box awaiting">
        <h4>Proposal in Preparation</h4>
        <p>Our team is verifying material availability and scheduling requirements in <strong>${enq.location}</strong>. To prepare or dispatch this quote, switch to the <strong>Team Enquiry Dashboard</strong> above.</p>
      </div>
    `;
  }

  let scheduleHtml = "";
  if (enq.schedules && enq.schedules.length > 0) {
    scheduleHtml = `
      <div class="schedules-card">
        <div class="schedules-head">
          <div>
            <h4>Multi-Trade Execution Schedule</h4>
            <p>All work categories coordinated under one master timeline.</p>
          </div>
          <span class="active-trades-badge">${enq.schedules.length} Work Items</span>
        </div>
        <div class="schedule-grid">
          ${enq.schedules.map((sc) => `
            <div class="schedule-row">
              <div class="sched-top">
                <div>
                  <strong>${sc.trade}</strong>
                  <span class="sched-dates">${sc.dates}</span>
                </div>
                <span class="status-pill ${sc.badge}">${sc.status} (${sc.progress}%)</span>
              </div>
              <div class="float-progress">
                <div class="float-progress-bar" style="width:${sc.progress}%"></div>
              </div>
            </div>
          `).join("")}
        </div>
      </div>
    `;
  }

  container.innerHTML = `
    <div class="tracked-header">
      <div>
        <span class="ref-badge">Enquiry ${enq.ref}</span>
        <h3>${enq.customerName} — ${enq.location}</h3>
        <p class="enq-meta">${enq.scope} • ${enq.area} • ${enq.serviceType} • Budget: ${enq.budget}</p>
      </div>
      <div class="tracked-cat-chips">
        ${enq.categories.map((c) => `<span class="tracked-chip">${c}</span>`).join("")}
      </div>
    </div>

    <div class="pipeline-steps">
      ${PIPELINE_LABELS.map((lbl, idx) => {
        const cls = idx < enq.stageIndex ? "done" : idx === enq.stageIndex ? "current" : "";
        return `<div class="pipe-step ${cls}"><span class="pipe-num">0${idx + 1}</span><span class="pipe-name">${lbl}</span></div>`;
      }).join("")}
    </div>

    ${proposalHtml}
    ${scheduleHtml}
  `;
}

window.approveProposalCustomer = function (ref) {
  const enq = enquiries.find((e) => e.ref === ref);
  if (!enq || !enq.proposal) return;
  enq.proposal.status = "Approved";
  enq.stageIndex = 5;
  enq.schedules = enq.proposal.items.map((it, idx) => ({
    trade: it.category,
    dates: idx === 0 ? "Starts in 2 days" : `Phase ${idx + 1}`,
    progress: idx === 0 ? 25 : 0,
    status: idx === 0 ? "Site Work Active" : "Scheduled",
    badge: idx === 0 ? "brick" : "slate"
  }));
  renderTrackedEnquiry(ref);
  renderTeamDashboard();
};

window.requestProposalChange = function (ref) {
  const note = prompt("What changes or revisions would you like in the proposal?");
  if (!note) return;
  const enq = enquiries.find((e) => e.ref === ref);
  if (enq && enq.proposal) {
    enq.proposal.status = "Revision Requested";
    enq.proposal.customerComment = note;
    renderTrackedEnquiry(ref);
    renderTeamDashboard();
  }
};

function renderTeamDashboard() {
  const pendingCount = enquiries.filter((e) => e.stageIndex < 4).length;
  const badge = document.getElementById("teamPendingBadge");
  if (badge) badge.textContent = pendingCount;

  const stats = document.getElementById("teamStats");
  if (stats) {
    stats.innerHTML = `
      <div class="stat-box"><strong>${enquiries.length}</strong><span>Total Enquiries</span></div>
      <div class="stat-box"><strong>${pendingCount}</strong><span>Action Required</span></div>
      <div class="stat-box"><strong>${INTERNAL_SUPPLIERS.length}</strong><span>Vetted Partners</span></div>
    `;
  }

  const queue = document.getElementById("teamQueueList");
  if (queue) {
    queue.innerHTML = enquiries.map((enq) => `
      <div class="queue-item ${enq.ref === state.selectedTeamRef ? "active" : ""}" onclick="selectTeamEnquiry('${enq.ref}')">
        <div class="queue-item-top">
          <span class="queue-ref">${enq.ref}</span>
          <span class="queue-stage">${PIPELINE_LABELS[enq.stageIndex]}</span>
        </div>
        <h4>${enq.customerName}</h4>
        <p>${enq.location} • ${enq.categories.length} categories</p>
      </div>
    `).join("");
  }

  renderTeamDetail();
}

window.selectTeamEnquiry = function (ref) {
  state.selectedTeamRef = ref;
  renderTeamDashboard();
};

function renderTeamDetail() {
  const panel = document.getElementById("teamDetailPanel");
  if (!panel) return;
  const enq = enquiries.find((e) => e.ref === state.selectedTeamRef) || enquiries[0];
  if (!enq) return;

  panel.innerHTML = `
    <div class="team-panel-header">
      <div>
        <span class="internal-banner-pill">Internal Workflow — Ref ${enq.ref}</span>
        <h3>${enq.customerName} (${enq.contact})</h3>
        <p class="team-meta">${enq.location} • ${enq.scope} • Timeline: ${enq.timeline} • Budget: ${enq.budget}</p>
      </div>
      <button type="button" class="btn btn-outline btn-sm" onclick="switchView('customer'); selectTrackedRef('${enq.ref}'); document.getElementById('track-section').scrollIntoView({behavior:'smooth'});">
        Preview Customer View →
      </button>
    </div>

    <div class="team-request-summary">
      <strong>Customer Scope:</strong> ${enq.workDetails} <br/>
      <span><strong>Area:</strong> ${enq.area} | <strong>Finishes:</strong> ${enq.finishPref}</span>
    </div>

    <!-- Step 1: Review & Clarify -->
    <div class="workflow-panel">
      <div class="wp-head">
        <h4>1. Review Request &amp; Contact Customer</h4>
        <span class="status-pill ${enq.clarificationNotes ? "green" : "brass"}">${enq.clarificationNotes ? "Clarified" : "Pending Call"}</span>
      </div>
      <p class="wp-sub">Call customer to clarify measurements, drawing readiness, and site access.</p>
      <textarea id="teamClarifyInput" rows="2" placeholder="Record clarification call notes, confirmed drawing details, site visit schedule...">${enq.clarificationNotes}</textarea>
      <button type="button" class="btn btn-outline btn-sm" onclick="saveClarification('${enq.ref}')">Save Notes</button>
    </div>

    <!-- Step 2 & 3: Match Internal Suppliers -->
    <div class="workflow-panel">
      <div class="wp-head">
        <h4>2 &amp; 3. Match Internal Suppliers, Contractors &amp; Engineers</h4>
        <span class="internal-banner-pill">Hidden from Customer</span>
      </div>
      <p class="wp-sub">Check pricing, coverage and allocate vetted manufacturers, workshops and trades.</p>
      <div class="suppliers-list">
        ${INTERNAL_SUPPLIERS.map((sup) => {
          const matched = enq.matchedInternals.includes(sup.name);
          return `
            <div class="supplier-match-card">
              <div>
                <strong>${sup.name}</strong>
                <span>${sup.type} • ${sup.city} • ★ ${sup.rating} • ${sup.baseRate}</span>
              </div>
              <button type="button" class="mini-add-btn ${matched ? "added" : ""}" onclick="toggleInternalMatch('${enq.ref}', '${sup.name}')">
                ${matched ? "Matched" : "+ Assign Partner"}
              </button>
            </div>
          `;
        }).join("")}
      </div>
    </div>

    <!-- Step 4 & 5: Combined Proposal -->
    <div class="workflow-panel">
      <div class="wp-head">
        <h4>4 &amp; 5. Prepare &amp; Send Combined Proposal</h4>
        <span class="status-pill ${enq.proposal ? "green" : "slate"}">${enq.proposal ? enq.proposal.status : "Draft"}</span>
      </div>
      ${enq.proposal && enq.proposal.customerComment ? `<div class="team-customer-comment"><strong>Customer Feedback:</strong> "${enq.proposal.customerComment}"</div>` : ""}
      <p class="wp-sub">Rolls material supply + labour + GharBanao margins into one proposal without exposing supplier contacts.</p>
      <div class="wp-actions">
        <button type="button" class="btn btn-primary btn-sm" onclick="generateAndSendProposal('${enq.ref}')">
          ${enq.proposal ? "Update &amp; Re-send Combined Proposal" : "Generate &amp; Send Combined Proposal"}
        </button>
        ${enq.proposal && enq.stageIndex < 5 ? `
          <button type="button" class="btn btn-secondary btn-sm" onclick="approveProposalCustomer('${enq.ref}')">
            Record Customer Approval &amp; Start Coordination
          </button>
        ` : ""}
      </div>
    </div>
  `;
}

window.saveClarification = function (ref) {
  const enq = enquiries.find((e) => e.ref === ref);
  if (!enq) return;
  const inp = document.getElementById("teamClarifyInput");
  if (inp) enq.clarificationNotes = inp.value.trim();
  if (enq.stageIndex < 1) enq.stageIndex = 1;
  renderTeamDashboard();
  renderTrackedEnquiry(ref);
};

window.toggleInternalMatch = function (ref, supName) {
  const enq = enquiries.find((e) => e.ref === ref);
  if (!enq) return;
  const idx = enq.matchedInternals.indexOf(supName);
  if (idx === -1) enq.matchedInternals.push(supName);
  else enq.matchedInternals.splice(idx, 1);
  if (enq.matchedInternals.length > 0 && enq.stageIndex < 2) enq.stageIndex = 2;
  renderTeamDashboard();
  renderTrackedEnquiry(ref);
};

window.generateAndSendProposal = function (ref) {
  const enq = enquiries.find((e) => e.ref === ref);
  if (!enq) return;
  const items = enq.categories.map((cat, i) => ({
    category: cat,
    desc: `Supply & execution for ${cat} (${enq.area})`,
    amount: 52000 + i * 29000
  }));
  const sub = items.reduce((s, it) => s + it.amount, 0);
  enq.proposal = {
    items,
    serviceFee: Math.round(sub * 0.07),
    status: "Sent to Customer",
    customerComment: ""
  };
  enq.stageIndex = 3;
  renderTeamDashboard();
  renderTrackedEnquiry(ref);
  alert(`Combined proposal sent to ${enq.customerName} (${enq.ref})! Check the Customer Website → Track Enquiry section.`);
};
