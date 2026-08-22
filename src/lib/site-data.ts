// Content and imagery sourced from therustyshovel.ca — The Rusty Shovel Landscape Shop,
// Regina, Saskatchewan. Images live in /public/images and are referenced by absolute path.

export const site = {
  name: "The Rusty Shovel",
  fullName: "The Rusty Shovel Landscape Shop",
  tagline: "Design – Supply – Support",
  founded: 2010,
  intro:
    "The Rusty Shovel Landscape Shop is your one-stop shop for all of your landscaping needs in Regina.",
  email: "info@therustyshovel.ca",
  phone: "306.757.2227",
  phoneHref: "3067572227",
  fax: "306.757.2228",
  address: {
    line1: "A-4850 Victoria Ave E",
    line2: "Regina, SK",
    line3: "S4Z 0B1",
    city: "Saskatchewan, Canada",
  },
  mailing: "680 Angus Street, Regina, SK, S4R 8P4",
};

export const social = [
  { label: "Facebook", href: "https://www.facebook.com/TheRustyShovel/" },
  { label: "Instagram", href: "https://www.instagram.com/therustyshovel/" },
  { label: "YouTube", href: "https://www.youtube.com/c/RustyShovel" },
  { label: "Shop online", href: "https://shop.therustyshovel.ca/collections" },
];

export const heroSlides: string[] = [
  "/images/hero/hero-3.jpg",
  "/images/hero/hero-2.jpg",
  "/images/hero/hero-4.jpg",
  "/images/hero/hero-1.jpg",
  "/images/hero/hero-5.jpg",
];

export const images = {
  hero: "/images/hero/hero-3.jpg",
  story: "/images/gallery/consult-1.jpg",
  history: "/images/gallery/outdoor-living-4.jpg",
  team: "/images/gallery/consult-2.jpg",
  services: "/images/gallery/paving-stone-2.jpg",
  diy: "/images/products/diy-sprinkler-systems.jpg",
  contractors: "/images/gallery/paving-stone-6.jpg",
  solutions: "/images/gallery/outdoor-living-1.jpg",
  products: "/images/products/outdoor-living.jpg",
  gallery: "/images/gallery/water-features-1.jpg",
  contact: "/images/hero/hero-2.jpg",
  cta: "/images/hero/hero-4.jpg",
};

export type Product = {
  slug: string;
  name: string;
  category: string;
  bestFor: string;
  brands: string;
  availability: string;
  highlight: string;
  cover: string;
  gallery: string[];
  body: string[];
};

