// =========================================================================
// GharBanao — Interactive Demo Data & State
// =========================================================================

const LOCATION_DATA = {
  "Indore": { suppliers: 48, pros: 85, sla: "Site visit within 24 hrs", zones: "Vijay Nagar, AB Road, Super Corridor, Rau, Palasia" },
  "Bhopal": { suppliers: 36, pros: 64, sla: "Site visit within 24–36 hrs", zones: "Arera Colony, Kolar Road, MP Nagar, Hoshangabad Rd" },
  "Ujjain": { suppliers: 22, pros: 41, sla: "Site visit within 48 hrs", zones: "Freeganj, Nanakheda, Dewas Road, Rishi Nagar" },
  "Jaipur": { suppliers: 54, pros: 96, sla: "Site visit within 24 hrs", zones: "Vaishali Nagar, Malviya Nagar, Mansarovar, C-Scheme" },
  "Pune": { suppliers: 72, pros: 120, sla: "Site visit within 24 hrs", zones: "Baner, Wakad, Kothrud, Kharadi, Viman Nagar" },
  "Delhi NCR": { suppliers: 110, pros: 190, sla: "Same-day / next-day visit", zones: "Gurugram, Noida, South Delhi, Dwarka, Ghaziabad" },
  "Bengaluru": { suppliers: 94, pros: 165, sla: "Site visit within 24 hrs", zones: "Whitefield, Indiranagar, HSR, Yelahanka, Sarjapur" }
};