export const products: Product[] = [
  {
    slug: "paving-stone",
    name: "Paving Stone",
    category: "Hardscapes",
    bestFor: "Patios, walkways & driveways",
    brands: "Belgard · Techo-Bloc · Barkman",
    availability: "Stocked in Regina",
    highlight: "Lifetime warranty",
    cover: "/images/products/paving-stone.jpg",
    gallery: [
      "/images/gallery/paving-stone-1.jpg",
      "/images/gallery/paving-stone-2.jpg",
      "/images/gallery/paving-stone-6.jpg",
      "/images/gallery/paving-stone-8.jpg",
      "/images/gallery/paving-stone-9.jpg",
      "/images/gallery/driveway-4.jpg",
    ],
    body: [
      "We are proud to be Regina's premier Belgard Authorized Dealer. Belgard is North America's largest hardscape manufacturer, providing a lifetime warranty and infinite colour and design choices. Our Belgard products are proudly manufactured in Western Canada by our partners at Oldcastle APG Canada West.",
      "We are also Regina's premier stocking Techo-Bloc Authorized Dealer. Manufactured in Ontario and Quebec, Techo-Bloc is the trend-setter of the hardscape industry — premium pavers, walls, steps, caps and edges on the cutting edge of quality and style.",
      "We have been a stocking Barkman Authorized Dealer since 2023, holding one of the largest inventories you'll find in Regina. Unique and beautiful pavers and slabs manufactured in Steinbach, Manitoba, from a company that has earned the trust of the prairies.",
      "Design flexibility. Paving stone allows you to create a truly custom project. We'll help you design your layout using different colours, patterns, accent bands, soldier courses and in-lays.",
      "Longevity. Properly installed paving stone will flex with our harsh freeze/thaw cycles, unlike poured concrete that simply cracks and flakes. Paving stone is manufactured to exponentially higher compressive strength characteristics than traditional, exposed or stamped concrete, so your project looks great for years — with a lifetime warranty to back it up.",
      "Accessories that make the difference. The stone is only one of the critical components of a beautiful, long lasting project. We'll make sure you get all the edging, haze-free polymeric sand, separation fabric and geogrid reinforcement you need to make your project bulletproof.",
    ],
  },
  {
    slug: "retaining-walls",
    name: "Retaining Walls",
    category: "Hardscapes",
    bestFor: "Grade changes, terraces & seat walls",
    brands: "Allan Block · Belgard · Techo-Bloc · Barkman",
    availability: "Stocked in Regina",
    highlight: "Engineering support",
    cover: "/images/products/retaining-walls.jpg",
    gallery: [
      "/images/gallery/retaining-walls-1.jpg",
      "/images/gallery/retaining-walls-2.jpg",
      "/images/gallery/retaining-walls-3.jpg",
      "/images/gallery/retaining-walls-6.jpg",
      "/images/gallery/retaining-walls-7.jpg",
      "/images/gallery/retaining-walls-8.jpg",
    ],
    body: [
      "Allan Block is the leader in the retaining wall market. Manufactured by our partners at Expocrete, it is our retaining wall block of choice. Allan Block provides unmatched design options, training and support, all at an extremely competitive price.",
      "If you're building a wall under 6' in height, all the information you need is in the Allan Block residential manual. Need a wall for a commercial setting or over 6' tall? Allan Block has you covered there too.",
      "Belgard, North America's largest hardscape manufacturer, brings a lifetime warranty and infinite colour and design choices to walls as well as pavers. Techo-Bloc offers a variety of contemporary and stylish wall options, and Barkman Concrete manufactures all kinds of different retaining wall and garden wall options.",
      "Endless design possibilities. With a variety of sizes, colours, styles and finishes to choose from, we've got something to fit every style and application. Reinforced retaining walls, curves, corners, steps, seat walls, double sided garden walls, or natural stone — we'll help you figure it all out.",
    ],
  },
  {
    slug: "natural-stone",
    name: "Natural Stone",
    category: "Hardscapes",
    bestFor: "Steps, flagstone, boulders & feature rock",
    brands: "Oakville Stone · Rundle · Ocean Pearl",
    availability: "Yard stock & crates",
    highlight: "Saskatchewan's widest selection",
    cover: "/images/products/natural-stone.jpg",
    gallery: [
      "/images/gallery/natural-stone-1.jpg",
      "/images/gallery/natural-stone-2.jpg",
      "/images/gallery/natural-stone-3.jpg",
      "/images/gallery/natural-stone-4.jpg",
      "/images/gallery/natural-stone-5.jpg",
      "/images/gallery/natural-stone-6.jpg",
    ],
    body: [
      "Saskatchewan's widest selection of decorative rock product. Oakville Stone is an imported dimensional natural stone line available in a variety of colours — pavers and stepping stones, steps and stair treads, fillers and curbs, wall caps, bar tops and pool coping.",
      "Armour Stone is great for creating natural stone walls. Units are approximately 15\" high, 3–4' long and weigh about 650 lbs each. You'll get about 25 sq ft of wall on a pallet.",
      "Moss Rock. From accents to centrepieces, gardeners and landscapers love the rugged texture of Weathered Moss Rockery. These one-of-a-kind limestone rocks are naturally porous and provide the perfect backdrop to any flowerbed. Sold in 4000 lb crates or individually, with 1–2 man size typically stocked.",
      "Rundle Rock is quarried right out of the Canadian Rocky Mountains and is available in a variety of sizes, shades and finishes — flagstone, ledgestone, irregular boulders, stackable boulders, steps, slabs and crush. Montana Rainbow Rock is the most vibrant, colourful river rock you'll find, available in three sizes.",
      "Featherock landscaping boulders are the perfect natural, lightweight material for ponds and waterfalls, retaining walls and rock gardens. They can be drilled and carved easily for custom projects, and at a fraction of the weight of other materials of the same size they are incredibly easy to work with.",
      "Ocean Pearl is a blue-ish grey with white veins — truly unique and stunning — available as boulders, flagstone, stepping stones, slabs, steps, wall stone and gurglers. We also stock quartzite flagstone in Sunset Silver and Mesquite Charcoal, sparkling Mica feature boulders in black and red, and polished Mexican Beach Pebbles in 40 lb bags.",
    ],
  },
  {
    slug: "outdoor-living",
    name: "Outdoor Living",
    category: "Hardscapes",
    bestFor: "Kitchens, fireplaces & fire pits",
    brands: "Belgard · Techo-Bloc",
    availability: "Order & stock",
    highlight: "Built from the same systems",
    cover: "/images/products/outdoor-living.jpg",
    gallery: [
      "/images/gallery/outdoor-living-1.jpg",
      "/images/gallery/outdoor-living-2.jpg",
      "/images/gallery/outdoor-living-3.jpg",
      "/images/gallery/outdoor-living-5.jpg",
      "/images/gallery/outdoor-living-6.jpg",
      "/images/gallery/outdoor-living-7.jpg",
    ],
    body: [
      "The same hardscape systems we stock for patios and walls build the rest of the yard too — outdoor kitchens, fireplaces and fire pits, seat walls, steps, pillars and columns, all from Belgard and Techo-Bloc.",
      "Combine the right elements and one paver system takes you in endless directions: a patio that carries the table, a wall that becomes the seating, a fireplace that keeps the evenings going into September.",
      "Come in with pictures and rough measurements and we'll help you work out the layout, the material list and the accessories — edging, polymeric sand, fabric and reinforcement — so the finished space holds up to prairie winters.",
    ],
  },
  {
    slug: "diy-sprinkler-systems",
    name: "DIY Sprinkler Systems",
    category: "Irrigation",
    bestFor: "Underground lawn & garden irrigation",
    brands: "Hydro-Rain · K-Rain · Blu-Lock",
    availability: "Free design & quote",
    highlight: "Shipped Canada-wide",
    cover: "/images/products/diy-sprinkler-systems.jpg",
    gallery: [
      "/images/gallery/sprinklers-1.jpg",
      "/images/gallery/sprinklers-3.jpg",
      "/images/gallery/sprinklers-4.jpg",
      "/images/gallery/sprinklers-2.jpg",
    ],
    body: [
      "Professionally designed sprinkler systems you can install yourself — even if you don't know what you need, where it goes, or how it works.",
      "Here's how it works. Fill out the form to request your free, no obligation sprinkler system quote. Within minutes you'll receive an email explaining exactly how to measure your yard and put together the information needed to create your design. Upload your plan and yard pictures using our uploader tool, and our team of professionals will design your system and provide you with a quote.",
      "If the quote sounds reasonable and you agree to purchase the system, we'll package everything up complete with professional design and instructions. In the Regina area you can pick your system up at our shop, or have us ship it to you anywhere in Canada or the United States.",
      "Blu-Lock makes it easy. Sure, we've got the regular black pipe you're used to — but why wouldn't you want your system installed faster and for less money? Blu-Lock is a high-density polyethylene pipe that uses push-and-go fittings that don't require any glue, clamps or tightening. Just push them together and go.",
      "Control your sprinklers from your phone. The Hydro-Rain HRC 400 B-hyve WiFi controller is the leading WiFi based sprinkler controller on the market. Easy to use and feature rich, this is our go-to controller at The Rusty Shovel. WeatherSense technology accesses real-time local weather and soil data to make sure lawns and gardens get exactly the water they need.",
      "We carry all the major irrigation brands at our store, so we get to create your system using side-by-side comparisons to offer the best performance for your dollar. Two of the primary brands you'll see in our systems are Hydro-Rain and K-Rain — two smaller, innovative manufacturers of quality product.",
    ],
  },
  {
    slug: "artificial-turf",
    name: "Artificial Turf",
    category: "Turf & Surfacing",
    bestFor: "Lawns, pet areas & putting greens",
    brands: "Bella Turf",
    availability: "Rolls & pre-cut kits",
    highlight: "Premier Regina dealer",
    cover: "/images/products/artificial-turf.jpg",
    gallery: [
      "/images/gallery/turf-1.jpg",
      "/images/gallery/turf-2.jpg",
      "/images/gallery/turf-3.jpg",
      "/images/gallery/turf-4.jpg",
      "/images/gallery/turf-6.jpg",
      "/images/gallery/turf-8.jpg",
    ],
    body: [
      "We are proud to be your premier Regina Bella Turf dealer. Bella Turf is the leader in artificial grass in Canada, offering the best blade technology on the market. What does that mean for you? A better looking, longer lasting lawn.",
      "The blade makes the difference. When it comes to performance, the shape of the yarn is a key factor in selecting a product to suit your needs. Bella Turf offers WaveBlade, U-Shape and Softblade artificial turf — these keep a cooler surface temperature with less shine, withstand more foot traffic, and are proven to be significantly stronger than flat yarn grasses. Shaped yarns provide a beautiful aesthetic with unmatched performance; a flat yarn is used mainly for aesthetics or very low traffic areas.",
      "Putting green kits. A putting green in your own backyard? Sign me up. Our pre-cut kits make it easy to install your own backyard putting green — and if you're looking for something more custom, we can help you with that too.",
      "Pet turf. None of our artificial turf or the backing will absorb moisture and odours from urine. You'll just want to make sure you're using the proper infill — PureZeo or Envirofill — and you'll be all set. If you're looking for a little extra help, our Paw Pro turf is a pet specific grass with a more permeable antimicrobial backing.",
      "Accessories. Infill, seam tape, glue, spikes — we've got you covered for everything you'll need to complete your artificial turf project, plus a full set of installation videos to walk you through it.",
    ],
  },
  {
    slug: "water-features",
    name: "Water Features",
    category: "Water & Light",
    bestFor: "Ponds, waterfalls & fountains",
    brands: "Aquascape",
    availability: "Kits & components",
    highlight: "Saskatchewan distributor",
    cover: "/images/products/water-features.jpg",
    gallery: [
      "/images/gallery/water-features-1.jpg",
      "/images/gallery/water-features-2.jpg",
      "/images/gallery/water-features-4.jpg",
      "/images/gallery/water-features-5.jpg",
      "/images/gallery/water-features-6.jpg",
      "/images/gallery/water-features-8.jpg",
    ],
    body: [
      "We are proud to be your Saskatchewan Aquascape Authorized Distributor. Aquascape is North America's leading water feature manufacturer, providing professional grade materials for ponds, pondless waterfalls, fountainscapes, lighting and more.",
      "Ponds. Nothing matches the truly incredible experience of having an ecosystem pond in your backyard. A beautiful waterfall spilling into a crystal clear pond full of fish and aquatic plants can be yours to enjoy right outside your back door.",
      "Pondless waterfalls. Want the sights and sounds of running water but without the pond? Our pondless waterfall option is your ticket.",
      "Fountainscapes. Have a smaller space or budget but still want to add water to your landscape? Fountainscapes are a perfect option. They can still be built permanently into the landscape in a low-maintenance way, but fit into a smaller footprint.",
    ],
  },
  {
    slug: "landscape-lighting",
    name: "Landscape Lighting",
    category: "Water & Light",
    bestFor: "Path, accent & hardscape lighting",
    brands: "Alliance · Kichler",
    availability: "Fixtures & transformers",
    highlight: "Free 48-hour demo",
    cover: "/images/products/landscape-lighting.jpg",
    gallery: [
      "/images/gallery/lighting-1.jpg",
      "/images/gallery/lighting-2.jpg",
      "/images/gallery/lighting-3.jpg",
      "/images/gallery/lighting-4.jpg",
    ],
    body: [
      "Alliance Outdoor Lighting is our go-to for brass and Bluetooth fixtures. Alliance leads the way in affordable, app-controlled BT fixtures. Their BT line creates a Bluetooth mesh network that can be controlled from an app on your phone or tablet, allowing for zoning, colour changing, dimming, remote control and scheduling.",
      "We also love a number of their innovative fixtures — tape light, louvered step lights, in-ground lights, hardscape lights and sconces. Their affordable line of professional transformers allows for traditional photocell control or more custom options from their app-based IT transformers.",
      "Kichler is one of the world's top manufacturers of quality low-voltage landscape lighting fixtures. As your Saskatchewan Kichler landscape lighting distributor and specialist, we stock a wide selection of the Kichler line. Their integrated LED accent and path lights carry a 15-year warranty with some of the best photometrics in the business — crisp, beautiful light you won't have to worry about replacing any time soon.",
      "Free 48-hour lighting demo. We'd like to show you what landscape lighting is all about and the stunning impact it can have on your outdoor space. We'll set up about 4–6 fixtures at your place so you can experience what it's like for a couple of days — you can even play with the positioning over a couple of nights to see what looks best where.",
    ],
  },
  {
    slug: "ground-cover",
    name: "Ground Cover",
    category: "Ground Cover",
    bestFor: "Beds, borders & mulching",
    brands: "Shercom · Rundle · SRW",
    availability: "Bags & totes",
    highlight: "Delivered to your door",
    cover: "/images/products/ground-cover.jpg",
    gallery: [
      "/images/gallery/ground-cover-5.jpg",
      "/images/gallery/ground-cover-1.jpg",
      "/images/gallery/ground-cover-3.jpg",
      "/images/gallery/ground-cover-6.jpg",
      "/images/gallery/ground-cover-2.jpg",
      "/images/gallery/ground-cover-4.jpg",
    ],
    body: [
      "Shercom rubber mulch is a beautiful way to finish your landscaping while helping the environment. Made from recycled tires, it comes in four vibrant colours — red, black, grey and brown — and is sold in small 20 and 35 lb bags or in large 2000 lb totes.",
      "Crushed Rundle Rock is quarried right out of the Canadian Rocky Mountains and is our most popular ground cover material. Available in 40mm and 20mm sizes and sold in approximately 3000 lb totes, it's easy to shovel and stunning to look at.",
      'Montana Rainbow Rock is the most vibrant, colourful river rock you\'ll find, available in three sizes — 1 1/2", 2–3" and oversize.',
      "Landscape fabric. No matter what you're putting down, you'll want to put down a good quality landscape fabric first. From heavy duty to budget friendly, we've got a wide selection of widths and roll sizes in stock, along with the 6\" staples you'll need to secure it in place.",
    ],
  },
  {
    slug: "recycled-rubber",
    name: "Recycled Rubber",
    category: "Turf & Surfacing",
    bestFor: "Play areas, splash pads & traffic",
    brands: "Shercom Industries",
    availability: "Stocked in Regina",
    highlight: "Premier stocking dealer",
    cover: "/images/products/recycled-rubber.jpg",
    gallery: [
      "/images/gallery/rubber-2.jpg",
      "/images/gallery/rubber-3.jpg",
      "/images/gallery/rubber-4.jpg",
      "/images/gallery/rubber-5.jpg",
      "/images/gallery/rubber-6.jpg",
    ],
    body: [
      "We are Regina's premier stocking Shercom dealer. On the landscape side that means rubber mulch, Eco Edge, Signature rubber tiles, splash pads and artificial turf infill.",
      "Product spotlight — rubber mulch. Made from recycled tires, rubber mulch comes in four vibrant colours: red, black, grey and brown. It is sold in small 20 and 35 lb bags or in large 2000 lb totes. Tell us your measurements and we'll work out how much you need and what it will cost.",
      "Traffic and multi-purpose products. Parking curbs, speed bumps, multi-purpose mats, curb ramps, threshold ramps, rooftop walkway pads and arena crumb — all made in Saskatchewan from recycled Canadian tires.",
    ],
  },
  {
    slug: "shade-privacy",
    name: "Shade & Privacy",
    category: "Shade & Structures",
    bestFor: "Pergolas, screens & sails",
    brands: "Nesling",
    availability: "Stocked & special order",
    highlight: "Saskatchewan dealer",
    cover: "/images/products/shade-privacy.jpg",
    gallery: [
      "/images/gallery/shade-1.jpg",
      "/images/gallery/shade-2.jpg",
      "/images/gallery/shade-3.jpg",
      "/images/gallery/shade-4.jpg",
      "/images/gallery/shade-5.jpg",
      "/images/gallery/shade-6.jpg",
    ],
    body: [
      "Nesling is a Dutch company that has been manufacturing shade canopies since 2005. They've now expanded their line to include shade sails, harmonica shades, outdoor roller blinds, pergola kit hardware and umbrellas. As a stocking Saskatchewan Nesling dealer, we can help you design and install your project — whether you're looking for shade, privacy, or both.",
      "Harmonica shades and pergola kits. Pergolas can be extremely expensive, which would be fine if they actually provided the amount of shade people are after. With Nesling it's easy to frame up a pergola with minimal lumber or carpentry skills, then add a retractable harmonica shade and you're all set for summer. Pergola hardware is compatible with 4x4 lumber — cedar, pressure treated or whatever you fancy.",
      "Roller blinds provide privacy and shade both. They work great as a retractable privacy screen on your deck or as an addition to your pergola kit.",
      "Shade sails. Need to get creative with your shade? Shade sails can attach to most existing structures, trees or new posts. Angle them to best suit your sunlight exposure and wind directions.",
    ],
  },
  {
    slug: "compact-equipment",
    name: "Compact Equipment",
    category: "Equipment & Tools",
    bestFor: "Access, hauling & compaction",
    brands: "PowerPac · Weber MT",
    availability: "Sales, rentals & parts",
    highlight: "Saskatchewan dealer",
    cover: "/images/products/compact-equipment.jpg",
    gallery: [
      "/images/gallery/equipment-1.jpg",
      "/images/gallery/equipment-2.jpg",
      "/images/gallery/equipment-3.jpg",
      "/images/gallery/equipment-4.jpg",
      "/images/gallery/equipment-5.jpg",
      "/images/gallery/equipment-6.jpg",
    ],
    body: [
      "We are the Saskatchewan dealer of PowerPac compact track equipment and Weber MT compaction equipment. Compact equipment for unlimited access — sales, rentals and parts. Call us at 306-757-2227 to book your demo.",
      "PowerPac from PMI Equipment. Available products include multi loaders, track dumpers, self loaders and power brooms — machines small enough to get through a gate and strong enough to move the day's material.",
      "Weber MT compaction from Great North Hardscape Solutions. We've partnered with Great North as their Saskatchewan dealer of top of the line hardscape compaction equipment: paver rollers, plate compactors and rammers. Sales, rentals and parts available.",
    ],
  },
];

export const categories = [
  {
    name: "Hardscapes",
    blurb:
      "Paving stone, retaining walls, natural stone and outdoor living — the paver, wall and stone systems that give a yard its bones.",
    count: 4,
    image: "/images/products/paving-stone.jpg",
  },
  {
    name: "Irrigation",
    blurb:
      "Professionally designed underground sprinkler systems you install yourself, built from the brands we compare side by side every day.",
    count: 1,
    image: "/images/products/diy-sprinkler-systems.jpg",
  },
  {
    name: "Water & Light",
    blurb:
      "Aquascape ponds, pondless waterfalls and fountainscapes, plus low-voltage Alliance and Kichler lighting to keep the yard going after dark.",
    count: 2,
    image: "/images/products/water-features.jpg",
  },
  {
    name: "Turf & Surfacing",
    blurb:
      "Bella Turf artificial grass, putting green kits, pet turf and Shercom recycled rubber surfacing for play areas and splash pads.",
    count: 2,
    image: "/images/products/artificial-turf.jpg",
  },
  {
    name: "Ground Cover",
    blurb:
      "Crushed Rundle, Rainbow Rock, rubber mulch and landscape fabric — the finishing layer, in bags or 3000 lb totes.",
    count: 1,
    image: "/images/products/ground-cover.jpg",
  },
  {
    name: "Shade & Structures",
    blurb:
      "Nesling harmonica shades, pergola kit hardware, roller blinds and shade sails for shade, privacy, or both at once.",
    count: 1,
    image: "/images/products/shade-privacy.jpg",
  },
  {
    name: "Equipment & Tools",
    blurb:
      "PowerPac compact track machines and Weber MT compaction gear — sales, rentals and parts, plus the hand tools to finish the job.",
    count: 1,
    image: "/images/products/compact-equipment.jpg",
  },
];