const CATEGORIES = [
  // ================= CIVIL STRUCTURE =================
  {
    id: "civ-mat-1", pillar: "civil", group: "Materials", icon: "🧱",
    title: "Cement, Steel, Bricks, Blocks, Sand & Aggregates",
    desc: "Grade-certified structural building materials delivered directly to your site.",
    overview: "Bulk and phased supply of OPC/PPC cement, Fe500D/550D TMT bars, red clay bricks, AAC blocks, river/M-sand, and graded aggregates.",
    specs: ["OPC 43 / 53 & PPC Cement", "Fe500D / Fe550D TMT Steel", "AAC Blocks (4/6/8 inch) & Red Bricks", "Washed M-Sand & 10/20mm Aggregates"],
    examples: ["2,500 sq.ft duplex foundation & slab package", "AAC block partition wall bulk lot"]
  },
  {
    id: "civ-mat-2", pillar: "civil", group: "Materials", icon: "💧",
    title: "Roofing & Waterproofing Materials",
    desc: "Terrace, basement, and wet-area waterproofing membranes and roofing sheets.",
    overview: "Elastomeric coatings, crystalline waterproofing compounds, APP membranes, and insulated roofing sheets.",
    specs: ["2K Acrylic / PU Waterproofing", "SBS / APP Torch-on Membranes", "Stone-coated & Color-coated Roofing", "Heat-reflective Terrace Coatings"],
    examples: ["Terrace heat-proofing + leak seal", "Sunken bathroom & balcony treatment"]
  },
  {
    id: "civ-mat-3", pillar: "civil", group: "Materials", icon: "⚡",
    title: "Plumbing & Electrical Materials",
    desc: "CPVC/UPVC pipes, concealed conduits, FRLS wiring, switchgear, and DBs.",
    overview: "ISI-marked concealed piping, drainage fittings, flame-retardant copper wiring, and modular distribution boards.",
    specs: ["CPVC / UPVC / SWR Piping Systems", "FRLS Copper Wires (1.0–6.0 sq.mm)", "MCB / RCCB Distribution Panels", "Concealed Cisterns & Valves"],
    examples: ["3BHK concealed plumbing & electrical rough-in kit"]
  },
  {
    id: "civ-mat-4", pillar: "civil", group: "Materials", icon: "🪨",
    title: "Tiles, Flooring & Stone",
    desc: "Vitrified tiles, Italian/Indian marble, granite, Kota, and outdoor pavers.",
    overview: "Curated floor and wall tiles, natural stone slabs, staircases, and heavy-duty parking pavers.",
    specs: ["GVT / PGVT Vitrified (600x1200mm+)", "Granite & Quartz Counter Slabs", "Anti-skid Bathroom & Balcony Tiles", "Adhesives & Epoxy Grouts"],
    examples: ["Living room large-format marble-look flooring", "Parking interlocking pavers"]
  },
  {
    id: "civ-work-1", pillar: "civil", group: "Construction & Site Work", icon: "🏗️",
    title: "Foundation & Excavation",
    desc: "Site clearing, earthwork, footing excavation, PCC, and plinth beams.",
    overview: "End-to-end substructure execution as per structural drawings with level verification.",
    specs: ["JCB / Manual Excavation", "Anti-termite Soil Treatment", "PCC Bed & RCC Footings", "Plinth Beam & Backfilling"],
    examples: ["G+2 residential plot excavation & plinth"]
  },
  {
    id: "civ-work-2", pillar: "civil", group: "Construction & Site Work", icon: "🧱",
    title: "Brickwork & Blockwork",
    desc: "Load-bearing and partition walls with plumb, curing, and lintel bands.",
    overview: "Accurate masonry using clay bricks, fly-ash bricks, or AAC blocks with thin-bed mortar.",
    specs: ["9-inch & 4.5-inch Brick Walls", "AAC Block Masonry with Polymer Mortar", "RCC Lintel & Sill Bands", "10-day Curing Protocol"],
    examples: ["Full floor AAC partition & exterior walls"]
  },
  {
    id: "civ-work-3", pillar: "civil", group: "Construction & Site Work", icon: "📐",
    title: "Plastering & POP",
    desc: "Internal/external cement plastering, chicken-mesh joints, and gypsum punning.",
    overview: "Smooth, plumb wall finishing ready for primer and paint with crack-resistant joint treatment.",
    specs: ["12mm Internal & 18mm External Plaster", "Fiber / Chicken Mesh at RCC Joints", "POP Punning & Leveling", "Weatherproof External Finish"],
    examples: ["Complete interior POP wall punning for 3BHK"]
  },
  {
    id: "civ-work-4", pillar: "civil", group: "Construction & Site Work", icon: "🔧",
    title: "Plumbing & Electrical Work",
    desc: "Concealed chasing, pressure-tested piping, wiring, earthing, and DB setup.",
    overview: "Licensed execution of water supply, drainage lines, pressure testing, and safe 3-phase wiring.",
    specs: ["Wall Chasing & Conduit Laying", "Hydro-pressure Pipe Testing", "Earthing & Inverter/DG Wiring", "Final Fixture Termination"],
    examples: ["Full house concealed MEP rough-in & testing"]
  },
  {
    id: "civ-work-5", pillar: "civil", group: "Construction & Site Work", icon: "🏠",
    title: "Roofing & Waterproofing",
    desc: "Slope screed, brick-bat coba, chemical coats, and pergola/shed roofing.",
    overview: "Multi-layer waterproofing execution for roofs, water tanks, and wet areas with flood testing.",
    specs: ["Brick-bat Coba & Screeding", "72-Hour Ponding Test", "Polycarbonate / Metal Pergola Roof", "Expansion Joint Sealing"],
    examples: ["2,000 sq.ft terrace waterproofing with 5-yr warranty"]
  },
  {
    id: "civ-work-6", pillar: "civil", group: "Construction & Site Work", icon: "✨",
    title: "Flooring & Tiling",
    desc: "Laser-leveled tile laying, stone polishing, skirting, and epoxy grouting.",
    overview: "Precision installation using tile spacers, leveling clips, and diamond polishing for natural stone.",
    specs: ["Zero-joint Spacer Laying", "Staircase Granite Bullnosing", "Diamond Marble Polishing", "Stain-free Epoxy Grouting"],
    examples: ["Italian marble laying & mirror polish"]
  },
  {
    id: "civ-work-7", pillar: "civil", group: "Construction & Site Work", icon: "🎨",
    title: "Painting",
    desc: "Interior emulsion, exterior weather-coat, texture finishes, and wood/metal polish.",
    overview: "Surface preparation, 2-coat putty, primer, and roller/spray finish with dust-free sanding.",
    specs: ["2-Coat Wall Putty + Primer", "Washable Matte / Silk Emulsion", "Weather-shield Exterior Coat", "PU / Melamine Wood Polish"],
    examples: ["Full exterior & interior repainting"]
  },
  {
    id: "civ-work-8", pillar: "civil", group: "Construction & Site Work", icon: "🔨",
    title: "Repairs & Renovation",
    desc: "Structural retrofitting, dampness cure, bathroom remodeling, and wall alterations.",
    overview: "Targeted renovation without disrupting the rest of your home, managed with debris clearance.",
    specs: ["Seepage & Crack Injection", "Bathroom & Kitchen Remodel", "Layout Wall Modification", "Balcony & Facade Facelift"],
    examples: ["Complete 2-bathroom modern renovation in 18 days"]
  },
  {
    id: "civ-pro-1", pillar: "civil", group: "Professionals (Civil)", icon: "👷",
    title: "Civil & Structural Engineers",
    desc: "Structural drawings, BOQ estimation, rebar checks, and quality audits.",
    overview: "Qualified engineers for safe, code-compliant RCC design and periodic site inspections.",
    specs: ["RCC Structural Design", "Bar Bending Schedules (BBS)", "Stage-wise Quality Audits", "BOQ & Cost Estimation"],
    examples: ["G+3 residential structural design & site visits"],
    isPro: true
  },
  {
    id: "civ-pro-2", pillar: "civil", group: "Professionals (Civil)", icon: "📋",
    title: "Contractors & Project Supervisors",
    desc: "Dedicated turnkey execution, labour management, and daily site reporting.",
    overview: "Single-team site supervision coordinated by GharBanao to keep timelines and quality on track.",
    specs: ["Turnkey Grey Structure", "Daily Progress Photos", "Material Reconciliation", "Multi-trade Site Coordination"],
    examples: ["Full bungalow construction supervision"],
    isPro: true
  },
  {
    id: "civ-pro-3", pillar: "civil", group: "Professionals (Civil)", icon: "🧱",
    title: "Masons & Construction Workers",
    desc: "Skilled brickwork, plastering, concreting, and tile-laying teams.",
    overview: "Vetted masonry crews assigned based on project size and location.",
    specs: ["Brick & AAC Block Masons", "Plaster & Punning Specialists", "Bar Benders & Shuttering", "Helper & Site Prep Teams"],
    examples: ["6-mason crew for 2-floor plastering"],
    isPro: true
  },
  {
    id: "civ-pro-4", pillar: "civil", group: "Professionals (Civil)", icon: "🛠️",
    title: "Plumbers, Electricians, Painters & Installers",
    desc: "Certified trade technicians for site rough-in, finishing, and repairs.",
    overview: "Experienced technicians coordinated under your single GharBanao project schedule.",
    specs: ["Licensed Electricians", "Sanitary & Pressure Plumbers", "Putty & Texture Painters", "Sanitaryware Installers"],
    examples: ["Dedicated MEP + painting finishing squad"],
    isPro: true
  },

  // ================= INTERIOR & FINISHING =================
  {
    id: "int-work-1", pillar: "interior", group: "Interior Work & Installation", icon: "📐",
    title: "Interior Design & Consultation",
    desc: "Space planning, 3D renders, material boards, lighting layouts, and BOQs.",
    overview: "Tailored interior concepts balancing aesthetics, storage, ergonomics, and your target budget.",
    specs: ["2D Furniture & Electrical Layouts", "Photorealistic 3D Views", "Material & Color Palette Boards", "Working Drawings for Site"],
    examples: ["Complete 3BHK modern warm-minimalist design"]
  },
  {
    id: "int-work-2", pillar: "interior", group: "Interior Work & Installation", icon: "✨",
    title: "POP & False Ceilings",
    desc: "Gypsum board, POP coves, recessed profile lighting, and wooden/PVC ceilings.",
    overview: "Crack-free GI-framed false ceilings with integrated AC vents, curtain pelmets, and cove LEDs.",
    specs: ["12.5mm Moisture-resistant Gypsum", "GI Channel Framing (0.5mm+)", "Cove, Profile & Magnetic Tracks", "POP Cornices & Mouldings"],
    examples: ["Living + 3 bedrooms false ceiling with cove pelmets"]
  },
  {
    id: "int-work-3", pillar: "interior", group: "Interior Work & Installation", icon: "🪵",
    title: "Woodwork & Carpentry",
    desc: "Doors, TV units, wall paneling, pooja units, study desks, and custom storage.",
    overview: "Precision site carpentry and factory-finished woodwork using BWP/BWR plywood and HDHMR.",
    specs: ["BWP 710 Marine Ply / HDHMR", "Veneer, Laminate, Fluted & PU", "Soft-close Hettich / Blum Hardware", "Main Door & Veneer Paneling"],
    examples: ["Double-height TV console + fluted oak paneling"]
  },
  {
    id: "int-work-4", pillar: "interior", group: "Interior Work & Installation", icon: "🍳",
    title: "Modular Kitchens & Wardrobes",
    desc: "L-shape, parallel, island kitchens & sliding/hinged floor-to-ceiling wardrobes.",
    overview: "Factory-pressed edge-banded modules with ergonomic storage, tall units, and corner carousels.",
    specs: ["Acrylic, Membrane, PU & Laminate", "Carcass: BWP Ply / Stainless / HDHMR", "Quartz / Granite Countertops", "Loft & Walk-in Wardrobe Systems"],
    examples: ["12x10 ft Acrylic L-kitchen + 3 sliding wardrobes"]
  },
  {
    id: "int-work-5", pillar: "interior", group: "Interior Work & Installation", icon: "🧺",
    title: "Kitchen Accessories",
    desc: "Tandem drawers, magic corners, pantry pull-outs, built-in bins, and chimneys.",
    overview: "Curated internal organizers and appliances integrated seamlessly during kitchen installation.",
    specs: ["Soft-close Tandem & Cutlery Trays", "Magic Corner & Tall Pantry Units", "Under-sink Pull-outs & Bins", "Chimney, Hob & Built-in Oven Fitment"],
    examples: ["Complete 15-piece modular kitchen hardware kit"]
  },
  {
    id: "int-work-6", pillar: "interior", group: "Interior Work & Installation", icon: "🚿",
    title: "Plumbing, Bathroom Fittings & Accessories",
    desc: "Rain showers, concealed diverters, vanities, mirrors, and glass enclosures.",
    overview: "Supply and leak-free installation of modern sanitaryware, CP fittings, and vanity counters.",
    specs: ["Concealed Diverters & Thermostats", "Wall-hung WCs & Table-top Basins", "Floating Waterproof Vanities", "Towel Rails & Niche Lighting"],
    examples: ["3 luxury bathroom fit-outs with LED mirrors"]
  },
  {
    id: "int-work-7", pillar: "interior", group: "Interior Work & Installation", icon: "🖼️",
    title: "Painting, Wallpaper & Wall Panels",
    desc: "Designer wallpapers, WPC/charcoal louvers, 3D wall panels, and limewash.",
    overview: "Transform feature walls with textured paints, imported wallpapers, and acoustic/WPC paneling.",
    specs: ["Non-woven & Vinyl Wallpapers", "WPC Fluted & Charcoal Louvers", "PU Stone & 3D Wall Panels", "Royal Play & Limewash Textures"],
    examples: ["Master bedroom headboard wall with louvers + wallpaper"]
  },
  {
    id: "int-work-8", pillar: "interior", group: "Interior Work & Installation", icon: "🪵",
    title: "Flooring & Tiles",
    desc: "Wooden laminate, SPC/vinyl flooring, deck tiles, and designer bathroom tiles.",
    overview: "Warm interior flooring options installed over leveled subfloors with matching skirting.",
    specs: ["AC4/AC5 Engineered & Laminate Wood", "100% Waterproof SPC Flooring", "WPC Outdoor Balcony Decking", "Subway & Mosaic Feature Tiles"],
    examples: ["Master bedroom herringbone wooden flooring"]
  },
  {
    id: "int-work-9", pillar: "interior", group: "Interior Work & Installation", icon: "💡",
    title: "Lighting & Fixtures",
    desc: "COB spots, profile LEDs, chandeliers, wall sconces, and smart switches.",
    overview: "Layered ambient, task, and accent lighting supplied and installed with clean wiring.",
    specs: ["Warm/Tunable COB & Track Lights", "Recessed Aluminium Profile LEDs", "Dining Chandeliers & Pendants", "Touch / Wi-Fi Smart Switches"],
    examples: ["Whole-home 3000K warm architectural lighting"]
  },
  {
    id: "int-work-10", pillar: "interior", group: "Interior Work & Installation", icon: "🪴",
    title: "Beautification & Décor",
    desc: "Statement mirrors, indoor planters, art frames, rugs, and styling.",
    overview: "Final styling layer that brings warmth, balance, and personality to every room.",
    specs: ["Backlit & Brass-frame Mirrors", "Curated Wall Art & Rugs", "Balcony Planters & Artificial Turf", "Console & Table Styling"],
    examples: ["Foyer & living room complete styling package"]
  },
  {
    id: "int-furn-1", pillar: "interior", group: "Furniture & Soft Furnishings", icon: "🪟",
    title: "Curtains, Blinds & Window Coverings",
    desc: "Sheer + blackout drapes, motorized tracks, Roman, roller, and zebra blinds.",
    overview: "Custom-measured fabrics, concealed ceiling tracks, and neat pleating installed on site.",
    specs: ["Blackout + Linen Sheer Layering", "Motorized & Somfy/Remote Tracks", "Wooden Venetian & Roller Blinds", "Pelmet & Tie-back Hardware"],
    examples: ["Full 3BHK double-track sheer + blackout curtains"]
  },
  {
    id: "int-furn-2", pillar: "interior", group: "Furniture & Soft Furnishings", icon: "🛋️",
    title: "Sofas & Upholstery",
    desc: "Custom L-shape sofas, Chesterfield, recliners, loungers, and fabric re-upholstery.",
    overview: "Kiln-dried hardwood frames, high-density HR foam, and stain-resistant bouclé/velvet/leatherette.",
    specs: ["Solid Teak / Pine Inner Frame", "40-Density HR Foam + Pocket Springs", "Pet-friendly & Spill-proof Fabrics", "Custom Sizing to Room Plan"],
    examples: ["8-seater L-shape living room sofa + accent chairs"]
  },
  {
    id: "int-furn-3", pillar: "interior", group: "Furniture & Soft Furnishings", icon: "🪑",
    title: "Chairs & Tables",
    desc: "Dining sets, marble/wood coffee tables, bar stools, and ergonomic study chairs.",
    overview: "Crafted solid wood, metal-base, and stone-top tables paired with comfortable seating.",
    specs: ["6/8-Seater Marble & Teak Dining", "Nesting Coffee & Side Tables", "Upholstered Dining & Accent Chairs", "Home-office Desks & Seating"],
    examples: ["6-seater fluted base dining table with chairs"]
  },
  {
    id: "int-furn-4", pillar: "interior", group: "Furniture & Soft Furnishings", icon: "🛏️",
    title: "Beds & Other Furniture",
    desc: "Hydraulic storage beds, upholstered headboards, side tables, and dressers.",
    overview: "Durable bedroom and utility furniture built to exact room dimensions and finish theme.",
    specs: ["King / Queen Hydraulic Storage Beds", "Cushioned & Cane Headboards", "Bedside Tables & Chest of Drawers", "Shoe Racks & Console Units"],
    examples: ["3 custom hydraulic beds with upholstered headboards"]
  },
  {
    id: "int-cust-1", pillar: "interior", group: "Custom & Decorative Work", icon: "🎭",
    title: "Murals & Wall Art",
    desc: "Hand-painted murals, 3D relief sculptures, CNC jalis, and brass inlays.",
    overview: "Bespoke artistic focal points crafted by specialist muralists for foyers, living rooms, and temples.",
    specs: ["Hand-painted Botanical / Abstract", "3D POP / Siporex Relief Murals", "Metal & Brass Wall Installations", "Custom Pooja Backdrop Art"],
    examples: ["Double-height foyer 3D relief mural"]
  },
  {
    id: "int-cust-2", pillar: "interior", group: "Custom & Decorative Work", icon: "🪜",
    title: "Railings",
    desc: "SS, toughened glass, mild steel, brass, and wood-capped staircase & balcony railings.",
    overview: "Safe, code-height architectural railings fabricated and installed with clean anchoring.",
    specs: ["12mm Toughened Glass + SS Spigots", "MS Powder-coated Minimalist Bars", "Teak Handrail + Brass Balusters", "Balcony & Terrace Safety Railings"],
    examples: ["Duplex internal staircase glass & teak railing"]
  },
  {
    id: "int-cust-3", pillar: "interior", group: "Custom & Decorative Work", icon: "🪟",
    title: "Aluminium Work: Doors, Windows, Partitions & Custom",
    desc: "Slim-profile sliding doors, acoustic windows, office partitions, and mosquito mesh.",
    overview: "Powder-coated and anodized architectural aluminium systems with multi-point locking.",
    specs: ["Slim-line Sliding Balcony Doors", "Casement & Tilt-Turn Windows", "Fluted Glass Slim Partitions", "Pleated Mosquito Mesh Systems"],
    examples: ["Living-to-balcony 3-track slim aluminium slider"]
  },
  {
    id: "int-cust-4", pillar: "interior", group: "Custom & Decorative Work", icon: "⛩️",
    title: "Iron Work: Gates, Grills, Railings & Custom",
    desc: "CNC laser-cut main gates, safety grills, pergolas, and wrought-iron fabrication.",
    overview: "Heavy-gauge MS fabrication with anti-rust epoxy primer and automotive PU/powder finish.",
    specs: ["Automated / Manual Main Gates", "Invisible & Designer Window Grills", "MS Staircase & Loft Structures", "Terrace Pergolas & Gazebos"],
    examples: ["CNC laser-cut main gate with wood-finish louvers"]
  },
  {
    id: "int-cust-5", pillar: "interior", group: "Custom & Decorative Work", icon: "🪞",
    title: "Glass Work: Doors, Windows, Partitions, Mirrors & Railings",
    desc: "Frameless shower cubicles, lacquered glass, fluted partitions, and bevelled mirrors.",
    overview: "Saint-Gobain/Modiguard toughened, frosted, tinted, and acoustic glass installations.",
    specs: ["10/12mm Toughened Shower Cubicles", "Fluted & Tinted Kitchen Partitions", "Lacquered Back-painted Glass", "LED & Rose-gold Bevelled Mirrors"],
    examples: ["2 frameless bathroom glass cubicles + fluted partition"]
  },
  {
    id: "int-cool-1", pillar: "interior", group: "Cooling & Ventilation", icon: "❄️",
    title: "Air Conditioners (Split, Window, Cassette & More)",
    desc: "Inverter split, 4-way cassette, tower, and window ACs sized for your rooms.",
    overview: "Heat-load calculation, unit supply, copper piping concealment, and commissioning.",
    specs: ["3-Star / 5-Star Inverter Splits", "4-Way & 1-Way Ceiling Cassettes", "Concealed Copper & Drain Piping", "Heavy-duty Outdoor Brackets"],
    examples: ["4 inverter splits + 1 living room cassette AC"]
  },
  {
    id: "int-cool-2", pillar: "interior", group: "Cooling & Ventilation", icon: "🌬️",
    title: "Central Cooling & Air-Conditioning Systems",
    desc: "VRV/VRF systems and ductable ACs for villas, duplexes, and large living spaces.",
    overview: "Invisible ceiling cooling with zone-wise thermostat control and low-noise indoor units.",
    specs: ["VRV / VRF Multi-zone Systems", "Concealed Ductable Units", "Linear Slot & Grille Diffusers", "Individual Room Thermostats"],
    examples: ["3,500 sq.ft villa VRF central air-conditioning"]
  },
  {
    id: "int-cool-3", pillar: "interior", group: "Cooling & Ventilation", icon: "🌀",
    title: "Ducting & Ventilation",
    desc: "GI/pre-insulated ducting, kitchen exhaust, fresh-air ERVs, and bathroom fans.",
    overview: "Balanced airflow design to keep kitchens, basements, and washrooms fresh and odour-free.",
    specs: ["GI & PIR Pre-insulated Ducts", "Fresh Air & ERV Ventilation", "Inline Silent Exhaust Fans", "Acoustic Duct Insulation"],
    examples: ["Basement + kitchen exhaust & fresh-air ducting"]
  },
  {
    id: "int-cool-4", pillar: "interior", group: "Cooling & Ventilation", icon: "🛠️",
    title: "Cooling: Supply, Design, Installation, Repair & Maintenance",
    desc: "End-to-end HVAC lifecycle—design, piping before POP, servicing, and AMC.",
    overview: "Coordinated with your false-ceiling team so copper lines and ducts are hidden cleanly.",
    specs: ["Pre-POP Piping & Pressure Test", "Gas Charging & Deep Jet Cleaning", "PCB & Compressor Repair", "Annual Maintenance Contracts"],
    examples: ["Pre-POP AC piping + final commissioning for 6 rooms"]
  },
  {
    id: "int-pro-1", pillar: "interior", group: "Professionals (Interior)", icon: "🎨",
    title: "Interior Designers & Engineers",
    desc: "Concept-to-execution designers and MEP/site engineers.",
    overview: "Matched to your home style and budget, managed through GharBanao.",
    specs: ["Space & 3D Designers", "Lighting & Acoustic Planners", "Site Execution Engineers", "Turnkey Project Leads"],
    examples: ["Dedicated interior lead for 3BHK finishing"],
    isPro: true
  },
  {
    id: "int-pro-2", pillar: "interior", group: "Professionals (Interior)", icon: "🪚",
    title: "Carpenters & Woodworkers",
    desc: "Master carpenters for custom furniture, paneling, doors, and polish.",
    overview: "Skilled teams equipped with precision cutters and edge-banders.",
    specs: ["Custom Site Carpenters", "Veneer & Polish Artisans", "Door & Lock Fitters", "Repair & Alteration Crew"],
    examples: ["4-carpenter team for 30-day woodwork"],
    isPro: true
  },
  {
    id: "int-pro-3", pillar: "interior", group: "Professionals (Interior)", icon: "🗄️",
    title: "Kitchen & Wardrobe Installers",
    desc: "Specialist modular fitment crews for millimeter-accurate alignment.",
    overview: "Dedicated modular installers for carcasses, shutters, and German hardware.",
    specs: ["Modular Carcass & Shutter Fitment", "Tandem & Corner Alignment", "Appliance Cutout & Sealing", "Post-install Adjustment"],
    examples: ["2-day modular kitchen & 3-wardrobe installation"],
    isPro: true
  },
  {
    id: "int-pro-4", pillar: "interior", group: "Professionals (Interior)", icon: "🛋️",
    title: "Curtain, Upholstery & Furniture Specialists",
    desc: "Tailors, track fitters, and custom upholstery craftsmen.",
    overview: "On-site measurement, stitching, steaming, and final curtain hanging.",
    specs: ["Laser Window Measurement", "Motorized Track Electricians", "Custom Sofa Upholsterers", "Drapery & Blind Fitters"],
    examples: ["Complete soft-furnishing measurement & fitment"],
    isPro: true
  },
  {
    id: "int-pro-5", pillar: "interior", group: "Professionals (Interior)", icon: "🖌️",
    title: "POP Workers, Painters, Decorators & Mural Artists",
    desc: "Finishing artisans for ceilings, textures, wallpapers, and custom art.",
    overview: "Coordinated finishing teams ensuring spotless surfaces and clean site handover.",
    specs: ["Gypsum & POP Ceiling Teams", "Texture & PU Painters", "Wallpaper & Panel Installers", "Fine Art Muralists"],
    examples: ["Ceiling + texture + wallpaper finishing crew"],
    isPro: true
  },
  {
    id: "int-pro-6", pillar: "interior", group: "Professionals (Interior)", icon: "🔩",
    title: "Aluminium, Iron, Railing & Glass Fabricators",
    desc: "Precision metal and glass workshops for custom architectural fabrication.",
    overview: "Site templating, factory fabrication, and clean on-site anchoring.",
    specs: ["Slim Aluminium Fabricators", "CNC & MS Gate Welders", "Toughened Glass Fitters", "SS & Brass Railing Teams"],
    examples: ["Gate, balcony railings & shower glass crew"],
    isPro: true
  },
  {
    id: "int-pro-7", pillar: "interior", group: "Professionals (Interior)", icon: "❄️",
    title: "AC & Central-Cooling Technicians",
    desc: "Certified HVAC technicians for VRF, ducting, splits, and maintenance.",
    overview: "Pre-ceiling piping, vacuuming, nitrogen testing, and final commissioning.",
    specs: ["VRF & Ductable Engineers", "Split & Cassette Installers", "Copper Brazing & Pressure Test", "Servicing & Repair Techs"],
    examples: ["2-tech HVAC team for pre-POP + final fitment"],
    isPro: true
  },
  {
    id: "int-pro-8", pillar: "interior", group: "Professionals (Interior)", icon: "⚡",
    title: "Plumbers, Electricians & Installation Teams",
    desc: "Final-fix specialists for sanitaryware, lights, smart switches, and fixtures.",
    overview: "Careful installation over finished tiles and painted walls without damage.",
    specs: ["Sanitary & Vanity Fitters", "Chandelier & Profile LED Techs", "Smart Home Switch Installers", "Hardware & Mirror Mounting"],
    examples: ["Final-fix MEP & fixture commissioning team"],
    isPro: true
  }
];

// Internal-only supplier pool (NEVER shown in customer views!)
const INTERNAL_SUPPLIERS = [
  { id: "sup-1", name: "Narmada BuildMart Distributors", type: "Materials Supplier", city: "Indore", rating: "4.9", baseRate: "Wholesale + 4% logistics" },
  { id: "sup-2", name: "VastuCraft Civil & MEP Contractors", type: "Contractor Team", city: "Indore", rating: "4.8", baseRate: "₹1,450 / sq.ft turnkey" },
  { id: "sup-3", name: "Aakar Modular & Woodworks", type: "Factory Workshop", city: "Indore", rating: "4.9", baseRate: "₹1,680 / sq.ft BWP" },
  { id: "sup-4", name: "Loom & Drape Studio", type: "Soft Furnishings", city: "Indore", rating: "4.7", baseRate: "Custom quote per window" },
  { id: "sup-5", name: "BreezeTech HVAC Solutions", type: "Cooling & VRF Partner", city: "Indore", rating: "4.9", baseRate: "Dealer rate + ₹2,200/unit install" },
  { id: "sup-6", name: "KalaMetal & Glass Fabricators", type: "Metal & Glass", city: "Bhopal", rating: "4.8", baseRate: "₹480 / sq.ft toughened" }
];

// Pre-seeded Enquiries (demonstrating stages 1 through 6)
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
    stageIndex: 5, // 0:Submitted, 1:Reviewing, 2:Matched, 3:Proposal Sent, 4:Approved, 5:In Progress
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
      serviceFee: 94920, // 7% GharBanao coordination & QA fee
      status: "Approved",
      customerComment: "Approved! Please ensure AC copper piping is pressure-tested before POP closes."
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
    stageIndex: 3, // Proposal Sent — ready for customer to Review/Approve!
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
  basket: [], // array of category IDs
  selectedTeamRef: "GB-2026-1042",
  selectedTrackRef: "GB-2026-1042",
  uploadedFiles: []
};