export const gallery = [
  // Hardscapes — paving stone
  {
    src: "/images/gallery/paving-stone-1.jpg",
    title: "Mega-Libre walkway",
    detail: "Belgard paving stone",
    category: "Hardscapes",
  },
  {
    src: "/images/gallery/paving-stone-2.jpg",
    title: "Lafitt Grana slab patio and steps",
    detail: "Belgard paving stone",
    category: "Hardscapes",
  },
  {
    src: "/images/gallery/paving-stone-3.jpg",
    title: "Backyard paver patio",
    detail: "Paving stone",
    category: "Hardscapes",
  },
  {
    src: "/images/gallery/paving-stone-4.jpg",
    title: "River Rock driveway",
    detail: "Belgard paving stone",
    category: "Hardscapes",
  },
  {
    src: "/images/gallery/paving-stone-5.jpg",
    title: "River Rock walkway",
    detail: "Belgard paving stone",
    category: "Hardscapes",
  },
  {
    src: "/images/gallery/paving-stone-6.jpg",
    title: "Mega-Libre with Artisan Stone",
    detail: "Belgard paving stone",
    category: "Hardscapes",
  },
  {
    src: "/images/gallery/paving-stone-7.jpg",
    title: "Walkway into the side yard",
    detail: "Belgard paving stone",
    category: "Hardscapes",
  },
  {
    src: "/images/gallery/paving-stone-8.jpg",
    title: "Paver patio and border course",
    detail: "Expocrete paving stone",
    category: "Hardscapes",
  },
  {
    src: "/images/gallery/paving-stone-9.jpg",
    title: "Lafitt Grana slab",
    detail: "Belgard paving stone",
    category: "Hardscapes",
  },
  {
    src: "/images/gallery/driveway-1.jpg",
    title: "River Rock driveway",
    detail: "Belgard paving stone",
    category: "Hardscapes",
  },
  {
    src: "/images/gallery/driveway-2.jpg",
    title: "Driveway with soldier course",
    detail: "Belgard paving stone",
    category: "Hardscapes",
  },
  {
    src: "/images/gallery/driveway-3.jpg",
    title: "Driveway and front walk",
    detail: "Belgard paving stone",
    category: "Hardscapes",
  },
  {
    src: "/images/gallery/driveway-4.jpg",
    title: "Mega-Bergerac driveway",
    detail: "Belgard paving stone",
    category: "Hardscapes",
  },
  // Hardscapes — walls
  {
    src: "/images/gallery/retaining-walls-1.jpg",
    title: "Block retaining wall",
    detail: "Allan Block",
    category: "Hardscapes",
  },
  {
    src: "/images/gallery/retaining-walls-2.jpg",
    title: "Terraced garden wall",
    detail: "Allan Block",
    category: "Hardscapes",
  },
  {
    src: "/images/gallery/retaining-walls-3.jpg",
    title: "Wall build in progress",
    detail: "Retaining walls",
    category: "Hardscapes",
  },
  {
    src: "/images/gallery/retaining-walls-4.jpg",
    title: "Curved wall and steps",
    detail: "Retaining walls",
    category: "Hardscapes",
  },
  {
    src: "/images/gallery/retaining-walls-5.jpg",
    title: "Seat wall and patio",
    detail: "Retaining walls",
    category: "Hardscapes",
  },
  {
    src: "/images/gallery/retaining-walls-6.jpg",
    title: "Abbey Blend wall",
    detail: "Allan Block",
    category: "Hardscapes",
  },
  {
    src: "/images/gallery/retaining-walls-7.jpg",
    title: "Terraced front yard",
    detail: "Retaining walls",
    category: "Hardscapes",
  },
  {
    src: "/images/gallery/retaining-walls-8.jpg",
    title: "Front yard wall and walk",
    detail: "Retaining walls",
    category: "Hardscapes",
  },
  // Hardscapes — natural stone
  {
    src: "/images/gallery/natural-stone-1.jpg",
    title: "Armour stone wall",
    detail: "Armour stone",
    category: "Hardscapes",
  },
  {
    src: "/images/gallery/natural-stone-2.jpg",
    title: "Rundle stackable boulders",
    detail: "Rundle Rock",
    category: "Hardscapes",
  },
  {
    src: "/images/gallery/natural-stone-3.jpg",
    title: "Jet Black steps",
    detail: "Oakville Stone",
    category: "Hardscapes",
  },
  {
    src: "/images/gallery/natural-stone-4.jpg",
    title: "Weathered moss rockery",
    detail: "Moss Rock",
    category: "Hardscapes",
  },
  {
    src: "/images/gallery/natural-stone-5.jpg",
    title: "Featherock boulders",
    detail: "Featherock",
    category: "Hardscapes",
  },
  {
    src: "/images/gallery/natural-stone-6.jpg",
    title: "Ocean Pearl boulders",
    detail: "Ocean Pearl",
    category: "Hardscapes",
  },
  {
    src: "/images/gallery/natural-stone-7.jpg",
    title: "Boulders and bed edging",
    detail: "Natural stone",
    category: "Hardscapes",
  },
  {
    src: "/images/gallery/natural-stone-8.jpg",
    title: "Rock garden feature",
    detail: "Natural stone",
    category: "Hardscapes",
  },
  {
    src: "/images/gallery/natural-stone-9.jpg",
    title: "Stone steps into the garden",
    detail: "Natural stone",
    category: "Hardscapes",
  },
  {
    src: "/images/gallery/natural-stone-10.jpg",
    title: "Mica feature boulders",
    detail: "Mica Stone",
    category: "Hardscapes",
  },
  {
    src: "/images/gallery/natural-stone-11.jpg",
    title: "Armour stone in the yard",
    detail: "Armour stone",
    category: "Hardscapes",
  },
  {
    src: "/images/gallery/natural-stone-12.jpg",
    title: "Stepping stones",
    detail: "Natural stone",
    category: "Hardscapes",
  },
  // Hardscapes — outdoor living
  {
    src: "/images/gallery/outdoor-living-1.jpg",
    title: "Waterfall beside the patio",
    detail: "Outdoor living",
    category: "Hardscapes",
  },
  {
    src: "/images/gallery/outdoor-living-2.jpg",
    title: "Fire feature and seating",
    detail: "Outdoor living",
    category: "Hardscapes",
  },
  {
    src: "/images/gallery/outdoor-living-3.jpg",
    title: "Mega-Bergerac patio with Weston wall",
    detail: "Belgard outdoor living",
    category: "Hardscapes",
  },
  {
    src: "/images/gallery/outdoor-living-5.jpg",
    title: "Mega-Arbel with Celtik wall",
    detail: "Belgard outdoor living",
    category: "Hardscapes",
  },
  {
    src: "/images/gallery/outdoor-living-6.jpg",
    title: "Patio set into the planting",
    detail: "Outdoor living",
    category: "Hardscapes",
  },
  {
    src: "/images/gallery/outdoor-living-7.jpg",
    title: "Steps down to the yard",
    detail: "Outdoor living",
    category: "Hardscapes",
  },
  // Irrigation
  {
    src: "/images/gallery/sprinklers-1.jpg",
    title: "Zone running at dusk",
    detail: "DIY sprinkler systems",
    category: "Irrigation",
  },
  {
    src: "/images/gallery/sprinklers-2.jpg",
    title: "Blu-Lock push-and-go elbow",
    detail: "Blu-Lock pipe & fittings",
    category: "Irrigation",
  },
  {
    src: "/images/gallery/sprinklers-3.jpg",
    title: "Watered lawn and beds",
    detail: "DIY sprinkler systems",
    category: "Irrigation",
  },
  {
    src: "/images/gallery/sprinklers-4.jpg",
    title: "Spray head in the border",
    detail: "DIY sprinkler systems",
    category: "Irrigation",
  },
  // Water & Light
  {
    src: "/images/gallery/water-features-1.jpg",
    title: "Ecosystem pond",
    detail: "Aquascape",
    category: "Water & Light",
  },
  {
    src: "/images/gallery/water-features-2.jpg",
    title: "Pond edge and planting",
    detail: "Aquascape",
    category: "Water & Light",
  },
  {
    src: "/images/gallery/water-features-3.jpg",
    title: "Backyard pond build",
    detail: "Aquascape",
    category: "Water & Light",
  },
  {
    src: "/images/gallery/water-features-4.jpg",
    title: "Waterfall into the pond",
    detail: "Aquascape",
    category: "Water & Light",
  },
  {
    src: "/images/gallery/water-features-5.jpg",
    title: "Stacked stone waterfall",
    detail: "Aquascape",
    category: "Water & Light",
  },
  {
    src: "/images/gallery/water-features-6.jpg",
    title: "Pond lit for the evening",
    detail: "Aquascape",
    category: "Water & Light",
  },
  {
    src: "/images/gallery/water-features-7.jpg",
    title: "Decorative water feature",
    detail: "Aquascape",
    category: "Water & Light",
  },
  {
    src: "/images/gallery/water-features-8.jpg",
    title: "Patio fountain bowl",
    detail: "Fountainscapes",
    category: "Water & Light",
  },
  {
    src: "/images/gallery/water-features-9.jpg",
    title: "Small pondless waterfall",
    detail: "Aquascape",
    category: "Water & Light",
  },
  {
    src: "/images/gallery/water-features-10.jpg",
    title: "An afternoon at the pond",
    detail: "Aquascape",
    category: "Water & Light",
  },
  {
    src: "/images/gallery/shop-2.jpg",
    title: "Spillway bowl in a wall",
    detail: "Fountainscapes",
    category: "Water & Light",
  },
  {
    src: "/images/gallery/lighting-1.jpg",
    title: "Patio lighting",
    detail: "Kichler",
    category: "Water & Light",
  },
  {
    src: "/images/gallery/lighting-2.jpg",
    title: "LED accent lighting",
    detail: "Kichler",
    category: "Water & Light",
  },
  {
    src: "/images/gallery/lighting-3.jpg",
    title: "Path and step lights",
    detail: "Kichler",
    category: "Water & Light",
  },
  {
    src: "/images/gallery/lighting-4.jpg",
    title: "Backyard after dark",
    detail: "Landscape lighting",
    category: "Water & Light",
  },
  // Turf & Surfacing
  {
    src: "/images/gallery/turf-1.jpg",
    title: "Artificial lawn",
    detail: "Bella Turf",
    category: "Turf & Surfacing",
  },
  {
    src: "/images/gallery/turf-2.jpg",
    title: "Turf up to the patio edge",
    detail: "Bella Turf",
    category: "Turf & Surfacing",
  },
  {
    src: "/images/gallery/turf-3.jpg",
    title: "Pet turf",
    detail: "Paw Pro",
    category: "Turf & Surfacing",
  },
  {
    src: "/images/gallery/turf-4.jpg",
    title: "Backyard putting green",
    detail: "Putting green kits",
    category: "Turf & Surfacing",
  },
  {
    src: "/images/gallery/turf-5.jpg",
    title: "Green with fringe cut",
    detail: "Putting green kits",
    category: "Turf & Surfacing",
  },
  {
    src: "/images/gallery/turf-6.jpg",
    title: "DIY putting green",
    detail: "Putting green kits",
    category: "Turf & Surfacing",
  },
  {
    src: "/images/gallery/turf-7.jpg",
    title: "Turf lawn and border",
    detail: "Bella Turf",
    category: "Turf & Surfacing",
  },
  {
    src: "/images/gallery/turf-8.jpg",
    title: "Putting green and chipping area",
    detail: "Putting green kits",
    category: "Turf & Surfacing",
  },
  {
    src: "/images/gallery/turf-9.jpg",
    title: "Green cut into the yard",
    detail: "Putting green kits",
    category: "Turf & Surfacing",
  },
  {
    src: "/images/gallery/rubber-2.jpg",
    title: "Eco Edge",
    detail: "Shercom Industries",
    category: "Turf & Surfacing",
  },
  {
    src: "/images/gallery/rubber-3.jpg",
    title: "Splash pads",
    detail: "Shercom Industries",
    category: "Turf & Surfacing",
  },
  {
    src: "/images/gallery/rubber-4.jpg",
    title: "Signature rubber tiles",
    detail: "Shercom Industries",
    category: "Turf & Surfacing",
  },
  {
    src: "/images/gallery/rubber-5.jpg",
    title: "Artificial turf infill",
    detail: "Shercom Industries",
    category: "Turf & Surfacing",
  },
  {
    src: "/images/gallery/rubber-6.jpg",
    title: "Grey signature tile",
    detail: "Shercom Industries",
    category: "Turf & Surfacing",
  },
  // Ground Cover
  {
    src: "/images/gallery/ground-cover-1.jpg",
    title: "Crushed Rundle bed",
    detail: "Ground cover",
    category: "Ground Cover",
  },
  {
    src: "/images/gallery/ground-cover-2.jpg",
    title: "Rock mulch and edging",
    detail: "Ground cover",
    category: "Ground Cover",
  },
  {
    src: "/images/gallery/ground-cover-3.jpg",
    title: "Rainbow Rock",
    detail: "Montana river rock",
    category: "Ground Cover",
  },
  {
    src: "/images/gallery/ground-cover-4.jpg",
    title: "Fabric staples",
    detail: "Landscape fabric",
    category: "Ground Cover",
  },
  {
    src: "/images/gallery/ground-cover-5.jpg",
    title: "Crushed Rundle, 40mm",
    detail: "Ground cover",
    category: "Ground Cover",
  },
  {
    src: "/images/gallery/ground-cover-6.jpg",
    title: "Mexican beach pebbles",
    detail: "Ground cover",
    category: "Ground Cover",
  },
  // Shade & Structures
  {
    src: "/images/gallery/shade-1.jpg",
    title: "Harmonica shade",
    detail: "Nesling",
    category: "Shade & Structures",
  },
  {
    src: "/images/gallery/shade-2.jpg",
    title: "Retracted harmonica shade",
    detail: "Nesling",
    category: "Shade & Structures",
  },
  {
    src: "/images/gallery/shade-3.jpg",
    title: "Shade over the deck",
    detail: "Nesling",
    category: "Shade & Structures",
  },
  {
    src: "/images/gallery/shade-4.jpg",
    title: "Harmonica shade with roller blinds",
    detail: "Nesling",
    category: "Shade & Structures",
  },
  {
    src: "/images/gallery/shade-5.jpg",
    title: "Triangle shade sail",
    detail: "Nesling",
    category: "Shade & Structures",
  },
  {
    src: "/images/gallery/shade-6.jpg",
    title: "Shade sails over the yard",
    detail: "Nesling",
    category: "Shade & Structures",
  },
  // Equipment & Tools
  {
    src: "/images/gallery/equipment-1.jpg",
    title: "ML300 multi loader",
    detail: "PowerPac",
    category: "Equipment & Tools",
  },
  {
    src: "/images/gallery/equipment-2.jpg",
    title: "ML350 with bucket attachment",
    detail: "PowerPac",
    category: "Equipment & Tools",
  },
  {
    src: "/images/gallery/equipment-3.jpg",
    title: "RC550 track dumper",
    detail: "PowerPac",
    category: "Equipment & Tools",
  },
  {
    src: "/images/gallery/equipment-4.jpg",
    title: "RC800 track dumper",
    detail: "PowerPac",
    category: "Equipment & Tools",
  },
  {
    src: "/images/gallery/equipment-5.jpg",
    title: "VPR 450 paver roller",
    detail: "Weber MT",
    category: "Equipment & Tools",
  },
  {
    src: "/images/gallery/equipment-6.jpg",
    title: "Compaction rammer",
    detail: "Weber MT",
    category: "Equipment & Tools",
  },
];