// =========================================================================
// INITIALIZATION
// =========================================================================
document.addEventListener("DOMContentLoaded", () => {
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

// =========================================================================
// 1. LOCATION & VIEW SWITCHING
// =========================================================================
function initLocationSync() {
  const headerSel = document.getElementById("headerLocationSelect");
  const heroSel = document.getElementById("heroLocationSelect");
  const localityInp = document.getElementById("heroLocalityInput");
  const reqLocInp = document.getElementById("reqLocation");

  const updateLoc = (city) => {
    state.location = city;
    headerSel.value = city;
    heroSel.value = city;
    reqLocInp.value = state.locality ? `${city} — ${state.locality}` : city;
    renderLocationCoverage();
    renderCategories();
  };

  headerSel.addEventListener("change", (e) => updateLoc(e.target.value));
  heroSel.addEventListener("change", (e) => updateLoc(e.target.value));
  localityInp.addEventListener("input", (e) => {
    state.locality = e.target.value.trim();
    reqLocInp.value = state.locality ? `${state.location} — ${state.locality}` : state.location;
  });

  reqLocInp.value = state.location;
}

function renderLocationCoverage() {
  const data = LOCATION_DATA[state.location] || LOCATION_DATA["Indore"];
  const strip = document.getElementById("locationCoverageStrip");
  strip.innerHTML = `
    <span>✓ Active in ${state.location}</span>
    <span>•</span>
    <span>${data.suppliers}+ verified supply partners</span>
    <span>•</span>
    <span>${data.pros}+ vetted professionals</span>
    <span>•</span>
    <span>${data.sla}</span>
  `;
}

function initViewSwitcher() {
  document.querySelectorAll(".switch-btn").forEach((btn) => {
    btn.addEventListener("click", () => switchView(btn.dataset.view));
  });
}

function switchView(viewName) {
  state.view = viewName;
  document.getElementById("customerView").hidden = viewName !== "customer";
  document.getElementById("teamView").hidden = viewName !== "team";
  document.getElementById("customerNav").style.display = viewName === "customer" ? "flex" : "none";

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
  document.getElementById("categories").scrollIntoView({ behavior: "smooth" });
};

// =========================================================================
// 2. CATEGORIES RENDERING & SEARCH
// =========================================================================
function initCategoryFilters() {
  document.querySelectorAll(".cat-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      state.activeCatTab = tab.dataset.catTab;
      document.querySelectorAll(".cat-tab").forEach((t) => t.classList.toggle("active", t === tab));
      renderCategories();
    });
  });

  document.getElementById("categorySearchInput").addEventListener("input", (e) => {
    state.searchQuery = e.target.value.toLowerCase().trim();
    renderCategories();
  });
}