/** Store, pickup and delivery reach — as published on the Location & Hours page. */
export const deliveryZones = [
  {
    zone: "Regina",
    entries: [
      { note: "Showroom & yard", name: "A-4850 Victoria Ave E, Regina, SK" },
      { note: "Pickup", name: "Load out at the shop during showroom hours" },
      { note: "Delivery", name: "Landscaping delivered right to your door" },
      { note: "On site", name: "Complimentary Project Consult for Regina area homeowners" },
    ],
  },
  {
    zone: "Southern Saskatchewan",
    entries: [
      { note: "Delivered", name: "Moose Jaw" },
      { note: "Delivered", name: "Weyburn" },
      { note: "Delivered", name: "Estevan" },
      { note: "Delivered", name: "All the communities in between" },
    ],
  },
  {
    zone: "Across the province",
    entries: [
      { note: "Shipped", name: "DIY sprinkler packages for Saskatoon and area" },
      { note: "Dealer", name: "Saskatchewan Aquascape, Nesling, PowerPac and Weber MT dealer" },
    ],
  },
  {
    zone: "Canada & the United States",
    entries: [
      { note: "Shipped", name: "Professionally designed DIY sprinkler systems, shipped anywhere" },
    ],
  },
];

/** Showroom hours, as posted on the Location & Hours page. */
export const hours = [
  {
    season: "Summer season showroom hours",
    note: "Mid-April through August",
    rows: [
      { days: "Monday – Friday", time: "8:00 – 5:00" },
      { days: "Saturday", time: "9:00 – 4:00" },
      { days: "Sunday & statutory holidays", time: "Closed" },
    ],
  },
  {
    season: "September / October",
    note: "Shoulder season",
    rows: [{ days: "Monday – Friday", time: "8:00 – 5:00" }],
  },
  {
    season: "Winter hours",
    note: "November through mid-April",
    rows: [
      { days: "Monday – Friday", time: "9:00 – 4:00" },
      { days: "Last week of December & first week of January", time: "Closed" },
    ],
  },
];

/** Everything on the shelves, grouped the way the shop is laid out. */
export const productList = [
  {
    title: "PAVING STONE",
    rows: [
      { name: "Belgard pavers and slabs", meta: ["Belgard", "Lifetime warranty"] },
      { name: "Techo-Bloc pavers, steps, caps and edges", meta: ["Techo-Bloc"] },
      { name: "Barkman pavers and slabs", meta: ["Barkman", "Stocking dealer since 2023"] },
      { name: "Permeable paving stone", meta: ["Belgard"] },
      { name: "Steps, treads and risers", meta: ["Belgard", "Techo-Bloc"] },
      { name: "Wall caps and coping", meta: ["Belgard", "Techo-Bloc", "Barkman"] },
      { name: "Paver edging and border options", meta: ["Belgard"] },
      { name: "Haze-free polymeric sand", meta: ["Techniseal"] },
      { name: "Separation fabric and geogrid reinforcement", meta: ["SRW"] },
    ],
  },
  {
    title: "RETAINING & GARDEN WALLS",
    rows: [
      { name: "Allan Block retaining wall block", meta: ["Allan Block", "Expocrete"] },
      { name: "Reinforced and commercial wall systems", meta: ["Allan Block"] },
      { name: "Belgard wall block", meta: ["Belgard"] },
      { name: "Techo-Bloc wall collections", meta: ["Techo-Bloc"] },
      { name: "Barkman garden and retaining walls", meta: ["Barkman"] },
      { name: "Double sided garden wall", meta: ["Barkman"] },
      { name: "Seat wall, corner and step units", meta: ["Belgard", "Techo-Bloc"] },
      { name: "Geogrid and wall adhesive", meta: ["SRW"] },
    ],
  },
  {
    title: "NATURAL STONE",
    rows: [
      { name: "Oakville Stone pavers and stepping stones", meta: ["Oakville Stone"] },
      { name: "Oakville steps, stair treads and pool coping", meta: ["Oakville Stone"] },
      { name: "Armour stone", meta: ["~650 lbs per unit", "25 sq ft of wall per pallet"] },
      { name: "Weathered moss rockery", meta: ["4000 lb crates or individually"] },
      { name: "Rundle rock flagstone and ledgestone", meta: ["Canadian Rockies"] },
      { name: "Rundle boulders, steps and slabs", meta: ["Canadian Rockies"] },
      { name: "Montana Rainbow Rock", meta: ['1 1/2"', '2–3"', "Oversize"] },
      { name: "Featherock lightweight boulders", meta: ["Ponds", "Rock gardens"] },
      {
        name: "Ocean Pearl boulders, flagstone and gurglers",
        meta: ["Blue-grey with white veins"],
      },
      { name: "Quartzite flagstone", meta: ["Sunset Silver", "Mesquite Charcoal"] },
      { name: "Mica feature boulders", meta: ["Black", "Red"] },
      { name: "Mexican beach pebbles", meta: ["40 lb bags", "Black", "Tan"] },
    ],
  },
  {
    title: "OUTDOOR LIVING",
    rows: [
      { name: "Outdoor kitchen and island kits", meta: ["Belgard"] },
      { name: "Fireplaces and fire pit kits", meta: ["Belgard", "Techo-Bloc"] },
      { name: "Pillars and columns", meta: ["Belgard"] },
      { name: "Seat walls and bench units", meta: ["Belgard", "Techo-Bloc"] },
      { name: "Hardscape lighting for walls and steps", meta: ["Alliance"] },
    ],
  },
  {
    title: "IRRIGATION & SPRINKLERS",
    rows: [
      { name: "Complete DIY sprinkler system packages", meta: ["Designed free", "Shipped"] },
      { name: "Blu-Lock HDPE pipe", meta: ["Push-and-go", "No glue or clamps"] },
      { name: "Blu-Lock fittings", meta: ["Hydro-Rain"] },
      { name: "Poly pipe and Turnseal fittings", meta: ["Traditional systems"] },
      { name: "HRC 400 B-hyve WiFi controller", meta: ["Hydro-Rain", "8 & 16 station"] },
      { name: "Conventional controllers and timers", meta: ["Hydro-Rain", "K-Rain"] },
      { name: "Rotors and spray heads", meta: ["Hydro-Rain", "K-Rain"] },
      { name: "Nozzles and adjustable arcs", meta: ["Hydro-Rain", "K-Rain"] },
      { name: "Valves, manifolds and valve boxes", meta: ["Hydro-Rain", "K-Rain", "NDS"] },
      { name: "Backflow prevention and blowout fittings", meta: ["Seasonal"] },
      { name: "Drip line, emitters and micro spray", meta: ["Beds and planters"] },
      { name: "Wire, connectors and locate tools", meta: ["Low voltage"] },
    ],
  },
  {
    title: "DRAINAGE",
    rows: [
      { name: "Catch basins and grates", meta: ["NDS"] },
      { name: "Corrugated and solid drain pipe", meta: ["NDS"] },
      { name: "Channel drain", meta: ["NDS"] },
      { name: "Downspout adapters and fittings", meta: ["NDS"] },
    ],
  },
  {
    title: "ARTIFICIAL TURF",
    rows: [
      { name: "WaveBlade artificial grass", meta: ["Bella Turf"] },
      { name: "U-Shape artificial grass", meta: ["Bella Turf"] },
      { name: "Softblade artificial grass", meta: ["Bella Turf"] },
      { name: "Paw Pro pet turf", meta: ["Bella Turf", "Antimicrobial backing"] },
      { name: "Pre-cut putting green kits", meta: ["Bella Turf"] },
      { name: "Custom putting greens", meta: ["Designed with you"] },
      { name: "Envirofill and PureZeo infill", meta: ["Pet friendly"] },
      { name: "Silica sand infill", meta: ["50/100"] },
      { name: "Seam tape, turf tac and glue", meta: ["Accessories"] },
      { name: "Turf spikes and marking flags", meta: ["Accessories"] },
    ],
  },
  {
    title: "WATER FEATURES",
    rows: [
      { name: "Ecosystem pond kits", meta: ["Aquascape"] },
      { name: "Pondless waterfall kits", meta: ["Aquascape"] },
      { name: "Fountainscape kits and spillway bowls", meta: ["Aquascape"] },
      { name: "Pumps, skimmers and biofalls", meta: ["Aquascape"] },
      { name: "Liner and underlayment", meta: ["Aquascape"] },
      { name: "Pond lighting", meta: ["Aquascape"] },
      { name: "Water treatments and fish care", meta: ["Aquascape"] },
      { name: "Decorative rock and gravel for features", meta: ["Yard stock"] },
    ],
  },
  {
    title: "LANDSCAPE LIGHTING",
    rows: [
      { name: "Bluetooth BT fixtures", meta: ["Alliance", "App controlled"] },
      { name: "Brass path and accent lights", meta: ["Alliance"] },
      { name: "Hardscape and louvered step lights", meta: ["Alliance"] },
      { name: "In-ground and well lights", meta: ["Alliance"] },
      { name: "Tape light and sconces", meta: ["Alliance"] },
      { name: "Integrated LED path lights", meta: ["Kichler", "15-year warranty"] },
      { name: "Integrated LED accent lights", meta: ["Kichler"] },
      { name: "Transformers, photocells and timers", meta: ["Alliance"] },
      { name: "Low-voltage cable and connectors", meta: ["Accessories"] },
    ],
  },
  {
    title: "GROUND COVER",
    rows: [
      { name: "Crushed Rundle rock", meta: ["40mm", "20mm", "~3000 lb totes"] },
      { name: "Montana Rainbow Rock", meta: ["Three sizes"] },
      { name: "Rubber mulch", meta: ["Shercom", "Red, black, grey, brown"] },
      { name: "Landscape fabric — heavy duty", meta: ["SRW Professional"] },
      { name: "Landscape fabric — non-woven", meta: ["SRW"] },
      { name: '6" fabric staples and round-top pins', meta: ["Accessories"] },
      { name: "Steel and poly bed edging", meta: ["Brickstop"] },
    ],
  },
  {
    title: "RECYCLED RUBBER",
    rows: [
      { name: "Rubber mulch", meta: ["Shercom", "20 & 35 lb bags", "2000 lb totes"] },
      { name: "Eco Edge", meta: ["Shercom"] },
      { name: "Signature rubber tiles", meta: ["Shercom"] },
      { name: "Splash pads", meta: ["Shercom"] },
      { name: "Artificial turf infill", meta: ["Shercom"] },
      { name: "Parking curbs and speed bumps", meta: ["Shercom"] },
      { name: "Curb and threshold ramps", meta: ["Shercom"] },
      { name: "Multi-purpose and gym mats", meta: ["Shercom"] },
      { name: "Rooftop walkway pads", meta: ["Shercom"] },
      { name: "Arena crumb", meta: ["Shercom"] },
    ],
  },
  {
    title: "SHADE & PRIVACY",
    rows: [
      { name: "Harmonica shades", meta: ["Nesling", "Retractable"] },
      { name: "Pergola kit hardware", meta: ["Nesling", "Fits 4x4 lumber"] },
      { name: "Outdoor roller blinds", meta: ["Nesling"] },
      { name: "Shade sails", meta: ["Nesling", "Triangle & square"] },
      { name: "Posts, rails, turnbuckles and flex eyes", meta: ["Nesling"] },
      { name: "Umbrellas and winter covers", meta: ["Nesling"] },
    ],
  },
  {
    title: "COMPACT EQUIPMENT",
    rows: [
      { name: "Multi loaders", meta: ["PowerPac", "Sales & rentals"] },
      { name: "Track dumpers", meta: ["PowerPac", "Sales & rentals"] },
      { name: "Self loaders", meta: ["PowerPac"] },
      { name: "Power brooms", meta: ["PowerPac"] },
      { name: "Paver rollers", meta: ["Weber MT"] },
      { name: "Plate compactors", meta: ["Weber MT"] },
      { name: "Rammers", meta: ["Weber MT"] },
      { name: "Parts and service", meta: ["PowerPac", "Weber MT"] },
    ],
  },
  {
    title: "TOOLS & ACCESSORIES",
    rows: [
      { name: "Hand tools and shovels", meta: ["Corona"] },
      { name: "Paver and block tools", meta: ["OX Tools"] },
      { name: "Dead blow hammers and rubber mallets", meta: ["OX Tools"] },
      { name: "Levels, string lines and screed rail", meta: ["OX Tools"] },
      { name: "Block splitters and chisels", meta: ["Layout & cutting"] },
      { name: "Landscape adhesive and cleaners", meta: ["Techniseal"] },
      { name: "Faux rock covers and enclosures", meta: ["Dekorra"] },
      { name: "Gift cards", meta: ["Any amount"] },
    ],
  },
];