function renderCategories() {
  const container = document.getElementById("categoriesContainer");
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
          <div>
            <h3>${isCivil ? "Civil Structure" : "Interior & Finishing"}</h3>
            <p>${isCivil ? "Materials, construction & site work, and structural professionals" : "Interior installation, furniture, custom fabrication, cooling & specialist teams"}</p>
          </div>
          <span class="pillar-badge">Available in ${state.location}</span>
        </div>
    `;

    // Group by subcategory group
    const groups = [...new Set(filtered.map((c) => c.group))];
    groups.forEach((groupName) => {
      const items = filtered.filter((c) => c.group === groupName);
      html += `
        <div class="subcat-group">
          <h4 class="subcat-group-title">${groupName} (${items.length})</h4>
          <div class="item-cards-grid">
            ${items.map((item) => renderCategoryCard(item)).join("")}
          </div>
        </div>
      `;
    });

    html += `</div>`;
  });

  container.innerHTML = html || `<p style="color:var(--ink-muted);text-align:center;padding:32px;">No categories match "${state.searchQuery}". Try another keyword.</p>`;
}

function renderCategoryCard(item) {
  const inBasket = state.basket.includes(item.id);
  return `
    <article class="item-card" onclick="openCategoryModal('${item.id}')">
      <div>
        <div class="item-card-top">
          <div class="item-icon ${item.pillar}">${item.icon}</div>
          <span class="avail-tag">✓ ${state.location}</span>
        </div>
        <h4>${item.title}</h4>
        <p>${item.desc}</p>
      </div>
      <div class="item-card-foot">
        <span class="item-link">View specs &amp; options →</span>
        <button type="button" class="mini-add-btn ${inBasket ? "added" : ""}" onclick="event.stopPropagation(); toggleBasket('${item.id}')">
          ${inBasket ? "✓ Added" : "+ Add to Project"}
        </button>
      </div>
    </article>
  `;
}

// =========================================================================
// 3. CATEGORY DETAIL MODAL & PROJECT BASKET
// =========================================================================
function initModalsAndDrawers() {
  const catModal = document.getElementById("categoryModal");
  const basketModal = document.getElementById("basketModal");

  document.getElementById("closeCategoryModal").addEventListener("click", () => (catModal.hidden = true));
  catModal.addEventListener("click", (e) => { if (e.target === catModal) catModal.hidden = true; });

  document.getElementById("openBasketBtn").addEventListener("click", () => (basketModal.hidden = false));
  document.getElementById("closeBasketModal").addEventListener("click", () => (basketModal.hidden = true));
  basketModal.addEventListener("click", (e) => { if (e.target === basketModal) basketModal.hidden = true; });

  document.getElementById("proceedToFormBtn").addEventListener("click", () => {
    basketModal.hidden = true;
    document.getElementById("request-section").scrollIntoView({ behavior: "smooth" });
  });
}

window.openCategoryModal = function (id) {
  const item = CATEGORIES.find((c) => c.id === id);
  if (!item) return;
  const loc = LOCATION_DATA[state.location] || LOCATION_DATA["Indore"];
  const inBasket = state.basket.includes(id);

  document.getElementById("categoryModalBody").innerHTML = `
    <div class="eyebrow"><span class="eyebrow-line"></span>${item.pillar === "civil" ? "Civil Structure" : "Interior & Finishing"} • ${item.group}</div>
    <h2 id="modalTitle" style="margin:0 0 8px;font-size:26px;">${item.icon} ${item.title}</h2>
    <p style="color:var(--ink-soft);margin:0 0 18px;">${item.overview}</p>

    <div style="background:var(--surface-warm);border:1px solid var(--line);border-radius:12px;padding:16px;margin-bottom:18px;">
      <strong style="font-size:13px;display:block;margin-bottom:6px;">Specifications, Materials &amp; Available Options</strong>
      <div class="spec-pills">
        ${item.specs.map((s, idx) => `<button type="button" class="spec-pill ${idx === 0 ? "selected" : ""}" onclick="this.classList.toggle('selected')">${s}</button>`).join("")}
      </div>
      <strong style="font-size:13px;display:block;margin-bottom:6px;">Recent Project Examples</strong>
      <ul style="margin:0;padding-left:18px;font-size:13.5px;color:var(--ink-soft);">
        ${item.examples.map((ex) => `<li>${ex}</li>`).join("")}
      </ul>
    </div>

    <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-bottom:16px;">
      <div style="background:var(--green-soft);color:var(--green);padding:12px 14px;border-radius:10px;font-size:13px;">
        <strong>Location Coverage: ${state.location}</strong><br/>
        <span>Active in ${loc.zones}. ${loc.sla}.</span>
      </div>
      <div style="background:var(--slate-soft);color:var(--slate);padding:12px 14px;border-radius:10px;font-size:13px;">
        <strong>One Point of Contact</strong><br/>
        <span>Supplier &amp; professional contact details stay internal to GharBanao.</span>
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
        ${inBasket ? "✓ Added to Project Request" : "+ Add to Larger Project Request"}
      </button>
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
  if (!workField.value.includes(item.title)) {
    workField.value = workField.value
      ? `${workField.value}, ${item.title}`
      : `${mode === "pro" ? "Need professional for: " : "Need quote for: "}${item.title}`;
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
  document.getElementById("basketCount").textContent = count;
  document.getElementById("formBasketCount").textContent = count;

  const items = state.basket.map((id) => CATEGORIES.find((c) => c.id === id)).filter(Boolean);

  // Form basket chips
  const formList = document.getElementById("formBasketList");
  if (items.length === 0) {
    formList.innerHTML = `<p class="sbc-empty">No specific categories added yet. Browse above or describe your needs in the form.</p>`;
  } else {
    formList.innerHTML = items
      .map((i) => `<span class="basket-chip">${i.icon} ${i.title} <button type="button" onclick="toggleBasket('${i.id}')" aria-label="Remove">&times;</button></span>`)
      .join("");
  }

  // Drawer list
  const drawerList = document.getElementById("drawerBasketItems");
  if (items.length === 0) {
    drawerList.innerHTML = `<p style="color:var(--ink-muted);font-size:14px;">Your project request list is empty. Click "+ Add to Project" on any Civil or Interior category.</p>`;
  } else {
    drawerList.innerHTML = items
      .map((i) => `
        <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;padding:12px;border:1px solid var(--line);border-radius:10px;background:var(--surface-warm);">
          <div>
            <strong style="font-size:13.5px;display:block;">${i.icon} ${i.title}</strong>
            <span style="font-size:12px;color:var(--ink-muted);">${i.group}</span>
          </div>
          <button type="button" class="text-btn" onclick="toggleBasket('${i.id}')">Remove</button>
        </div>
      `)
      .join("");
  }
}

// =========================================================================
// 4. REQUEST FORM SUBMISSION & FILE PREVIEWS
// =========================================================================
function initRequestForm() {
  const fileInput = document.getElementById("reqFiles");
  const previewList = document.getElementById("filePreviewList");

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

  const form = document.getElementById("projectRequestForm");
  const conf = document.getElementById("requestConfirmation");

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
      categories: selectedTitles.length ? selectedTitles : ["Custom Multi-Category Request"],
      workDetails: document.getElementById("reqWork").value.trim(),
      area: document.getElementById("reqArea").value.trim() || "To be measured on site",
      finishPref: document.getElementById("reqFinish").value.trim() || "Standard / Open to suggestions",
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

  document.getElementById("trackNewRefBtn").addEventListener("click", () => {
    document.getElementById("track-section").scrollIntoView({ behavior: "smooth" });
  });

  document.getElementById("openInTeamBtn").addEventListener("click", () => {
    switchView("team");
  });

  document.getElementById("submitAnotherBtn").addEventListener("click", () => {
    form.reset();
    document.getElementById("reqLocation").value = state.location;
    document.getElementById("filePreviewList").innerHTML = "";
    form.hidden = false;
    conf.hidden = true;
  });
}

// =========================================================================
// 6. CUSTOMER ENQUIRY TRACKER, PROPOSAL & COORDINATION
// =========================================================================
function initTracker() {
  document.getElementById("trackSearchBtn").addEventListener("click", () => {
    const val = document.getElementById("trackRefInput").value.trim().toUpperCase();
    if (val) {
      state.selectedTrackRef = val;
      renderDemoRefChips();
      renderTrackedEnquiry(val);
    }
  });
}

function renderDemoRefChips() {
  const box = document.getElementById("demoRefChips");
  box.innerHTML = `<span>Sample &amp; recent enquiries:</span>` + enquiries.map((enq) => `
    <button type="button" class="ref-chip ${enq.ref === state.selectedTrackRef ? "active" : ""}" onclick="selectTrackedRef('${enq.ref}')">
      ${enq.ref} (${enq.customerName.split(" ")[0]})
    </button>
  `).join("");
}

window.selectTrackedRef = function (ref) {
  state.selectedTrackRef = ref;
  document.getElementById("trackRefInput").value = ref;
  renderDemoRefChips();
  renderTrackedEnquiry(ref);
};

function renderTrackedEnquiry(ref) {
  const container = document.getElementById("trackedEnquiryView");
  const enq = enquiries.find((e) => e.ref === ref);

  if (!enq) {
    container.innerHTML = `<p style="margin:0;color:var(--ink-soft);">No enquiry found with reference <strong>${ref}</strong>. Try selecting one of the sample references above.</p>`;
    return;
  }

  let proposalHtml = "";
  if (enq.proposal) {
    const subtotal = enq.proposal.items.reduce((s, i) => s + i.amount, 0);
    const total = subtotal + enq.proposal.serviceFee;

    proposalHtml = `
      <div class="proposal-box">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;">
          <div>
            <h4 style="margin:0;font-size:18px;">Combined GharBanao Proposal</h4>
            <span style="font-size:13px;color:var(--ink-soft);">Single consolidated quote — all supplier &amp; professional coordination included</span>
          </div>
          <span class="status-pill ${enq.proposal.status === "Approved" ? "green" : "brass"}">${enq.proposal.status}</span>
        </div>

        <table class="proposal-table">
          <thead>
            <tr><th>Category / Work Item</th><th>Scope Summary</th><th style="text-align:right;">Estimate (₹)</th></tr>
          </thead>
          <tbody>
            ${enq.proposal.items.map((it) => `
              <tr>
                <td><strong>${it.category}</strong></td>
                <td>${it.desc}</td>
                <td style="text-align:right;">₹${it.amount.toLocaleString("en-IN")}</td>
              </tr>
            `).join("")}
            <tr>
              <td><strong>GharBanao Coordination &amp; QA Fee</strong></td>
              <td>Single point of contact, scheduling &amp; quality checks</td>
              <td style="text-align:right;">₹${enq.proposal.serviceFee.toLocaleString("en-IN")}</td>
            </tr>
            <tr style="background:var(--bg-soft);font-size:15px;">
              <td colspan="2"><strong>Total Combined Proposal</strong></td>
              <td style="text-align:right;"><strong>₹${total.toLocaleString("en-IN")}</strong></td>
            </tr>
          </tbody>
        </table>

        ${enq.proposal.status !== "Approved" ? `
          <div style="display:flex;gap:10px;flex-wrap:wrap;align-items:center;margin-top:12px;">
            <button type="button" class="btn btn-primary btn-sm" onclick="approveProposalCustomer('${enq.ref}')">✓ Approve Proposal &amp; Start Coordination</button>
            <button type="button" class="btn btn-outline btn-sm" onclick="requestProposalChange('${enq.ref}')">Request Changes</button>
          </div>
        ` : `<p style="margin:8px 0 0;font-size:13px;color:var(--green);font-weight:600;">✓ Proposal approved. Payment &amp; multi-trade coordination active.</p>`}
      </div>
    `;
  } else {
    proposalHtml = `
      <div class="proposal-box">
        <p style="margin:0;font-size:14px;color:var(--ink-soft);">
          <strong>Proposal Status:</strong> Our team is reviewing your request, matching vetted local partners internally, and preparing your combined proposal. (Switch to <em>Team Enquiry Dashboard</em> at the top to prepare &amp; send a proposal for this enquiry!)
        </p>
      </div>
    `;
  }

  let scheduleHtml = "";
  if (enq.schedules && enq.schedules.length > 0) {
    scheduleHtml = `
      <h4 style="margin:0 0 12px;font-size:17px;">Multi-Category Project Coordination &amp; Work Schedules</h4>
      <div class="schedule-grid">
        ${enq.schedules.map((sc) => `
          <div class="schedule-row">
            <div class="sched-top">
              <div>
                <strong style="font-size:14.5px;">${sc.trade}</strong>
                <span style="font-size:12.5px;color:var(--ink-muted);margin-left:8px;">${sc.dates}</span>
              </div>
              <span class="status-pill ${sc.badge}">${sc.status} (${sc.progress}%)</span>
            </div>
            <div class="float-progress">
              <div class="float-progress-bar" style="width:${sc.progress}%"></div>
            </div>
          </div>
        `).join("")}
      </div>
    `;
  }

  container.innerHTML = `
    <div style="display:flex;justify-content:space-between;align-items:flex-start;flex-wrap:wrap;gap:12px;">
      <div>
        <span style="font-size:12px;font-weight:700;color:var(--brick);text-transform:uppercase;">Reference ${enq.ref}</span>
        <h3 style="margin:4px 0;font-size:24px;">${enq.customerName} — ${enq.location}</h3>
        <p style="margin:0;font-size:14px;color:var(--ink-soft);">${enq.scope} • ${enq.area} • ${enq.serviceType}</p>
      </div>
      <div style="display:flex;flex-wrap:wrap;gap:6px;">
        ${enq.categories.map((c) => `<span class="basket-chip" style="background:var(--bg-soft);color:var(--ink);">${c}</span>`).join("")}
      </div>
    </div>

    <div class="pipeline-steps">
      ${PIPELINE_LABELS.map((lbl, idx) => {
        const cls = idx < enq.stageIndex ? "done" : idx === enq.stageIndex ? "current" : "";
        return `<div class="pipe-step ${cls}">${lbl}</div>`;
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
    dates: idx === 0 ? "Starts in 3 days" : `Phase ${idx + 1} (Coordinated)`,
    progress: idx === 0 ? 20 : 0,
    status: idx === 0 ? "Site Visit Scheduled" : "Scheduled",
    badge: idx === 0 ? "brick" : "slate"
  }));
  renderTrackedEnquiry(ref);
  renderTeamDashboard();
};

window.requestProposalChange = function (ref) {
  const note = prompt("What changes would you like in the proposal? (e.g. change laminate finish or adjust budget)");
  if (!note) return;
  const enq = enquiries.find((e) => e.ref === ref);
  if (enq && enq.proposal) {
    enq.proposal.status = "Revision Requested";
    enq.proposal.customerComment = note;
    renderTrackedEnquiry(ref);
    renderTeamDashboard();
  }
};

// =========================================================================
// 5. INTERNAL TEAM DASHBOARD
// =========================================================================
function renderTeamDashboard() {
  const pendingCount = enquiries.filter((e) => e.stageIndex < 4).length;
  document.getElementById("teamPendingBadge").textContent = pendingCount;

  document.getElementById("teamStats").innerHTML = `
    <div class="stat-box"><strong>${enquiries.length}</strong><span>Total Enquiries</span></div>
    <div class="stat-box"><strong>${pendingCount}</strong><span>Needs Action</span></div>
    <div class="stat-box"><strong>${INTERNAL_SUPPLIERS.length}</strong><span>Internal Partners</span></div>
  `;

  const queue = document.getElementById("teamQueueList");
  queue.innerHTML = enquiries.map((enq) => `
    <div class="queue-item ${enq.ref === state.selectedTeamRef ? "active" : ""}" onclick="selectTeamEnquiry('${enq.ref}')">
      <div class="queue-item-top">
        <span style="color:var(--brick);">${enq.ref}</span>
        <span>${PIPELINE_LABELS[enq.stageIndex]}</span>
      </div>
      <h4>${enq.customerName}</h4>
      <p>${enq.location} • ${enq.categories.length} categories</p>
    </div>
  `).join("");

  renderTeamDetail();
}

window.selectTeamEnquiry = function (ref) {
  state.selectedTeamRef = ref;
  renderTeamDashboard();
};

function renderTeamDetail() {
  const panel = document.getElementById("teamDetailPanel");
  const enq = enquiries.find((e) => e.ref === state.selectedTeamRef) || enquiries[0];
  if (!enq) return;

  panel.innerHTML = `
    <div style="display:flex;justify-content:space-between;align-items:flex-start;flex-wrap:wrap;gap:12px;">
      <div>
        <span class="internal-pill">Internal Team View — ${enq.ref}</span>
        <h3 style="margin:6px 0 4px;font-size:24px;">${enq.customerName} (${enq.contact})</h3>
        <p style="margin:0;font-size:13.5px;color:var(--ink-soft);">${enq.location} • ${enq.scope} • Timeline: ${enq.timeline} • Budget: ${enq.budget}</p>
      </div>
      <button type="button" class="btn btn-outline btn-sm" onclick="switchView('customer'); selectTrackedRef('${enq.ref}'); document.getElementById('track-section').scrollIntoView({behavior:'smooth'});">
        Preview Customer View →
      </button>
    </div>

    <div style="background:var(--bg-soft);padding:12px 14px;border-radius:10px;margin-top:14px;font-size:13.5px;">
      <strong>Customer Request:</strong> ${enq.workDetails} <br/>
      <span style="color:var(--ink-soft);">Area: ${enq.area} | Preferences: ${enq.finishPref}</span>
    </div>

    <!-- Step 1: Clarify -->
    <div class="workflow-panel">
      <h4><span>Step 1: Review &amp; Clarify with Customer</span> <span class="status-pill ${enq.clarificationNotes ? "green" : "brass"}">${enq.clarificationNotes ? "Clarified" : "Pending Call"}</span></h4>
      <textarea id="teamClarifyInput" rows="2" style="width:100%;padding:8px 10px;border:1px solid var(--line);border-radius:8px;font-family:inherit;font-size:13px;" placeholder="Log clarification call notes, exact measurements, site visit timing...">${enq.clarificationNotes}</textarea>
      <button type="button" class="btn btn-outline btn-sm" style="margin-top:8px;" onclick="saveClarification('${enq.ref}')">Save Clarification Notes</button>
    </div>

    <!-- Step 2 & 3: Internal Supplier Matching -->
    <div class="workflow-panel">
      <h4><span>Step 2 &amp; 3: Match Internal Suppliers, Contractors &amp; Engineers</span> <span class="internal-pill">Hidden from Customer</span></h4>
      <div>
        ${INTERNAL_SUPPLIERS.map((sup) => {
          const matched = enq.matchedInternals.includes(sup.name);
          return `
            <div class="supplier-match-card">
              <div>
                <strong style="font-size:13.5px;">${sup.name}</strong>
                <span style="font-size:12px;color:var(--ink-muted);display:block;">${sup.type} • ${sup.city} • ★ ${sup.rating} • Internal Rate: ${sup.baseRate}</span>
              </div>
              <button type="button" class="mini-add-btn ${matched ? "added" : ""}" onclick="toggleInternalMatch('${enq.ref}', '${sup.name}')">
                ${matched ? "✓ Matched" : "+ Assign"}
              </button>
            </div>
          `;
        }).join("")}
      </div>
    </div>

    <!-- Step 4 & 5: Prepare & Send Combined Proposal -->
    <div class="workflow-panel">
      <h4><span>Step 4 &amp; 5: Prepare &amp; Send Combined Proposal</span> <span class="status-pill ${enq.proposal ? "green" : "slate"}">${enq.proposal ? enq.proposal.status : "Not Created"}</span></h4>
      ${enq.proposal && enq.proposal.customerComment ? `<p style="font-size:13px;color:var(--brick);margin:0 0 10px;"><strong>Customer Note:</strong> ${enq.proposal.customerComment}</p>` : ""}
      <p style="font-size:13px;color:var(--ink-soft);margin:0 0 10px;">
        Combine matched vendor estimates + GharBanao service fee into one customer-facing quote (without exposing vendor contacts).
      </p>
      <div style="display:flex;gap:10px;flex-wrap:wrap;">
        <button type="button" class="btn btn-primary btn-sm" onclick="generateAndSendProposal('${enq.ref}')">
          ${enq.proposal ? "Update &amp; Re-send Combined Proposal" : "Generate &amp; Send Combined Proposal"}
        </button>
        ${enq.proposal && enq.stageIndex < 5 ? `
          <button type="button" class="btn btn-secondary btn-sm" onclick="approveProposalCustomer('${enq.ref}')">
            Record Customer Approval &amp; Start Work
          </button>
        ` : ""}
      </div>
    </div>
  `;
}

window.saveClarification = function (ref) {
  const enq = enquiries.find((e) => e.ref === ref);
  if (!enq) return;
  enq.clarificationNotes = document.getElementById("teamClarifyInput").value.trim();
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
    desc: `Coordinated supply & execution for ${cat} (${enq.area})`,
    amount: 45000 + i * 28000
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
  alert(`Combined proposal sent to ${enq.customerName} (${enq.ref})! You can preview it in the Customer Website → Track Enquiry section.`);
};