/** How a project moves from an idea to a finished yard, as the shop runs it. */
export const principles = [
  {
    title: "Start with pictures and measurements",
    body: "Take a picture or video of the space and make a rough sketch with measurements. Submit your pics, videos and measurements using our uploader tool — it's way easier than it sounds.",
    image: "/images/gallery/consult-3.jpg",
  },
  {
    title: "We call you with ballpark pricing",
    body: "We'll call you to chat ballpark budget and next steps. The cut-to-the-chase, ballpark quote you can get from your lawn chair — no obligation, no guesswork.",
    image: "/images/gallery/consult-4.jpg",
  },
  {
    title: "Book a complimentary project consult",
    body: "Sometimes the easiest way to get started is to have us out to your yard. We walk the space together, discuss your ideas, grab the measurements, then sit down at the showroom to talk scope, investment range and materials.",
    image: "/images/gallery/consult-1.jpg",
  },
  {
    title: "Finalize budget, scope and materials",
    body: "We crunch the numbers and tell you exactly what products you'll need and at what cost — stone, edging, sand, fabric, reinforcement and every accessory that makes the project bulletproof.",
    image: "/images/gallery/paving-stone-2.jpg",
  },
  {
    title: "Get it built — DIY or done for you",
    body: "We have all the resources you need to learn how to install anything we carry. Paving stone patterns and base prep, setting sprinklers, pond construction — or hire it out through our Contractor Referral Program.",
    image: "/images/gallery/outdoor-living-3.jpg",
  },
];

/** Pull-quotes lifted from the shop's own pages. */
export const quotes = [
  {
    quote:
      "“We pride ourselves on being more than just a supplier. We can help you the whole way through — design services, free DIY project quotes, installation resources, and an expansive stock of all the products you need.”",
    author: "What We Do — The Rusty Shovel",
  },
  {
    quote:
      "“We're locally owned and operated, so this lets us treat every customer like family, making sure they get the absolute best product and advice for the job.”",
    author: "About Us — The Rusty Shovel",
  },
  {
    quote:
      "“Most backyard projects don't stall because of motivation — they stall because of uncertainty. The Rusty Shovel Project Consult was built to change that.”",
    author: "The Project Consult",
  },
  {
    quote:
      "“We have all the resources you need to learn how to install anything we carry — or anything else you can dream up, we have the support to coach you through it.”",
    author: "Project Resources & Support",
  },
];

/** Capability strip captions, paired with product imagery. */
export const capabilities = [
  {
    caption: "Paving stone for patios, walks and drives",
    src: "/images/products/paving-stone.jpg",
  },
  { caption: "Retaining walls that hold the grade", src: "/images/products/retaining-walls.jpg" },
  { caption: "Ponds and pondless waterfalls", src: "/images/products/water-features.jpg" },
  {
    caption: "Sprinkler systems you install yourself",
    src: "/images/products/diy-sprinkler-systems.jpg",
  },
  { caption: "Artificial turf and putting greens", src: "/images/products/artificial-turf.jpg" },
  { caption: "Low-voltage landscape lighting", src: "/images/products/landscape-lighting.jpg" },
  { caption: "Saskatchewan's widest rock selection", src: "/images/products/natural-stone.jpg" },
  { caption: "Shade sails, blinds and pergola kits", src: "/images/products/shade-privacy.jpg" },
  {
    caption: "Compact equipment, sales and rentals",
    src: "/images/products/compact-equipment.jpg",
  },
];

export const credits = {
  brands: [
    "Belgard",
    "Techo-Bloc",
    "Barkman",
    "Allan Block",
    "Bella Turf",
    "Aquascape",
    "Hydro-Rain",
    "K-Rain",
    "Alliance Outdoor Lighting",
    "Kichler",
    "Shercom Industries",
    "Nesling",
    "PowerPac",
    "Weber MT",
    "Techniseal",
    "SRW Products",
    "Brickstop",
    "NDS",
    "Dekorra",
    "Corona",
    "OX Tools",
  ],
  design: ["Thrive Landscape Design", "Alicia Putz"],
  copyright:
    "© The Rusty Shovel Landscape Shop. Product photography and copy belong to The Rusty Shovel and its supplier partners and may not be reproduced without written consent.",
};
