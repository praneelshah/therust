// Content and imagery sourced from francislandscapes.com.
// Images live in /public/images and are referenced by absolute path.

export const site = {
  name: "Francis Landscapes",
  tagline: "Architecture and Urban Planning",
  founded: 1987,
  intro:
    "Based in Lebanon, Francis Landscapes is a professional firm comprised of landscape architects and planners.",
  email: "landscape@francislandscapes.com",
  phone: "+961 1 50 20 70/1",
  phoneHref: "+96115020 70",
  fax: "+961 1 50 20 90",
  address: {
    line1: "No. 2151 Building",
    line2: "Fouad Chehab Avenue",
    line3: "Sin El Fil",
    city: "Beirut, Lebanon",
  },
};

export const heroSlides: string[] = [
  "/images/hero/hero-1.jpg",
  "/images/hero/hero-2.jpg",
  "/images/hero/hero-3.jpg",
  "/images/hero/hero-4.jpg",
  "/images/hero/hero-5.jpg",
];

export const images = {
  hero: "/images/hero/hero-1.jpg",
  philosophy: "/images/projects/lungs-of-the-city.jpg",
  profile: "/images/projects/an-urban-study.jpg",
  principal: "/images/projects/a-magical-setting.jpg",
  expertise: "/images/projects/moroccan-touch.jpg",
  residential: "/images/projects/this-is-not-a-framed-garden.jpg",
  urban: "/images/projects/urban-essence.jpg",
  solutions: "/images/projects/basic-sensations.jpg",
  projects: "/images/projects/mediterranean-venice.jpg",
  gallery: "/images/projects/a-coastal-retreat.jpg",
  contact: "/images/projects/linear-transparency.jpg",
  cta: "/images/projects/on-the-coast.jpg",
};

export type Project = {
  slug: string;
  name: string;
  category: string;
  program: string;
  location: string;
  country: string;
  completion: string;
  area: string;
  cover: string;
  gallery: string[];
  body: string[];
};

export const projects: Project[] = [
  {
    slug: "zen-symmetry",
    name: "Zen Symmetry",
    category: "Residential & Private",
    program: "Residential",
    location: "Beirut - Lebanon",
    country: "Lebanon",
    completion: "2011 - Present",
    area: "1,000m²",
    cover: "/images/projects/zen-symmetry.jpg",
    gallery: [],
    body: [],
  },
  {
    slug: "a-magical-setting",
    name: "A Magical Setting",
    category: "Residential & Private",
    program: "Residential",
    location: "Faqra - Lebanon",
    country: "Lebanon",
    completion: "2011",
    area: "4,000m²",
    cover: "/images/projects/a-magical-setting.jpg",
    gallery: [
      "/images/gallery/a-magical-setting-1.jpg",
      "/images/gallery/a-magical-setting-2.jpg",
      "/images/gallery/a-magical-setting-3.jpg",
      "/images/gallery/a-magical-setting-4.jpg",
      "/images/gallery/a-magical-setting-5.jpg",
      "/images/gallery/a-magical-setting-6.jpg",
    ],
    body: [
      "With one main visual axis commencing from the house, flowing through the pool, and trickling on to the breathtaking horizon, this project is a submission to nature's greatness. Designed to complement impressive existing rock formations that shape a natural amphitheater, the project succumbs to nature's legacy, with ever growing and evolving plant life and labyrinthine pathways that hide nature's well-kept secrets.",
      "Designing this garden took great discipline. The priority was to make the setting the star player. To preserve the organic feel and reflect the splendid natural surroundings, the designers had to decide when to let nature take over and when to tame it.",
      "The primary axis starts at the house and bisects a natural amphitheater formed by protected rock formations to guide the line of vision in a gentle flow of terraces that lead to the serene horizon. Cradled in the arms of this natural amphitheater, the infinity pool blends into the distant horizon in such a way that it appears to have existed.",
      "Walking around the pool, one is taken away into mysterious walkways that tempt curiosity and guide the wanderer into groves of oak, cedar, and fruit bearing trees, making for a truly multi-sensorial, multi-seasoal experience.",
      "This project focused on collaborating with nature, resulting in something that is less of a guided tour and more of discovery at its purest. The pathways, walkways and promenades hint at undiscovered little islands of pleasure. Even the pool house is hidden, allowing for an uncluttered field of vision, where nature and everything it has to offer can truly be enjoyed.",
      "Here, bliss can be found, as everything is enjoyed from the top of the world.",
    ],
  },
  {
    slug: "this-is-not-a-framed-garden",
    name: "This Is Not A Framed Garden",
    category: "Residential & Private",
    program: "Residential",
    location: "Bsalim - Lebanon",
    country: "Lebanon",
    completion: "2011",
    area: "6,000m²",
    cover: "/images/projects/this-is-not-a-framed-garden.jpg",
    gallery: [
      "/images/gallery/this-is-not-a-framed-garden-1.jpg",
      "/images/gallery/this-is-not-a-framed-garden-2.jpg",
      "/images/gallery/this-is-not-a-framed-garden-3.jpg",
      "/images/gallery/this-is-not-a-framed-garden-4.jpg",
      "/images/gallery/this-is-not-a-framed-garden-5.jpg",
      "/images/gallery/this-is-not-a-framed-garden-6.jpg",
    ],
    body: [
      "Built on a hill with an awe-inspiring 260 degree view of Beirut and the Mediterranean Sea, this garden is integrated into the natural, hilly landscape. Ranging from a modern patio with infinity pool to a variety of themed gardens, all set within an existing pine forest, this project is designed to be the perfect escape into one's own personal happiness.",
      "From the onset, this project's most important asset was its location: a hilly area, adorned with old elegant pine trees, overlooking a bustling city arising from a calming sea that blends into a horizon. A dream location, by any standards.",
      "The challenge was to preserve the landscape's natural aspects, all the while integrating a modern villa within it. In order to do this, we created a patio with impressive porticos that enhance the views by framing them, transforming nature into embracing walls, vibrant with life. The elegant pine trees contrast with the structured patio walls through which they appear, like a masterpiece in a museum.",
      "From here, the infinity pool acts like a sheet of still water, creating a dialogue by reflecting the surroundings, bestowing upon visitors an overall effect of an infinite mirror between the city below and the sky above.",
      "From the patio, a gated walkway lures wanderers into a moment of pure serenity, exciting them emotionally and tempting them to discover the essences of the gardens unwinding before them. Below lies an exciting combination of gardens, including a Japanese garden, a bamboo garden, a rock garden, and a modern garden. This was created to be a place of contemplation and comfort, where wanderers are free to stroll through and find their own patch of personal happiness.",
      "With one step, the wanderer leaves behind the structured world and enters a realm with lush natural forests, where all the senses are charmed, breathing with occasional clearings linked by sinuous, winding pathways. Within these collocated worlds, one's pleasures come out to be experienced through each of the senses.",
    ],
  },
  {
    slug: "vanishing-point",
    name: "Vanishing Point",
    category: "Residential & Private",
    program: "Residential",
    location: "Aley - Lebanon",
    country: "Lebanon",
    completion: "2011",
    area: "12,000m²",
    cover: "/images/projects/vanishing-point.jpg",
    gallery: [
      "/images/gallery/vanishing-point-1.jpg",
      "/images/gallery/vanishing-point-2.jpg",
      "/images/gallery/vanishing-point-3.jpg",
      "/images/gallery/vanishing-point-4.jpg",
      "/images/gallery/vanishing-point-5.jpg",
      "/images/gallery/vanishing-point-6.jpg",
    ],
    body: [
      "Located on the crest of a hill, this villa culminates with an infinity pool that seems to blend earth and sky. With a dominating view of Beirut and the Mediterranean Sea, the garden spirals down a hill rendered magical by 50-year-old pine trees and the breathtaking 360-degree view. Here, the setting itself remains the focus, with a landscape that respects the magnificence of the location.",
      "The wonderful thing about this house from the late forties is its spiraling garden that encircles the hill, tempting one to take a hypnotic stroll down through the grounds, slowly uncovering new patches of pleasures; a bar, an infinity pool, a rose garden, a pond, a shaded sitting garden, and of course, the larger than life panorama.",
      "The guide to designing this project was the steep nature of the terrain, with its impressive trees towering throughout, allowing for the creation of a young garden with an old soul. This is especially visible in the contrast between the lush green of the obedient lawns and shrubs and the half-century-old magnificent defiance of pines, cypresses, and cedars.",
      "While the villa has no shortage of astounding views, it is from the fabulous heights of the infinity pool that the view is best enjoyed, as it seems to vanish endlessly beyond the city and into the immense horizon.",
    ],
  },
  {
    slug: "breaking-linearity",
    name: "Breaking Linearity",
    category: "Commercial & Public Buildings",
    program: "Commercial & Office building",
    location: "Algiers - Algeria",
    country: "Algeria",
    completion: "2011",
    area: "15,000m²",
    cover: "/images/projects/breaking-linearity.jpg",
    gallery: [
      "/images/gallery/breaking-linearity-1.jpg",
      "/images/gallery/breaking-linearity-2.jpg",
      "/images/gallery/breaking-linearity-3.jpg",
      "/images/gallery/breaking-linearity-4.jpg",
      "/images/gallery/breaking-linearity-5.jpg",
    ],
    body: [
      "Constructed in an underdeveloped region amidst Algeria's financial city sits an impressive, static building whose surrounding landscape acts as an urban niche, a gathering space for the city dwellers, it consists of an urban piazza surrounded by hardscape areas the scale of which can only be described as grand.",
      "The landscape approach used to treat the ground floor area is one with pedestrian usage in mind. Between the two symmetrical buildings on the property sit two patios accessible to people who work in the office buildings, these introverted gardens give the visitor access to a realm of contemplation and relaxation.",
      "The central area is a recessed water mirror with fountains, and the main axes of the project can be described as a dynamic axis of trees; disoriented, shifted, manipulated, and hence adds a sense of dynamism to this space in comparison with its surrounding. Structurally speaking, the integration of raised planters was impossible and hence everything was created above level zero; all landscape elements that are part of the concept where modular hardscape elements Integrated in the soil in such a way that the urban furniture appears to extrude from the soil as planters and other elements.",
      "Bound by mineral hardscape materials, the grid-oriented piazzas work with the faï¿½ade to reflect the 'broken continuity' of the design lines from the vertical to the horizontal platform along which the design intervention is conducted. The project is characterized by numerous features including hanging gardens, breathing space, patios, and light wells making this location a convivial and welcoming space.",
    ],
  },
  {
    slug: "green-corridor",
    name: "Green Corridor",
    category: "Residential & Private",
    program: "Residential",
    location: "Beirut - Lebanon",
    country: "Lebanon",
    completion: "2011",
    area: "1500m²",
    cover: "/images/projects/green-corridor.jpg",
    gallery: [
      "/images/gallery/green-corridor-1.jpg",
      "/images/gallery/green-corridor-2.jpg",
      "/images/gallery/green-corridor-3.jpg",
      "/images/gallery/green-corridor-4.jpg",
      "/images/gallery/green-corridor-5.jpg",
      "/images/gallery/green-corridor-6.jpg",
    ],
    body: [
      "A garden; a patio; an introverted space; an experience;",
      "The conceptual approach to the space can be described as two-fold in which socially, this space becomes a destination attracting people in and triggering a sense of curiosity, and spatially in which the make-up of the garden aims to exude a zest harmony and vigor. The spatial quality is of utmost importance as it remains a key element in the creation of a landscaping concept for this mixed-use, multi-functional open space where the elements at play complement each other and enhance the overall experience. The overwhelming scale of the neighboring buildings is close to nil as the visitor is engulfed and almost protected by the human scale to which the garden was reduced.",
      "The two corridors marking our ground of intervention lie between three retail/residential buildings and could be depicted pre-intervention as introverted/enclosed/confined spaces. These two corridors are an extension of the urban shoreline and their importance is the link and accessibility both visually and spatially from the perpendicular axis. This once 'introverted' space inspired the conception of interesting inner courts that act like patios allowing for the creation of dynamic green pockets, and the once 'enclosed/confined' space allowed for the birth of mystery and curiosity in an area then defined by its 'walk-thru quality'.",
      "The intervention space is limited to the central stretch allowing the periphery to be used for vehicular and pedestrian purposes. The raised water basin is introduced vertically midway along the intervention space, and in the axis of the majestic steel bridge sitting in proximity to the designed space, this allows for a visual link between these adjacent lots. Aiming to enhance human interaction leveled platforms where introduced to create small gathering niches where visitors can enjoy a moment of rest and relaxation. But needless to say the most impressive element in this design is the green box effect that assembles all the different layers at play, as an added secondary dimension to the space and aiming to enhance the idea of a human scale, canopy trees were added in clumps to create a lush green cloud that hovers above.",
      "Varying in character in comparison to most retail/residential green areas, this space has its own unique identity and its personality is continuously in flux as the light reflects in the central water axis with different intensities throughout the day, as the water shivers and gently sways in the presence soft Beirut city breeze, as for flux on the human scale the green box is in constant motion as the flow of visitors changes from one moment to the next. This particular retail residential space seems to promise the visitors a different experience every time perhaps it's what keeps them coming back for more.",
    ],
  },
  {
    slug: "kings-monument-park",
    name: "King's Monument Park",
    category: "Parks & Public gardens",
    program: "Parks & Public gardens",
    location: "Thuwal - Saudi Arabia",
    country: "Saudi Arabia",
    completion: "2010 - Present",
    area: "40,000m²",
    cover: "/images/projects/kings-monument-park.jpg",
    gallery: [
      "/images/gallery/kings-monument-park-1.jpg",
      "/images/gallery/kings-monument-park-2.jpg",
      "/images/gallery/kings-monument-park-3.jpg",
      "/images/gallery/kings-monument-park-4.jpg",
      "/images/gallery/kings-monument-park-5.jpg",
      "/images/gallery/kings-monument-park-6.jpg",
    ],
    body: [
      "The space allocated for landscaping as part of the King's Monument Park consists of 40,000 m2 designed in a manner so as to transport the visitor into a realm of simplicity and grandeur and to represent the King's vision and message of knowledge.",
      "The visitor is greeted by a water-feature of 20 meters in diameter, which creates a dialogue between the elements in the project. Around this water feature sits a green carpet and at the center, a flame-like glass structure extrudes the water surface, marking the visitor's starting point in the special discovery of this monument park. The main axis is defined by two green berms, 110 meters in length and gradually diminishes in height from four meters to zero creating a vertically-sloped carpet and emphasizing the perspective effect, aiming to embody the Kings teardrop and its impact in creating the vision of the neighboring university.",
      "A royal red canopy of Delonix regia trees transport the visitor along the main axis to the central water feature, a reflective mirror between the earth and sky. The royal palms, Roystonias, are planted along a geometric axis on site extremities creating a transparency and visual axis across the adjacent spaces planted with beautiful Artiplex halimus species the combination of which creates an A-shape, denoting the initials of the King for whom this monument park is created.",
      "The hardscape design for this space is impressive as the inclined and horizontal plains are separated by grooves and differences in level creating elements that are not in contact and consequently give the feeling of floating structures. But the most impressive element to discover is the King's teardrop sitting majestically at a height of twelve meters. This main attraction is encircled by two ellipse-shaped recessed forms filled with white pebbles, once again reminding us of the vision of the King. Here the landscape elements are punctuated in a manner aiming to emphasize its existence.",
      "The carefully selected and strategically placed soft and hardscape elements allow for a feeling of grandeur and elegance which will, without a doubt, leave a long-lasting impression on those who visit the King's Monument Park.",
    ],
  },
  {
    slug: "memories-of-the-past",
    name: "Memories Of The Past",
    category: "Residential & Private",
    program: "Residential",
    location: "Baakline - Lebanon",
    country: "Lebanon",
    completion: "2010",
    area: "7,000m²",
    cover: "/images/projects/memories-of-the-past.jpg",
    gallery: [
      "/images/gallery/memories-of-the-past-1.jpg",
      "/images/gallery/memories-of-the-past-2.jpg",
      "/images/gallery/memories-of-the-past-3.jpg",
    ],
    body: [],
  },
  {
    slug: "sophisticated-geometry",
    name: "Sophisticated Geometry",
    category: "Residential & Private",
    program: "Residential",
    location: "Beirut - Lebanon",
    country: "Lebanon",
    completion: "2010",
    area: "2,500m²",
    cover: "/images/projects/sophisticated-geometry.jpg",
    gallery: [
      "/images/gallery/sophisticated-geometry-1.jpg",
      "/images/gallery/sophisticated-geometry-2.jpg",
      "/images/gallery/sophisticated-geometry-3.jpg",
    ],
    body: [],
  },
  {
    slug: "the-pearl-villa",
    name: "The Pearl Villa",
    category: "Residential & Private",
    program: "Residential",
    location: "Doha - Qatar",
    country: "Qatar",
    completion: "2010",
    area: "6,000m²",
    cover: "/images/projects/the-pearl-villa.jpg",
    gallery: [
      "/images/gallery/the-pearl-villa-1.jpg",
      "/images/gallery/the-pearl-villa-2.jpg",
      "/images/gallery/the-pearl-villa-3.jpg",
    ],
    body: [],
  },
  {
    slug: "kapsark",
    name: "Kapsark",
    category: "Urban planning",
    program: "Large-scale development & Urban Planning",
    location: "Riyadh - Saudi Arabia",
    country: "Saudi Arabia",
    completion: "2009 - Present",
    area: "150,000m²",
    cover: "/images/projects/kapsark.jpg",
    gallery: [
      "/images/gallery/kapsark-1.jpg",
      "/images/gallery/kapsark-2.jpg",
      "/images/gallery/kapsark-3.jpg",
      "/images/gallery/kapsark-4.jpg",
      "/images/gallery/kapsark-5.jpg",
    ],
    body: [],
  },
  {
    slug: "a-classical-spirit",
    name: "A Classical Spirit",
    category: "Residential & Private",
    program: "Residential",
    location: "Doha - Qatar",
    country: "Qatar",
    completion: "2009 - Present",
    area: "15,000m²",
    cover: "/images/projects/a-classical-spirit.jpg",
    gallery: [
      "/images/gallery/a-classical-spirit-1.jpg",
      "/images/gallery/a-classical-spirit-2.jpg",
      "/images/gallery/a-classical-spirit-3.jpg",
      "/images/gallery/a-classical-spirit-4.jpg",
      "/images/gallery/a-classical-spirit-5.jpg",
      "/images/gallery/a-classical-spirit-6.jpg",
    ],
    body: [
      "Complementing an impressive classical palace, this garden was designed to highlight the residence, becoming a reflection of the faÃ§ade. Symmetrical, geometric, and linear, the garden follows a grid inspired by ancient literature, Persian rugs, and the sprawling and luxuriant gardens of 18th century Italy, France, and Iran. The lush, exclusive gardens are a visual feast, providing pleasant views throughout the residence, and sensory pleasures for a promenade.",
      "The launch of this project was preceded by an extensive research on 17th and 18th century gardens aiming to find the secret to creating a space tamed and geometric, yet filled with mystery, magic and wonder. The inspiration came from the Oriental flair of ancient tales, and images inspired by Arabian Nights, crafting a place where Scheherazade would likely escape to concoct her charming stories.",
      "From this, an elaborate design that blends Arabesque features comes to life, through the perfect combination of visual, sensory and olfactory elements. The delicate lacework created is a paradise of color and movement.",
      "As an oasis in the middle of a hot and dry desert, the garden needed to have a very strong visual identity. As such, the gardens were treated as an extension of the internal patios and rooms, built according to the axes of the palace. Introverted gardens with extensive water elements flow out of pavilions, as open areas with hard and soft landscaping components transform into outdoor living spaces.",
      "Every feature, from the reflective pools, gigantic jars and pebbles to the sails, pergolas, and pavilions, is here to create a sense of harmony both visual and sensorial, creating an exclusive, elegant, and classical garden reminiscent of the splendid gardens of history that still titillate our imaginations.",
    ],
  },
  {
    slug: "moroccan-touch",
    name: "Moroccan Touch",
    category: "Residential & Private",
    program: "Residential",
    location: "Doha- Qatar",
    country: "Qatar",
    completion: "2009",
    area: "8,000m²",
    cover: "/images/projects/moroccan-touch.jpg",
    gallery: [
      "/images/gallery/moroccan-touch-1.jpg",
      "/images/gallery/moroccan-touch-2.jpg",
      "/images/gallery/moroccan-touch-3.jpg",
      "/images/gallery/moroccan-touch-4.jpg",
      "/images/gallery/moroccan-touch-5.jpg",
      "/images/gallery/moroccan-touch-6.jpg",
    ],
    body: [
      "A series of theme gardens and natural stone courtyards create a choice of living spaces on the grounds of this Doha villa. Despite difference in character and mood, these areas come together as one. They achieve a fluid continuity which, amplified by the presence of water throughout the landscape, culminates in the glistening waters of the adjoining lagoon.",
      "Through their pronounced linearity and symmetry, the gardens also complement the Moroccan style of the villa. As a result, a rare balance is achieved between the interior and exterior architectures. This orderly, geometric composition is mirrored by the shapes given to various elements throughout the outdoors: a planter in the form of a square here, a star-shaped fountain there.",
      "At the centre of it all, facing the lagoon, the main water feature unfolds over three levels. Sitting at the top, a large, circular jacuzzi overflows into the swimming pool. From the pool, one can enjoy a unique vantage point of the lagoon, through the framed view offered by a wooden pergola. The impressive rectangle of blue that forms the no-edge pool ends in a cascade collected in a long, narrow channel beneath it. On the same level is a charming, partially shaded Andalusian water channel with an octagonal fountain at the end. Rows of palms stand majestic on either side, framing the scenery. Ahead of the steps which lead to the beach, a reflecting pool mirrors the blue of the swimming pool at one time of day and the clear waters of the lagoon at another.",
      "Although the deep blue of the pool and green palette of the trees dominate the landscape, a closer look reveals defiant touches of colour in strategic spots. A delicate wreath of red flowers at the foot of an age-old olive tree, the pink blossoms of a chorisia at the end of a lane of palms, bougainvilleas in full bloom...",
      "The property may owe its richness to the way the big picture fits together, but it also owes it to the smaller details. As you make your way through the gardens, you are sure to notice how impossible it is to take everything in at once. There is always something new to catch the eye: the delicate stone frame of a fountain spout, the mysteries of the secret garden or some other delight waiting to be discovered.",
    ],
  },
  {
    slug: "linear-transparency",
    name: "Linear Transparency",
    category: "Roof gardens",
    program: "Roof gardens",
    location: "Beirut - Lebanon",
    country: "Lebanon",
    completion: "2009",
    area: "400m²",
    cover: "/images/projects/linear-transparency.jpg",
    gallery: [
      "/images/gallery/linear-transparency-1.jpg",
      "/images/gallery/linear-transparency-2.jpg",
      "/images/gallery/linear-transparency-3.jpg",
      "/images/gallery/linear-transparency-4.jpg",
      "/images/gallery/linear-transparency-5.jpg",
      "/images/gallery/linear-transparency-6.jpg",
    ],
    body: [
      "Linear, transparent, detached, and lush a few kilometers out of the city of Beirut, in a green patch in the sky sits the linear garden of a prominent design firm. The stimulating detail in this designed space is the liaison amongst the basic natural elements including air, water, earth, and metal and their linkage between the internal offices and external green spaces.",
      "Enclosed by glass walls at one extremity and a wooden planter of metrosideros hedge the opposite edge, the visitor is engulfed and detached in this 400m2 roof garden in which one is surrounded by specimen olive trees on either extremity, three carefully punctuated citrus trees, as well as rectangular and circular planters home to various native species fluctuating in color and texture, as well as the numerous species of cactus that decorate the terrace and give it a rather edgy character. In addition to the harmony of soft-scape elements exists a hard-scape interplay between the concrete, the black/white cobble stones and the wooden deck at the commencement of the terrace, this chemistry of materials in vertical and horizontal strips plays well in accord with the contrasting shapes of the plants flourishing in this green pocket.",
      "Four seating areas varying in character lie along this outdoor corridor. At the two extremities sit decorative water features imaging the sky and the perforated metallic shade structure that hovers above. The interchange of shadows between the inside and outside allows for the experience of a bold linear transparent space, dynamic and interactive both visually and spatially.",
      "Verdant, utopian, the restful/secluded terrace dwells in the heart of the hectic & vibrant city. From the inviting bench, the well scattered pebbles, prominent trees, the cactus corner, and lush vegetation accented by the omnipresence of water and natural light; all elements interconnect with the symmetrical architecture of the loft creating the ultimate working environment which will without a doubt leave an impression on all those who visit it.",
    ],
  },
  {
    slug: "basic-sensations",
    name: "Basic Sensations",
    category: "Leisure Resorts & Hotels",
    program: "Leisure & resorts",
    location: "Dammam - Saudi Arabia",
    country: "Saudi Arabia",
    completion: "2008 - Present",
    area: "200,000m²",
    cover: "/images/projects/basic-sensations.jpg",
    gallery: [
      "/images/gallery/basic-sensations-1.jpg",
      "/images/gallery/basic-sensations-2.jpg",
      "/images/gallery/basic-sensations-3.jpg",
      "/images/gallery/basic-sensations-4.jpg",
      "/images/gallery/basic-sensations-5.jpg",
      "/images/gallery/basic-sensations-6.jpg",
    ],
    body: [
      "This haven stretching the length of a man-made lagoon along the Arabian Gulf has all the comforts of a resort and the charm of a coastal vacation village. The VIP villas with private gardens and pools, a hotel, a shopping square, a children's playground, and the rolling luxuriant landscape, make of this the perfect family vacation destination.",
      "Scattered in clusters around the terrain, the villas and facilities are linked by an intricate network of walkways and pathways, which can either be explored on foot or by golf cart, all with a rich variety of colorful and scented flowering trees placed there to highlight the simple pleasures of life.",
      "From each villa, an infinity pool merges with the immensity of the facing sea, brought to life by the murmur of water trickling down a gargoyle. The gardens, designed like patios, are surrounded by walls adorned with plants and water elements for an intimate and private space. Each patio and pool was designed to form a series of parallel visual walkways towards the immense lagoon ahead.",
      "Away from the villas, the main architectural axis extends into the peninsula and ends with a jetty hovering over a lagoon, serving as a vantage point to overlook the pristine water and the bustling port area, where carefree vacationers can enjoy restaurants, shops, and cafï¿½s.",
      "Along with the pools, bars, sports grounds, and hamam, this project was meant to serve as the ideal family vacation escape. The landscape envisioned builds on this notion, keeping a healthy balance between leisure, luxury, and nature.",
    ],
  },
  {
    slug: "mediterranean-venice",
    name: "Mediterranean Venice",
    category: "Leisure Resorts & Hotels",
    program: "Leisure & resorts",
    location: "Doha - Qatar",
    country: "Qatar",
    completion: "2008 - Present",
    area: "8,000m²",
    cover: "/images/projects/mediterranean-venice.jpg",
    gallery: [
      "/images/gallery/mediterranean-venice-1.jpg",
      "/images/gallery/mediterranean-venice-2.jpg",
      "/images/gallery/mediterranean-venice-3.jpg",
      "/images/gallery/mediterranean-venice-4.jpg",
      "/images/gallery/mediterranean-venice-5.jpg",
      "/images/gallery/mediterranean-venice-6.jpg",
    ],
    body: [
      "Niched in the emerald horizon, this luxurious and distinct resort stands apart as an oasis of chic, providing passersby with just a hint of the serene and seductive interior scene within. Its structure emanates the vibrant heritage and boundless wonder of The Classical Venetian style. The challenge was to integrate the surrounding landscape of the Qanat Quartier Signature Urban Boutique Resort in gardens that would pay homage to this unique style.",
      "Several secret gardens have been scattered throughout the entire landscape creating a zen-like sanctuary with soothing aromas and small orchards of luscious fruit trees. The result is an intimate hideaway; private and protected in which one relishes the fresh air and restful setting.",
      "Since the gardens are inspired by typical classical gardens, they were designed in an axial composition that reflects certain focal points such as serene water mirrors, mumbling gargoyles or elegant sculptures.",
      "In this scenario, water is the key element used in various forms including: sheets of water, fountains, and gargoyles, etc.., it creates a hypnotic murmur that emanates absolute relaxation and isolation. The dark colored pool lies amidst the surrounding structures, reflecting and highlighting the distinct white color of the walls and arches. This same water channel inspired by traditional Venetian mood, takes on a different curve at its depth, beautifully and strategically displaying a pool bar that provides the guests with a place to savor cool cocktails.",
      "Nearby, another lazy, yet enchanting pool promises unique moments of peace, leisure and reflection. Its particular and perfect oval shape acts like a wide eye overlooking the fusion of the different shades of blue displayed by the clear sky and pristine waters.",
      "Vegetation is an important element of the overall composition. The green hues of the plants complement the interior of the pool and contrast with the white walls and warm-colored flowers and fruits. Amidst the abundant and diverse vegetation generated by king palm trees, fruit trees and scented plants, thes gardens project a venetian aspect reinforced by the use of rich patterns from colored ceramics, terracotta, and glazed colored inlay tiles to name a few.",
    ],
  },
  {
    slug: "summer-retreat",
    name: "Summer Retreat",
    category: "Leisure Resorts & Hotels",
    program: "Leisure & resorts",
    location: "Aqaba - Jordan",
    country: "Jordan",
    completion: "2008 - Present",
    area: "30,000m²",
    cover: "/images/projects/summer-retreat.jpg",
    gallery: ["/images/gallery/summer-retreat-1.jpg", "/images/gallery/summer-retreat-2.jpg"],
    body: [
      "Luxurious entrance, VIP parking layout, natural green and lush buffer zone, private cabanas, lush and tropical vegetation have been combined in this hotel. For a mood of uniqueness, originality, refined luxury treatment, idyllic lighting setup, surprising water features, utmost relaxation, this hotel is your only destination.",
    ],
  },
  {
    slug: "eagles-nest",
    name: "Eagles Nest",
    category: "Residential & Private",
    program: "Residential",
    location: "Cedars - Lebanon",
    country: "Lebanon",
    completion: "2008 - Present",
    area: "3,000m²",
    cover: "/images/projects/eagles-nest.jpg",
    gallery: [
      "/images/gallery/eagles-nest-1.jpg",
      "/images/gallery/eagles-nest-2.jpg",
      "/images/gallery/eagles-nest-3.jpg",
      "/images/gallery/eagles-nest-4.jpg",
    ],
    body: [],
  },
  {
    slug: "parcel-y",
    name: "Parcel Y",
    category: "Residential & Private",
    program: "Residential",
    location: "Aqaba - Jordan",
    country: "Jordan",
    completion: "2008 - Present",
    area: "100,000m²",
    cover: "/images/projects/parcel-y.jpg",
    gallery: [
      "/images/gallery/parcel-y-1.jpg",
      "/images/gallery/parcel-y-2.jpg",
      "/images/gallery/parcel-y-3.jpg",
      "/images/gallery/parcel-y-4.jpg",
      "/images/gallery/parcel-y-5.jpg",
      "/images/gallery/parcel-y-6.jpg",
    ],
    body: [],
  },
  {
    slug: "the-green-fort",
    name: "The Green Fort",
    category: "Leisure Resorts & Hotels",
    program: "Leisure & resorts",
    location: "Aqaba - Jordan",
    country: "Jordan",
    completion: "2008",
    area: "30,000m²",
    cover: "/images/projects/the-green-fort.jpg",
    gallery: [
      "/images/gallery/the-green-fort-1.jpg",
      "/images/gallery/the-green-fort-2.jpg",
      "/images/gallery/the-green-fort-3.jpg",
      "/images/gallery/the-green-fort-4.jpg",
      "/images/gallery/the-green-fort-5.jpg",
      "/images/gallery/the-green-fort-6.jpg",
    ],
    body: [
      "Built on the remains of an ancient castle destroyed by a cataclysmic earthquake, the Al Qala'a Hotel is part of the extensive Saraya Aqaba Resort, and features a fragmented architecture that opens up on a central oasis, defining the entire hotel. Water is the key element in this elaborate project, serving as a visual link to the lagoon it branches out from, and creating a space of elegant luxury that builds on the place's magical story.",
      "Fairy tales make for the perfect backdrop to this project. Inspired by the violent earthquake that fragmented the architecture of the area, the Al Qala'a Hotel completes the story by imagining the water flooding the site before retreating to create a delightful world around which the hotel thrives.",
      "From a central floating oasis, water trickles, cascades, flows, spurts, and crashes through to an infinity pool that blends into an endless sea. Palm groves, fruit gardens, scented gardens, and olive trees are integrated within an extensive network of stairs, bridges, and pathways that allow for perfect circulation throughout the hotel.",
      "The ebb and flow of water is reminiscent of life, rising out of a devastating flood to create a serene energy. The archeological garden is a cultural presence that reminds visitors of the rich history the place evokes, while shaded resting areas allow people to fully contemplate the grandiose beauty that captures their imagination. The spa, small amphitheater, series of pools, and children's playground complete this heavenly green fort.",
    ],
  },
  {
    slug: "between-two-worlds",
    name: "Between Two Worlds",
    category: "Commercial & Public Buildings",
    program: "Commercial & Office building",
    location: "Mansourieh - Lebanon",
    country: "Lebanon",
    completion: "2007",
    area: "3,000 m²",
    cover: "/images/projects/between-two-worlds.jpg",
    gallery: [
      "/images/gallery/between-two-worlds-1.jpg",
      "/images/gallery/between-two-worlds-2.jpg",
      "/images/gallery/between-two-worlds-3.jpg",
      "/images/gallery/between-two-worlds-4.jpg",
      "/images/gallery/between-two-worlds-5.jpg",
      "/images/gallery/between-two-worlds-6.jpg",
    ],
    body: [
      "This modern day Sumerian temple is home to a television station, and can be found in the most unlikely of places: the suburbs of Beirut, Lebanon. A model of minimalism, this modern garden creates a tranquil and peaceful environment for employees and clients alike, while also exuding a Babylonian aura of style and luxury.",
      "Before embarking on this projectthere was one simple precondition: to make the lobby an integral part of the garden. As such, the relationship between the garden and the building were to be central to the entire project. The entrance is a glass box that extends from the building and reaches into the Japanese inspired green minimalism of its garden. Crowning this lobby is a roof garden to guarantee that no green space is lost, and allowing it to merge with the garden in a three dimensional way.",
      "As the headquarters of a major TV station, the building is host to hundreds of people who work there, as well as visit it on a daily basis and their only accessin is throughthe garden. Creating mazelike pathways and avoiding a straight and overly efficient walk permits this relatively small garden to unfold and whisper its secrets as wanderers stroll through. It also defines and reinforces the relationship between the wanderer and the garden, andbetween the garden and the building, reinforcing the relationship between two worlds.",
      "Graphic and manicured, the plants resemblethat of architectural features in their precision, geometry and color. They dot the landscape and accompany the visitor to the lobby, where two truncated pyramids with water reflecting surfaces seem to welcome and leave visitors with a sense of awe walking between the Tigris and the Euphrates.",
      "Overall, the true luxury of the Al-Sumaria headquarters lies in its green space. The location of the building was chosen precisely for its access to a garden, and a full understanding that a well-designed green space is a true luxury in todayï¿½s hustle bustle of the corporate world. The creation of an entrance to the workspace that is serene and soothingproves that landscaping can truly improve thework environment.",
    ],
  },
  {
    slug: "the-diagonal",
    name: "The Diagonal",
    category: "Parks & Public gardens",
    program: "Parks & Public gardens",
    location: "Tripoli - Lebanon",
    country: "Lebanon",
    completion: "2007",
    area: "17,000 m²",
    cover: "/images/projects/the-diagonal.jpg",
    gallery: [
      "/images/gallery/the-diagonal-1.jpg",
      "/images/gallery/the-diagonal-2.jpg",
      "/images/gallery/the-diagonal-3.jpg",
      "/images/gallery/the-diagonal-4.jpg",
      "/images/gallery/the-diagonal-5.jpg",
      "/images/gallery/the-diagonal-6.jpg",
    ],
    body: [
      'Modelled along a modern approach, the garden is kept dynamic by a 45 degree angle shift in its primary axis that continues diagonally throughout the site and marks its two principal entry points. At the center of the garden, a land depression, surmounted by a bridge and flanked by two amphitheaters, follows a template of five rectangles divided by walkways leading up to ten thematic gardens; five of which are "senses" gardens, each planted with a particular sense in mind.',
    ],
  },
  {
    slug: "on-the-coast",
    name: "On The Coast",
    category: "Leisure Resorts & Hotels",
    program: "Leisure & resorts",
    location: "Abu Dhabi - United Arab Emirates",
    country: "Abu Dhabi",
    completion: "2006 - Present",
    area: "220,000m²",
    cover: "/images/projects/on-the-coast.jpg",
    gallery: [
      "/images/gallery/on-the-coast-1.jpg",
      "/images/gallery/on-the-coast-2.jpg",
      "/images/gallery/on-the-coast-3.jpg",
      "/images/gallery/on-the-coast-4.jpg",
      "/images/gallery/on-the-coast-5.jpg",
    ],
    body: [
      "Facing the famous Maqtaa channel, the JW Marriot sits with its arms embracing the waterfront, inspired by the cultural heritage that is Venice. The mood this space embodies is a Venetian one; from the hotel, to the VIP area, chalets, Venetian village, and spa, the JW Marriot is a destination for those seeking bliss.",
      "Sinusoidal, fluid, organic, and green, with viewpoints lush and luxurious, the project is diverse in its functions and multitude of facilities and services provided to ensure that visitors have a good time; children play areas, outdoor swimming pools, and recreational facilities, allow for a complete and unique experience.",
      "The bungalows dispersed along the surrounding man-made hills of the project contain their own private gardens with views towards the sea and the artificial lagoon introduced in the landscape design to augment the water front area and enhance the vantage points available. Inviting walkways trigger curiosity and transport the visitor on a promenade along the water channel; transparent and luminous, through what can be described as a Mediterranean village into a realm of discovery, en route for the sandy beaches planted with sculptural coconut trees.",
      "The 250,000 m2 resort is accessible by vehicles only to hotel drop-off area, the rest of the resort is experienced via golf carts aiming to ensure a LEED, sustainable, and green design through the reduction of noise pollution.",
      "On the coast, the JW Marriot sits majestically, a pocket of lush green and fresh blue lagoons it invites one to indulge and relax Venetian style.",
    ],
  },
  {
    slug: "inspired-by-tradition",
    name: "Inspired By Tradition",
    category: "Residential & Private",
    program: "Residential",
    location: "Doha - Qatar",
    country: "Qatar",
    completion: "2006 - Present",
    area: "2,000m²",
    cover: "/images/projects/inspired-by-tradition.jpg",
    gallery: [
      "/images/gallery/inspired-by-tradition-1.jpg",
      "/images/gallery/inspired-by-tradition-2.jpg",
      "/images/gallery/inspired-by-tradition-3.jpg",
    ],
    body: [
      "The landscape design of this residence follows the classical prototype of a Moroccan garden. Its style alternates between open and closed courtyards replete with water features that join the entire architecture in the warm tones of sunny and ocher colors. The key element of the concept is that the entire project is constructed upon an artificial lagoon overlooking the sea and contains a private beach that insures seclusion and serenity.",
    ],
  },
  {
    slug: "rural-escape",
    name: "Rural Escape",
    category: "Leisure Resorts & Hotels",
    program: "Leisure & resorts",
    location: "Batroun- Lebanon",
    country: "Lebanon",
    completion: "2006",
    area: "120,000m²",
    cover: "/images/projects/rural-escape.jpg",
    gallery: [
      "/images/gallery/rural-escape-1.jpg",
      "/images/gallery/rural-escape-2.jpg",
      "/images/gallery/rural-escape-3.jpg",
    ],
    body: [
      "Spread out over a typical Mediterranean terrain; characteristically rocky and sloped, a club and its corresponding facilities have been inserted into the hillside. Overlooking the coast, the beach of a profusely landscaped swimming pool sinks into its waters, creating natural inlets, in the continuous motion emblematic of sandy shorelines.",
      "The pool terminates in a generous cascade that tumbles hurriedly into a reflecting pool, and serves to seamlessly meld its glossy surface with that of the glinting sea gleaming in the distant horizon. In close pursuit of a children's pool, a water cascade bursts forth, enlivening the nearby playground with the bubbly sounds of splashing water.",
      "An amphitheater, tailored into the mountain, is treated naturally, in a gesture of total respect for the Levantine countryside. Its grandiose welcoming air is perfectly appropriate for event planning and marriage receptions. Sports activities as tennis and basketball courts, horseback riding and camping facilities do not fail to take up a major share of the site, whose assiduous thickets grant privacy and cool shade. An old church, charmingly unassuming, provides the focal nucleus for a luminous water plane, whose peripheries are bordered by the restored stone farmhouses, their red roofs sprawling horizontally in rambling timeless serenity.",
    ],
  },
  {
    slug: "urban-essence",
    name: "Urban Essence",
    category: "Urban planning",
    program: "Large-scale development & Urban Planning",
    location: "Beirut - Lebanon",
    country: "Lebanon",
    completion: "2006",
    area: "600,000m²",
    cover: "/images/projects/urban-essence.jpg",
    gallery: [
      "/images/gallery/urban-essence-1.jpg",
      "/images/gallery/urban-essence-2.jpg",
      "/images/gallery/urban-essence-3.jpg",
      "/images/gallery/urban-essence-4.jpg",
      "/images/gallery/urban-essence-5.jpg",
    ],
    body: [
      "Commissioned by Solidere to create the mandatory landscape setbacks in Beirut City Center, landscape guidelines were proposed to harmonize and regulate the treatment of hard and soft scape areas in the urban fabric spanning 1.9 ha with a built up area of approximately 4.69 million square meters.",
      "A focused study of the landscape setback was carried out for each concerned development block including setbacks of 2.5, 3.5, and 4.5 meters wide, to create a visually and spatially harmonious composition linking the private setback and public pavement, through the use of a grid working from the faï¿½ade to the pavement aiming to integrate and a unify the character of two adjacent spaces.",
      "The intervention is based on a grid pattern that could be manipulated and adjusted according to the specific requirements of each development block. The setback landscape design concept follows and extends the public sidewalk grid into the private blocks to combine them creating a relatively larger space with pedestrian priority and better streetscape views. The guidelines incorporate using two tiling materials including dark and light colored granite, where the boundaries of private property are identified through the 60cm wide dark grey granite strip running along the lot limit.",
      "In addition to the hardscape sidewalk tiling pattern, the softscape intervention consists of an internal row of trees of the same species, along with a second row of trees to provide proper shading to the streetscape and reinforce a pattern perpendicular to the buildings elevation. These green elements create a hybrid of hardscape and landscape adding more definition to the private space as well as both visual and physical connectivity.",
    ],
  },
  {
    slug: "a-royal-escape",
    name: "A Royal Escape",
    category: "Residential & Private",
    program: "Residential",
    location: "Riyadh - Saudi Arabia",
    country: "Saudi Arabia",
    completion: "2006",
    area: "24,000m²",
    cover: "/images/projects/a-royal-escape.jpg",
    gallery: [
      "/images/gallery/a-royal-escape-1.jpg",
      "/images/gallery/a-royal-escape-2.jpg",
      "/images/gallery/a-royal-escape-3.jpg",
      "/images/gallery/a-royal-escape-4.jpg",
      "/images/gallery/a-royal-escape-5.jpg",
      "/images/gallery/a-royal-escape-6.jpg",
    ],
    body: [
      "The unconventional concept for this royal retreat is unique among its kind. Innovative and daring, it turns the tables, upsetting the laws that govern the relationship between architecture and landscape design. In this role reversal, land wins the upper hand and architecture retreats underground acquiescing its secondary role. The insistent proposal gives unlimited reign for an immense garden from which one strolls to any part of the architecture underfoot. Peel off the top crust, and you gasp at the improbability of finding a sumptuous villa, a recreational club and state-of-the-art offices tucked underneath its luxuriant verdant skin. Pushing the envelope, the novel cave-like architecture becomes a sanctuary, hidden away from prying eyes, in this landscape game of hide-and-seek. Totally organic, not a single straight line interrupts the curvaceous nature of the interior and exterior pools, cascades and water planes. Gazebos and sinuous sand beaches add mystic spirituality to the cavernous constructions that break the rules, freeing the mind from the confines of predictability and propelling it into the fearless rationale of dreams, where landscape becomes earthen painting and architecture becomes sculptural art.",
    ],
  },
  {
    slug: "a-minimalist-approach",
    name: "A Minimalist Approach",
    category: "Commercial & Public Buildings",
    program: "Commercial & office building",
    location: "Kuwait City - Kuwait",
    country: "Kuwait",
    completion: "2005 - Present",
    area: "15,000m²",
    cover: "/images/projects/a-minimalist-approach.jpg",
    gallery: [
      "/images/gallery/a-minimalist-approach-1.jpg",
      "/images/gallery/a-minimalist-approach-2.jpg",
      "/images/gallery/a-minimalist-approach-3.jpg",
      "/images/gallery/a-minimalist-approach-4.jpg",
      "/images/gallery/a-minimalist-approach-5.jpg",
      "/images/gallery/a-minimalist-approach-6.jpg",
    ],
    body: [
      "This Mixed use complex is the Tallest high-rise in Kuwait city under the recognition of the Council of Tall Buildings and Urban Habitat (CTBUH). A landmark, prestigious, a destination, It sits at the intersection of the busiest, noisiest Carrefour in the city; an urban node.",
      "The landscaped area, although a small space in comparison to its backdrop, an intricate 10,000m2, can be considered undersized for such a massive high-rise proportionally, yet doesn't seize to be powerful, present and impressive.",
      "The landscape grid is a continuation of the architecture faï¿½ade; a link, a single language that binds the vertical and horizontal planes in one entity, symbiosis achieved through an extremely minimalist approach aiming to create a pure continuous space.",
      "The main piazza of this project opens up towards the busy Carrefour; this piazza is an outdoor extension of the mall and its amenities including restaurants, coffee shops, as well as commerce and recreational facilities. The conceptual approach revolved around the creation of an elevated platform at the edge of which sits a large water feature along with fountains filtering both noise and views creating subtle fenestrations aiming for a calm piazza that visitors can enjoy.",
      "The main attribute of the piazza is the long water feature placed at the periphery of the project, the water trickles down the wall, cascades and plays with the dynamic dancing fountain; it breaks and buffers the noise of the vehicular circulation as well as the views to the neighboring roads. Here water geometries become the main attraction.",
      "What renders this feature an impressive one is its 'sculpturesque' quality, making it a point of reference amidst the city. At the edge of this urban space stand four torches breathing flames, vertical counterpoints to this planar arrangement, symbolizing both power and existence.",
      "The space is a completely mineral one, a few rows of palms are scattered to accentuate the rhythm of the vertical facade on the ground. Grid oriented and sober, only two hardscape materials are featured in linear and concentric forms in the design, basalt stone and dark granite; strong, present, static and architectural these two materials complement the play between reflective and seamless surfaces and help achieve this graphical and innovative urban and urbane composition that exudes force.",
    ],
  },
  {
    slug: "a-coastal-retreat",
    name: "A Coastal Retreat",
    category: "Leisure Resorts & Hotels",
    program: "Leisure & resorts",
    location: "South of Beirut-Lebanon",
    country: "Lebanon",
    completion: "2005",
    area: "20,000m²",
    cover: "/images/projects/a-coastal-retreat.jpg",
    gallery: [
      "/images/gallery/a-coastal-retreat-1.jpg",
      "/images/gallery/a-coastal-retreat-2.jpg",
      "/images/gallery/a-coastal-retreat-3.jpg",
      "/images/gallery/a-coastal-retreat-4.jpg",
      "/images/gallery/a-coastal-retreat-5.jpg",
      "/images/gallery/a-coastal-retreat-6.jpg",
    ],
    body: [
      "Extending along a kilometer of the Lebanese southern coastline, this exclusive beach resort is nestled among exotic guava groves and is designed to open up on an untamed but tranquil sea and a magnificent setting sun. Gently slanting towards the sea, winding pathways invite visitorsto a contemplative walk or a refreshing swim in the sea.",
      "The organic aspects of this project grew from the dedication to make it as eco-friendly as possible, carving the entire landscape around the already existing vegetation, fully aware that luxury lies within nature.",
      "With its paradisiacal beach, the lush greenery and exotic fruiting trees surrounding this stretch of beachfront property made this project exotic from the onset. To create a true natural haven and complete the existing Eden-esque atmosphere, raw materials, such as YlangYlang, were shipped in from Bali.",
      "A strong, early coordination between the architectural and landscaping work allowed for an ideal outcome, with nature at its core. The soft landscape made up of lawns, exotic and flowering trees, and shrubs, all seem to engulf the hard landscape made up of pools, kids pools, sundecks, bungalows, and restaurants scattered across the resort and positioned to give beachgoers an idyllic view from every angle.",
      "The true jewels of this project however, are the personal, serviced bungalows, with private Jacuzzisoverlooking the sea and bubbling from a tailored garden that inspires comfort and escape. From these bungalows, we created a space that whisks visitors away to a destination far from the hustle and bustle of Beirut.",
    ],
  },
  {
    slug: "the-lab",
    name: "The Lab",
    category: "Universities & Schools",
    program: "Campus",
    location: "Beirut - Lebanon",
    country: "Lebanon",
    completion: "2005",
    area: "1,500m²",
    cover: "/images/projects/the-lab.jpg",
    gallery: [
      "/images/gallery/the-lab-1.jpg",
      "/images/gallery/the-lab-2.jpg",
      "/images/gallery/the-lab-3.jpg",
    ],
    body: [
      "A university campus with sprawling grass lawns is intersected by a main green spine that constitutes the internal avenue linking the university grounds. All buildings follow its stone paved set path, while the rest of the terrain is interspersed with simple but vast water features and water mirrors.",
    ],
  },
  {
    slug: "rural-spine",
    name: "Rural Spine",
    category: "Urban planning",
    program: "Large-scale development & Urban Planning",
    location: "Broummana - Lebanon",
    country: "Lebanon",
    completion: "2005",
    area: "20,000m²",
    cover: "/images/projects/rural-spine.jpg",
    gallery: [
      "/images/gallery/rural-spine-1.jpg",
      "/images/gallery/rural-spine-2.jpg",
      "/images/gallery/rural-spine-3.jpg",
      "/images/gallery/rural-spine-4.jpg",
      "/images/gallery/rural-spine-5.jpg",
      "/images/gallery/rural-spine-6.jpg",
    ],
    body: [
      "Upon municipal request, aiming to regenerate the urban plan of the oldest part of the village through new and improved urban guidelines, the mission was to recreate all the streetscape, where old Lebanese restored houses flanked the narrow spine of the existing road strip. In addition to implementing sidewalks, that previously had been non-existent, the design provided parking zones and gave priority to pedestrians.",
    ],
  },
  {
    slug: "modern-versailles",
    name: "Modern Versailles",
    category: "Residential & Private",
    program: "Residential",
    location: "Deir Intar - Lebanon",
    country: "Lebanon",
    completion: "2005",
    area: "100,000m²",
    cover: "/images/projects/modern-versailles.jpg",
    gallery: [],
    body: [],
  },
  {
    slug: "urban-square",
    name: "Urban Square",
    category: "Parks & Public gardens",
    program: "Parks &Public gardens",
    location: "Beirut - Lebanon",
    country: "Lebanon",
    completion: "2004",
    area: "5,000m²",
    cover: "/images/projects/urban-square.jpg",
    gallery: [
      "/images/gallery/urban-square-1.jpg",
      "/images/gallery/urban-square-2.jpg",
      "/images/gallery/urban-square-3.jpg",
      "/images/gallery/urban-square-4.jpg",
    ],
    body: [
      "A green breathing space alleviates the congested atmosphere of the capital through well placed children's playgrounds and water gardens that are surrounded by Jacaranda, Pine and Poplar trees. Love birds in artful cages are dispersed throughout this public garden that includes an open air amphitheater suitable for accommodating various special events.",
    ],
  },
  {
    slug: "rural-oasis",
    name: "Rural Oasis",
    category: "Residential & Private",
    program: "Residential",
    location: "Awcar - Lebanon",
    country: "Lebanon",
    completion: "1999",
    area: "1,500m²",
    cover: "/images/projects/rural-oasis.jpg",
    gallery: [
      "/images/gallery/rural-oasis-1.jpg",
      "/images/gallery/rural-oasis-2.jpg",
      "/images/gallery/rural-oasis-3.jpg",
      "/images/gallery/rural-oasis-4.jpg",
      "/images/gallery/rural-oasis-5.jpg",
    ],
    body: [
      "Located in a densely populated region just outside Beirut city this villa and garden are actually a villa and 4 gardens. Narrow and surrounded by walls, these patches of nature are not only introverted, but with the energy emanating from them, also introspective. The mazelike garden paths create a sense of wonder in what would otherwise be a space too small for amazement.",
      "Working on this project was a particular challenge, knowing that the garden was an afterthought, pushing the landscape architects into creating a one with a unique soul.",
      "As a small city garden, it left no room for chance and no detail too small, knowing full well that the sum total can add substantially to the overall energy of the garden. Special attention was paid to the volume of the plants, the size and texture of the foliage, as well as the color gradient, making sure everything was in perfect harmony to give one a sense of being embraced and cradled by the surroundings. The gardens radiate with an energy that cannot leave any visitor indifferent.",
      "Walking from one garden to another, the visitor goes through a succession of green spaces, where new elements appear, terraces planted with fruit bearing trees, big emerald green leafs juxtaposed with lime green shrubs, and, for a meditative pause, patios, pergolas, and built in sitting areas, all ideal to connect with this human sized garden.",
    ],
  },
  {
    slug: "juxtaposition-of-textures",
    name: "Juxtaposition Of Textures",
    category: "Roof gardens",
    program: "Roof gardens",
    location: "Beirut - Lebanon",
    country: "Lebanon",
    completion: "1999",
    area: "2,000m²",
    cover: "/images/projects/juxtaposition-of-textures.jpg",
    gallery: [
      "/images/gallery/juxtaposition-of-textures-1.jpg",
      "/images/gallery/juxtaposition-of-textures-2.jpg",
      "/images/gallery/juxtaposition-of-textures-3.jpg",
      "/images/gallery/juxtaposition-of-textures-4.jpg",
      "/images/gallery/juxtaposition-of-textures-5.jpg",
    ],
    body: [
      "At the headquarters of a banking firm in the city, a garden was created, but not in its traditional sense, given that the capacity for a landscape intervention was limited structurally speaking, the intervention was kept minimal. The garden created is composed of mainly three hardscape materials including crushed stone, pebbles and gravel, and comparable to a canvas, it does not evolve or breathe, yet remains vibrant thru its colors and textures.",
      "The concept behind the chosen composition is one inspired by the nature of the banking sector, a structured organized system and hence the juxtaposition of three main colors, surfaces, and materials was adopted. All terraces and roof gardens are visible due to the plunging views and visual fluidity amongst the differed levels. Each level is of a different feel, and every angle is also an entirely unique 3D experience, neither linear nor static, but instead composed of highly dynamic geometrics as light is absorbed and redistributed keeping it in constant flux.",
      "Zen, elegant, and timeless, similar to a puzzle of irregular shapes where no two pieces are alike combining to form a harmonious output, in this garden geometry is at play. Although we are not dealing with a conventional garden considering the absence of the soft-scape layer, this garden greatly encompasses body and presence allowing it to captivate those who visit it.",
    ],
  },
  {
    slug: "renaissance-of-a-garden",
    name: "Renaissance Of A Garden",
    category: "Universities & Schools",
    program: "Campus",
    location: "Beirut - Lebanon",
    country: "Lebanon",
    completion: "1998",
    area: "20,000m²",
    cover: "/images/projects/renaissance-of-a-garden.jpg",
    gallery: [
      "/images/gallery/renaissance-of-a-garden-1.jpg",
      "/images/gallery/renaissance-of-a-garden-2.jpg",
      "/images/gallery/renaissance-of-a-garden-3.jpg",
      "/images/gallery/renaissance-of-a-garden-4.jpg",
      "/images/gallery/renaissance-of-a-garden-5.jpg",
      "/images/gallery/renaissance-of-a-garden-6.jpg",
    ],
    body: [
      "The site for the French Embassy's former site is a landmark in Beirut. The buildings had all been remodelled to cater to the new school functions, and the existing gardens followed suit. A huge park with immense trees and dense shrubbery, complete with an amphitheatre for outdoor events, a swimming pool and fountains overlooks a shy view of the sea.",
    ],
  },
  {
    slug: "lagoon-amid-the-rocks",
    name: "Lagoon Amid The Rocks",
    category: "Residential & Private",
    program: "Residential",
    location: "Rabieh - Lebanon",
    country: "Lebanon",
    completion: "1998",
    area: "3,000m²",
    cover: "/images/projects/lagoon-amid-the-rocks.jpg",
    gallery: [
      "/images/gallery/lagoon-amid-the-rocks-1.jpg",
      "/images/gallery/lagoon-amid-the-rocks-2.jpg",
      "/images/gallery/lagoon-amid-the-rocks-3.jpg",
      "/images/gallery/lagoon-amid-the-rocks-4.jpg",
      "/images/gallery/lagoon-amid-the-rocks-5.jpg",
      "/images/gallery/lagoon-amid-the-rocks-6.jpg",
    ],
    body: [
      "Located amidst a densely populated area, this intimate niche, private and quiet, transports visitors to a place of tranquil bucolic charm. Nestled in a forest, this residence, along with its garden, spreads across a hill with existing rock formations, around which the landscape is sculpted and the pool is integrated.",
      "Amid rocks cracked by sun and time, rural fragrances, and an elegant pine tree forest, a smooth slope shelters this pastoral home from the eyes of the curious, with its charming olive tree roof garden, colorful Bougainvilleas, scented climbing plants, and fragrant magnolia, making this home an olfactory haven, among other things.",
      "From the charming house, the gradient naturally takes one down through a woodsy forest of carob, pine, and oak, following a stream that trickles from a pond down the rock formations. At its feet, as if in a streambed, a pool juxtaposes curves with the rough borders of rocks.",
      "Designing this project, meant keeping human intervention to a minimum, creating a landscape that seems like it has always been there. In fact, a lot of it has always been there. Most of the landscape design was done around the existing native vegetation, preserving the rich ecosystem that has evolved throughout the years.",
      "As such, there are no beaten paths. Every promenade takes one away to an undiscovered realm of green pleasure. With every step, the garden reveals itself: bridges, streams, lawns, and a beautiful pergola, lost between the trees, in perfect harmony with nature.",
      "Natural, romantic, and fluid, this garden truly has the heart of a forest.",
    ],
  },
  {
    slug: "an-urban-study",
    name: "An Urban Study",
    category: "Urban planning",
    program: "Large-scale development & Urban Planning",
    location: "Beirut - Lebanon",
    country: "Lebanon",
    completion: "1995",
    area: "60,000m²",
    cover: "/images/projects/an-urban-study.jpg",
    gallery: [
      "/images/gallery/an-urban-study-1.jpg",
      "/images/gallery/an-urban-study-2.jpg",
      "/images/gallery/an-urban-study-3.jpg",
      "/images/gallery/an-urban-study-4.jpg",
      "/images/gallery/an-urban-study-5.jpg",
    ],
    body: [
      "The program behind this intervention was the urban planning and rehabilitation of the luxury/residential Saifi Village quartier, the first commissioned by Solidere (The Lebanese Company for the Development and Reconstruction of Beirut Central District s.a.l) for restoration following the events of the war and political uprising. A joint effort was carried out between the landscape design team and urban planners to restore and create new spaces with a traditional touch reminiscent of the cultural heritage of the city.",
      'The brief consisted of the creation of a quartier rendered alive by youth, it vibrates and inspires. A template and a model for future developed areas, this multi-usage quartier includes art galleries, boutiques, restaurants, and plazas. It is a quartier with a "Neighborhood quality" amidst a busy city. With its large sidewalks permitting a smooth network of pedestrian tracks or trails, it is safe, familial, tranquil, and most importantly inviting, as it provokes the use of outdoor space.',
      "This urban planning study created guidelines that redefine the entire strategy of green zones in a part of Beirut that was the first to be restored after the war. The new guidelines gave priority to pedestrians, by focusing on large piazzas, pedestrian zones and landscaped squares, inserted harmoniously, to create a unified urban fabric, whose gardens and plazas link both public and private buildings.",
    ],
  },
  {
    slug: "lungs-of-the-city",
    name: "Lungs Of The City",
    category: "Parks & Public gardens",
    program: "Parks & Public gardens",
    location: "Beirut - Lebanon",
    country: "Lebanon",
    completion: "1995",
    area: "300,000m²",
    cover: "/images/projects/lungs-of-the-city.jpg",
    gallery: [
      "/images/gallery/lungs-of-the-city-1.jpg",
      "/images/gallery/lungs-of-the-city-2.jpg",
      "/images/gallery/lungs-of-the-city-3.jpg",
      "/images/gallery/lungs-of-the-city-4.jpg",
      "/images/gallery/lungs-of-the-city-5.jpg",
      "/images/gallery/lungs-of-the-city-6.jpg",
    ],
    body: [
      "As urban expansion takes over, little green spaces are left available for the people of Beirut, rendering public spaces one of two kinds; a place of clash or a place of convergence.",
      'One of the public spaces that always existed in Beirut is the pine forest or "Horsh" as is known to its people. However the natural landscape of the "Horsh" area has witnessed interference from external and internal factors, the former dating back to the beginning of the 1900\'s when the Ottomans planted pine trees to hold together the sandy dunes that once existed throughout the city of Beirut. And the latter, the rapid urban development which commenced at the beginning of the 1950\'s by the Lebanese state planning. Moreover, the start of the Lebanese civil war in the 1970\'s left the pine forest a barren, desolate place sitting on the edge of the city, that same place that was once engraved with the memories of the people who called the "Horsh" their home.',
      'In 1992, an international competition was held for the rehabilitation of the pine forest of Beirut. Fifty international companies bid for the grand prize; the targeted aim was to reintegrate the pine forest or "Horsh" into the lifestyle of the divided people of Beirut; and rendering the pine forest a melting pot of the various sects, ethnicities, and socio-economic classes. This concept was achieved through the regeneration and reclamation of the pine forest into what can only be described as a safe haven; a neutral recreational space where people of East and West Beirut unite.',
      "The Greening strategy of the pine forest aims at creating multi-functional educational spaces that display Beirut's biodiversity and carry an array of functions such as: an amphitheater, a children's play area, an oasis adorned with pergolas, botanical gardens, bird cages, rose gardens, picnic areas, and green lawns. These spaces are joined through interconnected walkways, all with intent to recreate an absent biodiversity and re-emerge the pioneer species, the end result of which, the recreation of a pine forest microclimate.",
      "The design lines are a combination of natural forms and axial continuations of the urban fabric adjacent to the designed lot. Aiming to create a landscape in motion and trigger an element of discovery, the design developed into organic forms with an interplay of levels and heights. These organic shapes transformed into artificial hills/mounds reminiscent of the sand dune landscape that once defined Beirut. These mounds produced vistas, seclusions, and perspective effects resulting in a playful ambiance. The dunes created rose up to twenty meters in height, the material of which was the rubble of the city following the events of the civil war. This dune-like landscape was created to give visitors a glimpse of what the landscape language was before urbanism took over. The intent of the design was to build on what once was and re-generate the forgotten landscape.",
      "The axial continuation was translated into a spine of two hundred Ficus trees meant to serve as a green canopy buffer from the noise and pollution of the aggressive urban atmosphere, all designed to give an element of sensitivity to the rough context in which this area sits. It is important to shed light on the fact that the success of the design is rooted in the preservation of the existing pine trees, the veterans of war, the jewels of the park, around which the design contours where sculpted to protect and integrate the existing vegetation.",
      "The softscape layers of the pine forest are diverse and are now home to various indigenous species of the area including: Arbutus unedo, Albizzia julibrissin, Acalypha wilkesiana, Acacia retinoide, Papaver, Plumbago capensis, Acacia selloviana, Delonix regia, Plumeria rubera, Lagestromia indica, Parkensonia sp, Russelia equestifolia, Agave Americana, Ceratonia siliqua, Hibiscus rosa sinsis, Thevitia peruviana, Ficus elastica, Gramine species, Nerium oleander, Schinus molle, Cupressus sempervirens, Eucalyptus, Bougainvillea, Cistus, Stenotapgrum secundatum and Pinus pinea.",
      "From the ruins of Beirut devastated by war, to the stitching of fragments of history, a thirty hectare space that holds the secrets of the past and allows nature to take over sits at the center of the city. Poetic promenades and natural seclusions bejeweled with 50 year old pine trees that seem to link the earth and sky are home to the green lungs of Beirut. As the sun sets on this urban park, the silent witnesses seem to cast their shadows on the neighboring mountains as if to give back to the city of Beirut, its most valuable possession, the pine forest.",
    ],
  },
  {
    slug: "cnts",
    name: "CNTS",
    category: "Commercial & Public Buildings",
    program: "Commercial & office building",
    location: "Arzew - Algeria",
    country: "Algeria",
    completion: "",
    area: "",
    cover: "/images/projects/cnts.jpg",
    gallery: [
      "/images/gallery/cnts-1.jpg",
      "/images/gallery/cnts-2.jpg",
      "/images/gallery/cnts-3.jpg",
    ],
    body: [
      "This national center of spatial technology is designed with a high-tech futuristic approach in mind in both its architecture and landscape treatment. The whole intent is to give the visitors a feel of a modern outstanding space.",
      "The Landscape architectural approach is one of a graphic, minimalist, and spatial nature meant to impress the visitor with features including a one hundred meter in length water mirror that sits central to the space.",
      "The landscape is worked as a bold space interlocked with the architecture; they work together as a homogenous whole. It is not a landscape in the traditional sense but instead, a response to the architectural language that surrounds it through its immense pure piazzas and massive water mirrors, it is meant to integrate the surrounding buildings in a modernist environment.",
    ],
  },
  {
    slug: "the-whisper-of-water",
    name: "The Whisper Of Water",
    category: "Residential & Private",
    program: "Residential",
    location: "-",
    country: "Lebanon",
    completion: "",
    area: "",
    cover: "/images/projects/the-whisper-of-water.jpg",
    gallery: [
      "/images/gallery/the-whisper-of-water-1.jpg",
      "/images/gallery/the-whisper-of-water-2.jpg",
      "/images/gallery/the-whisper-of-water-3.jpg",
      "/images/gallery/the-whisper-of-water-4.jpg",
      "/images/gallery/the-whisper-of-water-5.jpg",
      "/images/gallery/the-whisper-of-water-6.jpg",
    ],
    body: [],
  },
  {
    slug: "ay-house",
    name: "Ay House",
    category: "Residential & Private",
    program: "Residential",
    location: "Faqra - Lebanon",
    country: "Lebanon",
    completion: "",
    area: "",
    cover: "/images/projects/ay-house.jpg",
    gallery: [
      "/images/gallery/ay-house-1.jpg",
      "/images/gallery/ay-house-2.jpg",
      "/images/gallery/ay-house-3.jpg",
      "/images/gallery/ay-house-4.jpg",
      "/images/gallery/ay-house-5.jpg",
      "/images/gallery/ay-house-6.jpg",
    ],
    body: [],
  },
];

export const categories = [
  {
    name: "Residential & Private",
    blurb:
      "Private gardens, villas, palaces and residential towers, where the landscape is shaped around how a family actually lives outdoors.",
    count: 19,
    image: "/images/projects/zen-symmetry.jpg",
  },
  {
    name: "Leisure Resorts & Hotels",
    blurb:
      "Beach and mountain resorts, hotels and marinas, planned around arrival sequences, water and the long view.",
    count: 7,
    image: "/images/projects/basic-sensations.jpg",
  },
  {
    name: "Urban planning",
    blurb:
      "Masterplans, streetscapes and city-scale frameworks that set the structure, circulation and planting language for whole districts.",
    count: 4,
    image: "/images/projects/kapsark.jpg",
  },
  {
    name: "Parks & Public gardens",
    blurb:
      "Public parks and civic gardens designed to carry heavy daily use while giving a city back its green lung.",
    count: 4,
    image: "/images/projects/kings-monument-park.jpg",
  },
  {
    name: "Commercial & Public Buildings",
    blurb:
      "Corporate headquarters, office complexes and institutional grounds where landscape carries the building's public face.",
    count: 4,
    image: "/images/projects/breaking-linearity.jpg",
  },
  {
    name: "Roof gardens",
    blurb:
      "Rooftop and terrace gardens engineered within tight loads and depths, turning unused slabs into usable outdoor rooms.",
    count: 2,
    image: "/images/projects/linear-transparency.jpg",
  },
  {
    name: "Universities & Schools",
    blurb:
      "Campus landscapes and courtyards built for movement between buildings, shade, and places to sit between classes.",
    count: 2,
    image: "/images/projects/the-lab.jpg",
  },
];

export const gallery = [
  {
    src: "/images/gallery/a-magical-setting-1.jpg",
    project: "A Magical Setting",
    location: "Faqra - Lebanon",
    category: "Residential & Private",
  },
  {
    src: "/images/gallery/a-magical-setting-2.jpg",
    project: "A Magical Setting",
    location: "Faqra - Lebanon",
    category: "Residential & Private",
  },
  {
    src: "/images/gallery/a-magical-setting-3.jpg",
    project: "A Magical Setting",
    location: "Faqra - Lebanon",
    category: "Residential & Private",
  },
  {
    src: "/images/gallery/a-magical-setting-4.jpg",
    project: "A Magical Setting",
    location: "Faqra - Lebanon",
    category: "Residential & Private",
  },
  {
    src: "/images/gallery/a-magical-setting-5.jpg",
    project: "A Magical Setting",
    location: "Faqra - Lebanon",
    category: "Residential & Private",
  },
  {
    src: "/images/gallery/a-magical-setting-6.jpg",
    project: "A Magical Setting",
    location: "Faqra - Lebanon",
    category: "Residential & Private",
  },
  {
    src: "/images/gallery/this-is-not-a-framed-garden-1.jpg",
    project: "This Is Not A Framed Garden",
    location: "Bsalim - Lebanon",
    category: "Residential & Private",
  },
  {
    src: "/images/gallery/this-is-not-a-framed-garden-2.jpg",
    project: "This Is Not A Framed Garden",
    location: "Bsalim - Lebanon",
    category: "Residential & Private",
  },
  {
    src: "/images/gallery/this-is-not-a-framed-garden-3.jpg",
    project: "This Is Not A Framed Garden",
    location: "Bsalim - Lebanon",
    category: "Residential & Private",
  },
  {
    src: "/images/gallery/this-is-not-a-framed-garden-4.jpg",
    project: "This Is Not A Framed Garden",
    location: "Bsalim - Lebanon",
    category: "Residential & Private",
  },
  {
    src: "/images/gallery/this-is-not-a-framed-garden-5.jpg",
    project: "This Is Not A Framed Garden",
    location: "Bsalim - Lebanon",
    category: "Residential & Private",
  },
  {
    src: "/images/gallery/this-is-not-a-framed-garden-6.jpg",
    project: "This Is Not A Framed Garden",
    location: "Bsalim - Lebanon",
    category: "Residential & Private",
  },
  {
    src: "/images/gallery/vanishing-point-1.jpg",
    project: "Vanishing Point",
    location: "Aley - Lebanon",
    category: "Residential & Private",
  },
  {
    src: "/images/gallery/vanishing-point-2.jpg",
    project: "Vanishing Point",
    location: "Aley - Lebanon",
    category: "Residential & Private",
  },
  {
    src: "/images/gallery/vanishing-point-3.jpg",
    project: "Vanishing Point",
    location: "Aley - Lebanon",
    category: "Residential & Private",
  },
  {
    src: "/images/gallery/vanishing-point-4.jpg",
    project: "Vanishing Point",
    location: "Aley - Lebanon",
    category: "Residential & Private",
  },
  {
    src: "/images/gallery/vanishing-point-5.jpg",
    project: "Vanishing Point",
    location: "Aley - Lebanon",
    category: "Residential & Private",
  },
  {
    src: "/images/gallery/vanishing-point-6.jpg",
    project: "Vanishing Point",
    location: "Aley - Lebanon",
    category: "Residential & Private",
  },
  {
    src: "/images/gallery/breaking-linearity-1.jpg",
    project: "Breaking Linearity",
    location: "Algiers - Algeria",
    category: "Commercial & Public Buildings",
  },
  {
    src: "/images/gallery/breaking-linearity-2.jpg",
    project: "Breaking Linearity",
    location: "Algiers - Algeria",
    category: "Commercial & Public Buildings",
  },
  {
    src: "/images/gallery/breaking-linearity-3.jpg",
    project: "Breaking Linearity",
    location: "Algiers - Algeria",
    category: "Commercial & Public Buildings",
  },
  {
    src: "/images/gallery/breaking-linearity-4.jpg",
    project: "Breaking Linearity",
    location: "Algiers - Algeria",
    category: "Commercial & Public Buildings",
  },
  {
    src: "/images/gallery/breaking-linearity-5.jpg",
    project: "Breaking Linearity",
    location: "Algiers - Algeria",
    category: "Commercial & Public Buildings",
  },
  {
    src: "/images/gallery/green-corridor-1.jpg",
    project: "Green Corridor",
    location: "Beirut - Lebanon",
    category: "Residential & Private",
  },
  {
    src: "/images/gallery/green-corridor-2.jpg",
    project: "Green Corridor",
    location: "Beirut - Lebanon",
    category: "Residential & Private",
  },
  {
    src: "/images/gallery/green-corridor-3.jpg",
    project: "Green Corridor",
    location: "Beirut - Lebanon",
    category: "Residential & Private",
  },
  {
    src: "/images/gallery/green-corridor-4.jpg",
    project: "Green Corridor",
    location: "Beirut - Lebanon",
    category: "Residential & Private",
  },
  {
    src: "/images/gallery/green-corridor-5.jpg",
    project: "Green Corridor",
    location: "Beirut - Lebanon",
    category: "Residential & Private",
  },
  {
    src: "/images/gallery/green-corridor-6.jpg",
    project: "Green Corridor",
    location: "Beirut - Lebanon",
    category: "Residential & Private",
  },
  {
    src: "/images/gallery/kings-monument-park-1.jpg",
    project: "King's Monument Park",
    location: "Thuwal - Saudi Arabia",
    category: "Parks & Public gardens",
  },
  {
    src: "/images/gallery/kings-monument-park-2.jpg",
    project: "King's Monument Park",
    location: "Thuwal - Saudi Arabia",
    category: "Parks & Public gardens",
  },
  {
    src: "/images/gallery/kings-monument-park-3.jpg",
    project: "King's Monument Park",
    location: "Thuwal - Saudi Arabia",
    category: "Parks & Public gardens",
  },
  {
    src: "/images/gallery/kings-monument-park-4.jpg",
    project: "King's Monument Park",
    location: "Thuwal - Saudi Arabia",
    category: "Parks & Public gardens",
  },
  {
    src: "/images/gallery/kings-monument-park-5.jpg",
    project: "King's Monument Park",
    location: "Thuwal - Saudi Arabia",
    category: "Parks & Public gardens",
  },
  {
    src: "/images/gallery/kings-monument-park-6.jpg",
    project: "King's Monument Park",
    location: "Thuwal - Saudi Arabia",
    category: "Parks & Public gardens",
  },
  {
    src: "/images/gallery/memories-of-the-past-1.jpg",
    project: "Memories Of The Past",
    location: "Baakline - Lebanon",
    category: "Residential & Private",
  },
  {
    src: "/images/gallery/memories-of-the-past-2.jpg",
    project: "Memories Of The Past",
    location: "Baakline - Lebanon",
    category: "Residential & Private",
  },
  {
    src: "/images/gallery/memories-of-the-past-3.jpg",
    project: "Memories Of The Past",
    location: "Baakline - Lebanon",
    category: "Residential & Private",
  },
  {
    src: "/images/gallery/sophisticated-geometry-1.jpg",
    project: "Sophisticated Geometry",
    location: "Beirut - Lebanon",
    category: "Residential & Private",
  },
  {
    src: "/images/gallery/sophisticated-geometry-2.jpg",
    project: "Sophisticated Geometry",
    location: "Beirut - Lebanon",
    category: "Residential & Private",
  },
  {
    src: "/images/gallery/sophisticated-geometry-3.jpg",
    project: "Sophisticated Geometry",
    location: "Beirut - Lebanon",
    category: "Residential & Private",
  },
  {
    src: "/images/gallery/the-pearl-villa-1.jpg",
    project: "The Pearl Villa",
    location: "Doha - Qatar",
    category: "Residential & Private",
  },
  {
    src: "/images/gallery/the-pearl-villa-2.jpg",
    project: "The Pearl Villa",
    location: "Doha - Qatar",
    category: "Residential & Private",
  },
  {
    src: "/images/gallery/the-pearl-villa-3.jpg",
    project: "The Pearl Villa",
    location: "Doha - Qatar",
    category: "Residential & Private",
  },
  {
    src: "/images/gallery/kapsark-1.jpg",
    project: "Kapsark",
    location: "Riyadh - Saudi Arabia",
    category: "Urban planning",
  },
  {
    src: "/images/gallery/kapsark-2.jpg",
    project: "Kapsark",
    location: "Riyadh - Saudi Arabia",
    category: "Urban planning",
  },
  {
    src: "/images/gallery/kapsark-3.jpg",
    project: "Kapsark",
    location: "Riyadh - Saudi Arabia",
    category: "Urban planning",
  },
  {
    src: "/images/gallery/kapsark-4.jpg",
    project: "Kapsark",
    location: "Riyadh - Saudi Arabia",
    category: "Urban planning",
  },
  {
    src: "/images/gallery/kapsark-5.jpg",
    project: "Kapsark",
    location: "Riyadh - Saudi Arabia",
    category: "Urban planning",
  },
  {
    src: "/images/gallery/a-classical-spirit-1.jpg",
    project: "A Classical Spirit",
    location: "Doha - Qatar",
    category: "Residential & Private",
  },
  {
    src: "/images/gallery/a-classical-spirit-2.jpg",
    project: "A Classical Spirit",
    location: "Doha - Qatar",
    category: "Residential & Private",
  },
  {
    src: "/images/gallery/a-classical-spirit-3.jpg",
    project: "A Classical Spirit",
    location: "Doha - Qatar",
    category: "Residential & Private",
  },
  {
    src: "/images/gallery/a-classical-spirit-4.jpg",
    project: "A Classical Spirit",
    location: "Doha - Qatar",
    category: "Residential & Private",
  },
  {
    src: "/images/gallery/a-classical-spirit-5.jpg",
    project: "A Classical Spirit",
    location: "Doha - Qatar",
    category: "Residential & Private",
  },
  {
    src: "/images/gallery/a-classical-spirit-6.jpg",
    project: "A Classical Spirit",
    location: "Doha - Qatar",
    category: "Residential & Private",
  },
  {
    src: "/images/gallery/moroccan-touch-1.jpg",
    project: "Moroccan Touch",
    location: "Doha- Qatar",
    category: "Residential & Private",
  },
  {
    src: "/images/gallery/moroccan-touch-2.jpg",
    project: "Moroccan Touch",
    location: "Doha- Qatar",
    category: "Residential & Private",
  },
  {
    src: "/images/gallery/moroccan-touch-3.jpg",
    project: "Moroccan Touch",
    location: "Doha- Qatar",
    category: "Residential & Private",
  },
  {
    src: "/images/gallery/moroccan-touch-4.jpg",
    project: "Moroccan Touch",
    location: "Doha- Qatar",
    category: "Residential & Private",
  },
  {
    src: "/images/gallery/moroccan-touch-5.jpg",
    project: "Moroccan Touch",
    location: "Doha- Qatar",
    category: "Residential & Private",
  },
  {
    src: "/images/gallery/moroccan-touch-6.jpg",
    project: "Moroccan Touch",
    location: "Doha- Qatar",
    category: "Residential & Private",
  },
  {
    src: "/images/gallery/linear-transparency-1.jpg",
    project: "Linear Transparency",
    location: "Beirut - Lebanon",
    category: "Roof gardens",
  },
  {
    src: "/images/gallery/linear-transparency-2.jpg",
    project: "Linear Transparency",
    location: "Beirut - Lebanon",
    category: "Roof gardens",
  },
  {
    src: "/images/gallery/linear-transparency-3.jpg",
    project: "Linear Transparency",
    location: "Beirut - Lebanon",
    category: "Roof gardens",
  },
  {
    src: "/images/gallery/linear-transparency-4.jpg",
    project: "Linear Transparency",
    location: "Beirut - Lebanon",
    category: "Roof gardens",
  },
  {
    src: "/images/gallery/linear-transparency-5.jpg",
    project: "Linear Transparency",
    location: "Beirut - Lebanon",
    category: "Roof gardens",
  },
  {
    src: "/images/gallery/linear-transparency-6.jpg",
    project: "Linear Transparency",
    location: "Beirut - Lebanon",
    category: "Roof gardens",
  },
  {
    src: "/images/gallery/basic-sensations-1.jpg",
    project: "Basic Sensations",
    location: "Dammam - Saudi Arabia",
    category: "Leisure Resorts & Hotels",
  },
  {
    src: "/images/gallery/basic-sensations-2.jpg",
    project: "Basic Sensations",
    location: "Dammam - Saudi Arabia",
    category: "Leisure Resorts & Hotels",
  },
  {
    src: "/images/gallery/basic-sensations-3.jpg",
    project: "Basic Sensations",
    location: "Dammam - Saudi Arabia",
    category: "Leisure Resorts & Hotels",
  },
  {
    src: "/images/gallery/basic-sensations-4.jpg",
    project: "Basic Sensations",
    location: "Dammam - Saudi Arabia",
    category: "Leisure Resorts & Hotels",
  },
  {
    src: "/images/gallery/basic-sensations-5.jpg",
    project: "Basic Sensations",
    location: "Dammam - Saudi Arabia",
    category: "Leisure Resorts & Hotels",
  },
  {
    src: "/images/gallery/basic-sensations-6.jpg",
    project: "Basic Sensations",
    location: "Dammam - Saudi Arabia",
    category: "Leisure Resorts & Hotels",
  },
  {
    src: "/images/gallery/mediterranean-venice-1.jpg",
    project: "Mediterranean Venice",
    location: "Doha - Qatar",
    category: "Leisure Resorts & Hotels",
  },
  {
    src: "/images/gallery/mediterranean-venice-2.jpg",
    project: "Mediterranean Venice",
    location: "Doha - Qatar",
    category: "Leisure Resorts & Hotels",
  },
  {
    src: "/images/gallery/mediterranean-venice-3.jpg",
    project: "Mediterranean Venice",
    location: "Doha - Qatar",
    category: "Leisure Resorts & Hotels",
  },
  {
    src: "/images/gallery/mediterranean-venice-4.jpg",
    project: "Mediterranean Venice",
    location: "Doha - Qatar",
    category: "Leisure Resorts & Hotels",
  },
  {
    src: "/images/gallery/mediterranean-venice-5.jpg",
    project: "Mediterranean Venice",
    location: "Doha - Qatar",
    category: "Leisure Resorts & Hotels",
  },
  {
    src: "/images/gallery/mediterranean-venice-6.jpg",
    project: "Mediterranean Venice",
    location: "Doha - Qatar",
    category: "Leisure Resorts & Hotels",
  },
  {
    src: "/images/gallery/summer-retreat-1.jpg",
    project: "Summer Retreat",
    location: "Aqaba - Jordan",
    category: "Leisure Resorts & Hotels",
  },
  {
    src: "/images/gallery/summer-retreat-2.jpg",
    project: "Summer Retreat",
    location: "Aqaba - Jordan",
    category: "Leisure Resorts & Hotels",
  },
  {
    src: "/images/gallery/eagles-nest-1.jpg",
    project: "Eagles Nest",
    location: "Cedars - Lebanon",
    category: "Residential & Private",
  },
  {
    src: "/images/gallery/eagles-nest-2.jpg",
    project: "Eagles Nest",
    location: "Cedars - Lebanon",
    category: "Residential & Private",
  },
  {
    src: "/images/gallery/eagles-nest-3.jpg",
    project: "Eagles Nest",
    location: "Cedars - Lebanon",
    category: "Residential & Private",
  },
  {
    src: "/images/gallery/eagles-nest-4.jpg",
    project: "Eagles Nest",
    location: "Cedars - Lebanon",
    category: "Residential & Private",
  },
  {
    src: "/images/gallery/parcel-y-1.jpg",
    project: "Parcel Y",
    location: "Aqaba - Jordan",
    category: "Residential & Private",
  },
  {
    src: "/images/gallery/parcel-y-2.jpg",
    project: "Parcel Y",
    location: "Aqaba - Jordan",
    category: "Residential & Private",
  },
  {
    src: "/images/gallery/parcel-y-3.jpg",
    project: "Parcel Y",
    location: "Aqaba - Jordan",
    category: "Residential & Private",
  },
  {
    src: "/images/gallery/parcel-y-4.jpg",
    project: "Parcel Y",
    location: "Aqaba - Jordan",
    category: "Residential & Private",
  },
  {
    src: "/images/gallery/parcel-y-5.jpg",
    project: "Parcel Y",
    location: "Aqaba - Jordan",
    category: "Residential & Private",
  },
  {
    src: "/images/gallery/parcel-y-6.jpg",
    project: "Parcel Y",
    location: "Aqaba - Jordan",
    category: "Residential & Private",
  },
  {
    src: "/images/gallery/the-green-fort-1.jpg",
    project: "The Green Fort",
    location: "Aqaba - Jordan",
    category: "Leisure Resorts & Hotels",
  },
  {
    src: "/images/gallery/the-green-fort-2.jpg",
    project: "The Green Fort",
    location: "Aqaba - Jordan",
    category: "Leisure Resorts & Hotels",
  },
  {
    src: "/images/gallery/the-green-fort-3.jpg",
    project: "The Green Fort",
    location: "Aqaba - Jordan",
    category: "Leisure Resorts & Hotels",
  },
  {
    src: "/images/gallery/the-green-fort-4.jpg",
    project: "The Green Fort",
    location: "Aqaba - Jordan",
    category: "Leisure Resorts & Hotels",
  },
  {
    src: "/images/gallery/the-green-fort-5.jpg",
    project: "The Green Fort",
    location: "Aqaba - Jordan",
    category: "Leisure Resorts & Hotels",
  },
  {
    src: "/images/gallery/the-green-fort-6.jpg",
    project: "The Green Fort",
    location: "Aqaba - Jordan",
    category: "Leisure Resorts & Hotels",
  },
  {
    src: "/images/gallery/between-two-worlds-1.jpg",
    project: "Between Two Worlds",
    location: "Mansourieh - Lebanon",
    category: "Commercial & Public Buildings",
  },
  {
    src: "/images/gallery/between-two-worlds-2.jpg",
    project: "Between Two Worlds",
    location: "Mansourieh - Lebanon",
    category: "Commercial & Public Buildings",
  },
  {
    src: "/images/gallery/between-two-worlds-3.jpg",
    project: "Between Two Worlds",
    location: "Mansourieh - Lebanon",
    category: "Commercial & Public Buildings",
  },
  {
    src: "/images/gallery/between-two-worlds-4.jpg",
    project: "Between Two Worlds",
    location: "Mansourieh - Lebanon",
    category: "Commercial & Public Buildings",
  },
  {
    src: "/images/gallery/between-two-worlds-5.jpg",
    project: "Between Two Worlds",
    location: "Mansourieh - Lebanon",
    category: "Commercial & Public Buildings",
  },
  {
    src: "/images/gallery/between-two-worlds-6.jpg",
    project: "Between Two Worlds",
    location: "Mansourieh - Lebanon",
    category: "Commercial & Public Buildings",
  },
  {
    src: "/images/gallery/the-diagonal-1.jpg",
    project: "The Diagonal",
    location: "Tripoli - Lebanon",
    category: "Parks & Public gardens",
  },
  {
    src: "/images/gallery/the-diagonal-2.jpg",
    project: "The Diagonal",
    location: "Tripoli - Lebanon",
    category: "Parks & Public gardens",
  },
  {
    src: "/images/gallery/the-diagonal-3.jpg",
    project: "The Diagonal",
    location: "Tripoli - Lebanon",
    category: "Parks & Public gardens",
  },
  {
    src: "/images/gallery/the-diagonal-4.jpg",
    project: "The Diagonal",
    location: "Tripoli - Lebanon",
    category: "Parks & Public gardens",
  },
  {
    src: "/images/gallery/the-diagonal-5.jpg",
    project: "The Diagonal",
    location: "Tripoli - Lebanon",
    category: "Parks & Public gardens",
  },
  {
    src: "/images/gallery/the-diagonal-6.jpg",
    project: "The Diagonal",
    location: "Tripoli - Lebanon",
    category: "Parks & Public gardens",
  },
  {
    src: "/images/gallery/on-the-coast-1.jpg",
    project: "On The Coast",
    location: "Abu Dhabi - United Arab Emirates",
    category: "Leisure Resorts & Hotels",
  },
  {
    src: "/images/gallery/on-the-coast-2.jpg",
    project: "On The Coast",
    location: "Abu Dhabi - United Arab Emirates",
    category: "Leisure Resorts & Hotels",
  },
  {
    src: "/images/gallery/on-the-coast-3.jpg",
    project: "On The Coast",
    location: "Abu Dhabi - United Arab Emirates",
    category: "Leisure Resorts & Hotels",
  },
  {
    src: "/images/gallery/on-the-coast-4.jpg",
    project: "On The Coast",
    location: "Abu Dhabi - United Arab Emirates",
    category: "Leisure Resorts & Hotels",
  },
  {
    src: "/images/gallery/on-the-coast-5.jpg",
    project: "On The Coast",
    location: "Abu Dhabi - United Arab Emirates",
    category: "Leisure Resorts & Hotels",
  },
  {
    src: "/images/gallery/inspired-by-tradition-1.jpg",
    project: "Inspired By Tradition",
    location: "Doha - Qatar",
    category: "Residential & Private",
  },
  {
    src: "/images/gallery/inspired-by-tradition-2.jpg",
    project: "Inspired By Tradition",
    location: "Doha - Qatar",
    category: "Residential & Private",
  },
  {
    src: "/images/gallery/inspired-by-tradition-3.jpg",
    project: "Inspired By Tradition",
    location: "Doha - Qatar",
    category: "Residential & Private",
  },
  {
    src: "/images/gallery/rural-escape-1.jpg",
    project: "Rural Escape",
    location: "Batroun- Lebanon",
    category: "Leisure Resorts & Hotels",
  },
  {
    src: "/images/gallery/rural-escape-2.jpg",
    project: "Rural Escape",
    location: "Batroun- Lebanon",
    category: "Leisure Resorts & Hotels",
  },
  {
    src: "/images/gallery/rural-escape-3.jpg",
    project: "Rural Escape",
    location: "Batroun- Lebanon",
    category: "Leisure Resorts & Hotels",
  },
  {
    src: "/images/gallery/urban-essence-1.jpg",
    project: "Urban Essence",
    location: "Beirut - Lebanon",
    category: "Urban planning",
  },
  {
    src: "/images/gallery/urban-essence-2.jpg",
    project: "Urban Essence",
    location: "Beirut - Lebanon",
    category: "Urban planning",
  },
  {
    src: "/images/gallery/urban-essence-3.jpg",
    project: "Urban Essence",
    location: "Beirut - Lebanon",
    category: "Urban planning",
  },
  {
    src: "/images/gallery/urban-essence-4.jpg",
    project: "Urban Essence",
    location: "Beirut - Lebanon",
    category: "Urban planning",
  },
  {
    src: "/images/gallery/urban-essence-5.jpg",
    project: "Urban Essence",
    location: "Beirut - Lebanon",
    category: "Urban planning",
  },
  {
    src: "/images/gallery/a-royal-escape-1.jpg",
    project: "A Royal Escape",
    location: "Riyadh - Saudi Arabia",
    category: "Residential & Private",
  },
  {
    src: "/images/gallery/a-royal-escape-2.jpg",
    project: "A Royal Escape",
    location: "Riyadh - Saudi Arabia",
    category: "Residential & Private",
  },
  {
    src: "/images/gallery/a-royal-escape-3.jpg",
    project: "A Royal Escape",
    location: "Riyadh - Saudi Arabia",
    category: "Residential & Private",
  },
  {
    src: "/images/gallery/a-royal-escape-4.jpg",
    project: "A Royal Escape",
    location: "Riyadh - Saudi Arabia",
    category: "Residential & Private",
  },
  {
    src: "/images/gallery/a-royal-escape-5.jpg",
    project: "A Royal Escape",
    location: "Riyadh - Saudi Arabia",
    category: "Residential & Private",
  },
  {
    src: "/images/gallery/a-royal-escape-6.jpg",
    project: "A Royal Escape",
    location: "Riyadh - Saudi Arabia",
    category: "Residential & Private",
  },
  {
    src: "/images/gallery/a-minimalist-approach-1.jpg",
    project: "A Minimalist Approach",
    location: "Kuwait City - Kuwait",
    category: "Commercial & Public Buildings",
  },
  {
    src: "/images/gallery/a-minimalist-approach-2.jpg",
    project: "A Minimalist Approach",
    location: "Kuwait City - Kuwait",
    category: "Commercial & Public Buildings",
  },
  {
    src: "/images/gallery/a-minimalist-approach-3.jpg",
    project: "A Minimalist Approach",
    location: "Kuwait City - Kuwait",
    category: "Commercial & Public Buildings",
  },
  {
    src: "/images/gallery/a-minimalist-approach-4.jpg",
    project: "A Minimalist Approach",
    location: "Kuwait City - Kuwait",
    category: "Commercial & Public Buildings",
  },
  {
    src: "/images/gallery/a-minimalist-approach-5.jpg",
    project: "A Minimalist Approach",
    location: "Kuwait City - Kuwait",
    category: "Commercial & Public Buildings",
  },
  {
    src: "/images/gallery/a-minimalist-approach-6.jpg",
    project: "A Minimalist Approach",
    location: "Kuwait City - Kuwait",
    category: "Commercial & Public Buildings",
  },
  {
    src: "/images/gallery/a-coastal-retreat-1.jpg",
    project: "A Coastal Retreat",
    location: "South of Beirut-Lebanon",
    category: "Leisure Resorts & Hotels",
  },
  {
    src: "/images/gallery/a-coastal-retreat-2.jpg",
    project: "A Coastal Retreat",
    location: "South of Beirut-Lebanon",
    category: "Leisure Resorts & Hotels",
  },
  {
    src: "/images/gallery/a-coastal-retreat-3.jpg",
    project: "A Coastal Retreat",
    location: "South of Beirut-Lebanon",
    category: "Leisure Resorts & Hotels",
  },
  {
    src: "/images/gallery/a-coastal-retreat-4.jpg",
    project: "A Coastal Retreat",
    location: "South of Beirut-Lebanon",
    category: "Leisure Resorts & Hotels",
  },
  {
    src: "/images/gallery/a-coastal-retreat-5.jpg",
    project: "A Coastal Retreat",
    location: "South of Beirut-Lebanon",
    category: "Leisure Resorts & Hotels",
  },
  {
    src: "/images/gallery/a-coastal-retreat-6.jpg",
    project: "A Coastal Retreat",
    location: "South of Beirut-Lebanon",
    category: "Leisure Resorts & Hotels",
  },
  {
    src: "/images/gallery/the-lab-1.jpg",
    project: "The Lab",
    location: "Beirut - Lebanon",
    category: "Universities & Schools",
  },
  {
    src: "/images/gallery/the-lab-2.jpg",
    project: "The Lab",
    location: "Beirut - Lebanon",
    category: "Universities & Schools",
  },
  {
    src: "/images/gallery/the-lab-3.jpg",
    project: "The Lab",
    location: "Beirut - Lebanon",
    category: "Universities & Schools",
  },
  {
    src: "/images/gallery/rural-spine-1.jpg",
    project: "Rural Spine",
    location: "Broummana - Lebanon",
    category: "Urban planning",
  },
  {
    src: "/images/gallery/rural-spine-2.jpg",
    project: "Rural Spine",
    location: "Broummana - Lebanon",
    category: "Urban planning",
  },
  {
    src: "/images/gallery/rural-spine-3.jpg",
    project: "Rural Spine",
    location: "Broummana - Lebanon",
    category: "Urban planning",
  },
  {
    src: "/images/gallery/rural-spine-4.jpg",
    project: "Rural Spine",
    location: "Broummana - Lebanon",
    category: "Urban planning",
  },
  {
    src: "/images/gallery/rural-spine-5.jpg",
    project: "Rural Spine",
    location: "Broummana - Lebanon",
    category: "Urban planning",
  },
  {
    src: "/images/gallery/rural-spine-6.jpg",
    project: "Rural Spine",
    location: "Broummana - Lebanon",
    category: "Urban planning",
  },
  {
    src: "/images/gallery/urban-square-1.jpg",
    project: "Urban Square",
    location: "Beirut - Lebanon",
    category: "Parks & Public gardens",
  },
  {
    src: "/images/gallery/urban-square-2.jpg",
    project: "Urban Square",
    location: "Beirut - Lebanon",
    category: "Parks & Public gardens",
  },
  {
    src: "/images/gallery/urban-square-3.jpg",
    project: "Urban Square",
    location: "Beirut - Lebanon",
    category: "Parks & Public gardens",
  },
  {
    src: "/images/gallery/urban-square-4.jpg",
    project: "Urban Square",
    location: "Beirut - Lebanon",
    category: "Parks & Public gardens",
  },
  {
    src: "/images/gallery/rural-oasis-1.jpg",
    project: "Rural Oasis",
    location: "Awcar - Lebanon",
    category: "Residential & Private",
  },
  {
    src: "/images/gallery/rural-oasis-2.jpg",
    project: "Rural Oasis",
    location: "Awcar - Lebanon",
    category: "Residential & Private",
  },
  {
    src: "/images/gallery/rural-oasis-3.jpg",
    project: "Rural Oasis",
    location: "Awcar - Lebanon",
    category: "Residential & Private",
  },
  {
    src: "/images/gallery/rural-oasis-4.jpg",
    project: "Rural Oasis",
    location: "Awcar - Lebanon",
    category: "Residential & Private",
  },
  {
    src: "/images/gallery/rural-oasis-5.jpg",
    project: "Rural Oasis",
    location: "Awcar - Lebanon",
    category: "Residential & Private",
  },
  {
    src: "/images/gallery/juxtaposition-of-textures-1.jpg",
    project: "Juxtaposition Of Textures",
    location: "Beirut - Lebanon",
    category: "Roof gardens",
  },
  {
    src: "/images/gallery/juxtaposition-of-textures-2.jpg",
    project: "Juxtaposition Of Textures",
    location: "Beirut - Lebanon",
    category: "Roof gardens",
  },
  {
    src: "/images/gallery/juxtaposition-of-textures-3.jpg",
    project: "Juxtaposition Of Textures",
    location: "Beirut - Lebanon",
    category: "Roof gardens",
  },
  {
    src: "/images/gallery/juxtaposition-of-textures-4.jpg",
    project: "Juxtaposition Of Textures",
    location: "Beirut - Lebanon",
    category: "Roof gardens",
  },
  {
    src: "/images/gallery/juxtaposition-of-textures-5.jpg",
    project: "Juxtaposition Of Textures",
    location: "Beirut - Lebanon",
    category: "Roof gardens",
  },
  {
    src: "/images/gallery/renaissance-of-a-garden-1.jpg",
    project: "Renaissance Of A Garden",
    location: "Beirut - Lebanon",
    category: "Universities & Schools",
  },
  {
    src: "/images/gallery/renaissance-of-a-garden-2.jpg",
    project: "Renaissance Of A Garden",
    location: "Beirut - Lebanon",
    category: "Universities & Schools",
  },
  {
    src: "/images/gallery/renaissance-of-a-garden-3.jpg",
    project: "Renaissance Of A Garden",
    location: "Beirut - Lebanon",
    category: "Universities & Schools",
  },
  {
    src: "/images/gallery/renaissance-of-a-garden-4.jpg",
    project: "Renaissance Of A Garden",
    location: "Beirut - Lebanon",
    category: "Universities & Schools",
  },
  {
    src: "/images/gallery/renaissance-of-a-garden-5.jpg",
    project: "Renaissance Of A Garden",
    location: "Beirut - Lebanon",
    category: "Universities & Schools",
  },
  {
    src: "/images/gallery/renaissance-of-a-garden-6.jpg",
    project: "Renaissance Of A Garden",
    location: "Beirut - Lebanon",
    category: "Universities & Schools",
  },
  {
    src: "/images/gallery/lagoon-amid-the-rocks-1.jpg",
    project: "Lagoon Amid The Rocks",
    location: "Rabieh - Lebanon",
    category: "Residential & Private",
  },
  {
    src: "/images/gallery/lagoon-amid-the-rocks-2.jpg",
    project: "Lagoon Amid The Rocks",
    location: "Rabieh - Lebanon",
    category: "Residential & Private",
  },
  {
    src: "/images/gallery/lagoon-amid-the-rocks-3.jpg",
    project: "Lagoon Amid The Rocks",
    location: "Rabieh - Lebanon",
    category: "Residential & Private",
  },
  {
    src: "/images/gallery/lagoon-amid-the-rocks-4.jpg",
    project: "Lagoon Amid The Rocks",
    location: "Rabieh - Lebanon",
    category: "Residential & Private",
  },
  {
    src: "/images/gallery/lagoon-amid-the-rocks-5.jpg",
    project: "Lagoon Amid The Rocks",
    location: "Rabieh - Lebanon",
    category: "Residential & Private",
  },
  {
    src: "/images/gallery/lagoon-amid-the-rocks-6.jpg",
    project: "Lagoon Amid The Rocks",
    location: "Rabieh - Lebanon",
    category: "Residential & Private",
  },
  {
    src: "/images/gallery/an-urban-study-1.jpg",
    project: "An Urban Study",
    location: "Beirut - Lebanon",
    category: "Urban planning",
  },
  {
    src: "/images/gallery/an-urban-study-2.jpg",
    project: "An Urban Study",
    location: "Beirut - Lebanon",
    category: "Urban planning",
  },
  {
    src: "/images/gallery/an-urban-study-3.jpg",
    project: "An Urban Study",
    location: "Beirut - Lebanon",
    category: "Urban planning",
  },
  {
    src: "/images/gallery/an-urban-study-4.jpg",
    project: "An Urban Study",
    location: "Beirut - Lebanon",
    category: "Urban planning",
  },
  {
    src: "/images/gallery/an-urban-study-5.jpg",
    project: "An Urban Study",
    location: "Beirut - Lebanon",
    category: "Urban planning",
  },
  {
    src: "/images/gallery/lungs-of-the-city-1.jpg",
    project: "Lungs Of The City",
    location: "Beirut - Lebanon",
    category: "Parks & Public gardens",
  },
  {
    src: "/images/gallery/lungs-of-the-city-2.jpg",
    project: "Lungs Of The City",
    location: "Beirut - Lebanon",
    category: "Parks & Public gardens",
  },
  {
    src: "/images/gallery/lungs-of-the-city-3.jpg",
    project: "Lungs Of The City",
    location: "Beirut - Lebanon",
    category: "Parks & Public gardens",
  },
  {
    src: "/images/gallery/lungs-of-the-city-4.jpg",
    project: "Lungs Of The City",
    location: "Beirut - Lebanon",
    category: "Parks & Public gardens",
  },
  {
    src: "/images/gallery/lungs-of-the-city-5.jpg",
    project: "Lungs Of The City",
    location: "Beirut - Lebanon",
    category: "Parks & Public gardens",
  },
  {
    src: "/images/gallery/lungs-of-the-city-6.jpg",
    project: "Lungs Of The City",
    location: "Beirut - Lebanon",
    category: "Parks & Public gardens",
  },
  {
    src: "/images/gallery/cnts-1.jpg",
    project: "CNTS",
    location: "Arzew - Algeria",
    category: "Commercial & Public Buildings",
  },
  {
    src: "/images/gallery/cnts-2.jpg",
    project: "CNTS",
    location: "Arzew - Algeria",
    category: "Commercial & Public Buildings",
  },
  {
    src: "/images/gallery/cnts-3.jpg",
    project: "CNTS",
    location: "Arzew - Algeria",
    category: "Commercial & Public Buildings",
  },
  {
    src: "/images/gallery/the-whisper-of-water-1.jpg",
    project: "The Whisper Of Water",
    location: "-",
    category: "Residential & Private",
  },
  {
    src: "/images/gallery/the-whisper-of-water-2.jpg",
    project: "The Whisper Of Water",
    location: "-",
    category: "Residential & Private",
  },
  {
    src: "/images/gallery/the-whisper-of-water-3.jpg",
    project: "The Whisper Of Water",
    location: "-",
    category: "Residential & Private",
  },
  {
    src: "/images/gallery/the-whisper-of-water-4.jpg",
    project: "The Whisper Of Water",
    location: "-",
    category: "Residential & Private",
  },
  {
    src: "/images/gallery/the-whisper-of-water-5.jpg",
    project: "The Whisper Of Water",
    location: "-",
    category: "Residential & Private",
  },
  {
    src: "/images/gallery/the-whisper-of-water-6.jpg",
    project: "The Whisper Of Water",
    location: "-",
    category: "Residential & Private",
  },
  {
    src: "/images/gallery/ay-house-1.jpg",
    project: "Ay House",
    location: "Faqra - Lebanon",
    category: "Residential & Private",
  },
  {
    src: "/images/gallery/ay-house-2.jpg",
    project: "Ay House",
    location: "Faqra - Lebanon",
    category: "Residential & Private",
  },
  {
    src: "/images/gallery/ay-house-3.jpg",
    project: "Ay House",
    location: "Faqra - Lebanon",
    category: "Residential & Private",
  },
  {
    src: "/images/gallery/ay-house-4.jpg",
    project: "Ay House",
    location: "Faqra - Lebanon",
    category: "Residential & Private",
  },
  {
    src: "/images/gallery/ay-house-5.jpg",
    project: "Ay House",
    location: "Faqra - Lebanon",
    category: "Residential & Private",
  },
  {
    src: "/images/gallery/ay-house-6.jpg",
    project: "Ay House",
    location: "Faqra - Lebanon",
    category: "Residential & Private",
  },
];

/** Countries the firm has built in, with the projects located there. */
export const countries = [
  {
    country: "OMAN",
    entries: [
      {
        year: "2005",
        name: "Central Prison",
      },
      {
        year: "2005",
        name: "Sheikh",
      },
    ],
  },
  {
    country: "KUWAIT",
    entries: [
      {
        year: "2005 - Present",
        name: "A Minimalist Approach",
      },
      {
        year: "2008",
        name: "Al Andalus Mixed Use Complex",
      },
    ],
  },
  {
    country: "SAUDI ARABIA",
    entries: [
      {
        year: "1998",
        name: "Al Hatlani Residence",
      },
      {
        year: "2003",
        name: "Sleiman residence",
      },
      {
        year: "2004",
        name: "Al Khandama Project",
      },
      {
        year: "2004",
        name: "Al Shallal Theme Park",
      },
      {
        year: "2004",
        name: "Al Madaress School",
      },
      {
        year: "2005",
        name: "Al Corniche Hotel",
      },
      {
        year: "2005",
        name: "Movenpick Hotel",
      },
      {
        year: "2005",
        name: "Sheraton hotel",
      },
      {
        year: "2005",
        name: "Al Murjan Hospital",
      },
      {
        year: "2005",
        name: "Private residence",
      },
      {
        year: "2005",
        name: "Bin Mahfouz Residence",
      },
      {
        year: "2005",
        name: "Najiah Residence",
      },
      {
        year: "2005",
        name: "Al Tobaishi Residence",
      },
      {
        year: "2006",
        name: "A Royal Escape",
      },
      {
        year: "2006",
        name: "Bin Abdallah Bin Abdul Aziz residence",
      },
      {
        year: "2006",
        name: "Al Mutabagani Residence",
      },
      {
        year: "2007",
        name: "King Abdullah University Of Science (KAUST)",
      },
      {
        year: "2007",
        name: "Antabi Residence",
      },
      {
        year: "2007",
        name: "Al Amdar Residence",
      },
      {
        year: "2007",
        name: "Bandari Residence",
      },
      {
        year: "2008",
        name: "Al Rajhi Tower",
      },
      {
        year: "2008",
        name: "North Park Office Complex (Aramco",
      },
      {
        year: "2008",
        name: "Al Hassawi Mall",
      },
      {
        year: "2008 - Present",
        name: "Basic Sensations",
      },
      {
        year: "2008 - Present",
        name: "El Sayed Residence",
      },
      {
        year: "2009",
        name: "Kaust Executive Villas",
      },
      {
        year: "2009",
        name: "El Sayed Residence",
      },
      {
        year: "2009 - Present",
        name: "Kapsark",
      },
      {
        year: "2010",
        name: "Arig H.Q. Tower",
      },
      {
        year: "2010 - Present",
        name: "King's Monument Park",
      },
      {
        year: "2010 - Present",
        name: "King Abdullah Financial District (KAFD)",
      },
      {
        year: "2010 - Present",
        name: "King Abdullah Monument Park",
      },
      {
        year: "2011",
        name: "Yunbuh export refinery project (yerp)",
      },
    ],
  },
  {
    country: "IRAQ",
    entries: [
      {
        year: "2012",
        name: "Irbil 517 Kempinsky Hotel",
      },
    ],
  },
  {
    country: "BELGIUM",
    entries: [
      {
        year: "1991",
        name: "J.N. Capart International",
      },
      {
        year: "1992",
        name: "S.E.R.A.",
      },
    ],
  },
  {
    country: "SYRIA",
    entries: [
      {
        year: "2002",
        name: "Benetton Building",
      },
      {
        year: "2006 - Present",
        name: "Private Residence",
      },
      {
        year: "2008",
        name: "Cordoba Hills",
      },
      {
        year: "2010",
        name: "Kiwan Mixed Use Development (Intercontinental Hotel)",
      },
    ],
  },
  {
    country: "NIGERIA",
    entries: [
      {
        year: "2003",
        name: "Eko Hotel",
      },
      {
        year: "2006",
        name: "Banana Island Towers",
      },
    ],
  },
  {
    country: "MOROCCO",
    entries: [
      {
        year: "2005",
        name: "Fahim Residence",
      },
      {
        year: "2005",
        name: "Bin Zayed Residence",
      },
      {
        year: "2008",
        name: "Bin Zayed Al Nahyan residence",
      },
    ],
  },
  {
    country: "JORDAN",
    entries: [
      {
        year: "2000",
        name: "Novotel Beach Resort",
      },
      {
        year: "2008",
        name: "The Green Fort",
      },
      {
        year: "2008 - Present",
        name: "Summer Retreat",
      },
      {
        year: "2008 - Present",
        name: "Parcel Y",
      },
      {
        year: "2009",
        name: "Royal Meridien Resort",
      },
      {
        year: "2009",
        name: "Luxury Collection Resort",
      },
      {
        year: "2011",
        name: "King Abdallah II house of culture and arts",
      },
    ],
  },
  {
    country: "LIBYA",
    entries: [
      {
        year: "2005",
        name: "Movenpick Hotel",
      },
    ],
  },
  {
    country: "ALGERIA",
    entries: [
      {
        year: "-",
        name: "CNTS",
      },
      {
        year: "2005",
        name: "Cyber Parc",
      },
      {
        year: "2005",
        name: "CMA - CGM bank",
      },
      {
        year: "2005",
        name: "Crystal Touristic Complex",
      },
      {
        year: "2006",
        name: "Multifunctional Complex",
      },
      {
        year: "2006",
        name: "Faculty Of Medicine Ben Akhnoun",
      },
      {
        year: "2011",
        name: "Breaking Linearity",
      },
    ],
  },
  {
    country: "KYRGYZSTAN",
    entries: [
      {
        year: "2007",
        name: "University of central Asia",
      },
    ],
  },
  {
    country: "ABU DHABI",
    entries: [
      {
        year: "2006 - Present",
        name: "On The Coast",
      },
    ],
  },
  {
    country: "DUBAI",
    entries: [
      {
        year: "2000",
        name: "Dubai Beach Marina Resort",
      },
    ],
  },
  {
    country: "QATAR",
    entries: [
      {
        year: "2006",
        name: "Sports club and stadium",
      },
      {
        year: "2006 - Present",
        name: "Inspired By Tradition",
      },
      {
        year: "2007",
        name: "Darwish Towers",
      },
      {
        year: "2008 - Present",
        name: "Mediterranean Venice",
      },
      {
        year: "2009",
        name: "Moroccan Touch",
      },
      {
        year: "2009 - Present",
        name: "A Classical Spirit",
      },
      {
        year: "2009 - Present",
        name: "Bin Suhaim Al Thani residence",
      },
      {
        year: "2010",
        name: "The Pearl Villa",
      },
      {
        year: "2011",
        name: "Shareef residence",
      },
    ],
  },
  {
    country: "ENGLAND",
    entries: [
      {
        year: "1988",
        name: "A.A.W. Anthony Archer Wills",
      },
      {
        year: "1988",
        name: "Berry's Garden Company",
      },
    ],
  },
  {
    country: "FRANCE",
    entries: [
      {
        year: "1986",
        name: "Azur Paysage",
      },
    ],
  },
  {
    country: "EGYPT",
    entries: [
      {
        year: "2005",
        name: "Golden Pyramids Plaza",
      },
      {
        year: "2007",
        name: "Howeedy Residence",
      },
    ],
  },
  {
    country: "LEBANON",
    entries: [
      {
        year: "-",
        name: "The Whisper Of Water",
      },
      {
        year: "-",
        name: "Ay House",
      },
      {
        year: "1991",
        name: "Kharrat Residence",
      },
      {
        year: "1995",
        name: "An Urban Study",
      },
      {
        year: "1995",
        name: "Lungs Of The City",
      },
      {
        year: "1995",
        name: "Hotel Alexandre",
      },
      {
        year: "1995",
        name: "Consultant for laceco on the urban and landscape design for the lebanese university campus",
      },
      {
        year: "1995",
        name: "Beirut Sports City",
      },
      {
        year: "1995",
        name: "Beirut Central District",
      },
      {
        year: "1996",
        name: "Splash Mountain Aqua - Park",
      },
      {
        year: "1996",
        name: "Deir El Kalaa Country Club",
      },
      {
        year: "1996",
        name: "Tal al ghazal residential area",
      },
      {
        year: "1996",
        name: "Assouad Residence",
      },
      {
        year: "1996",
        name: "Bassil Residence",
      },
      {
        year: "1996",
        name: "Sabbagha Residence",
      },
      {
        year: "1997",
        name: "Robert Mouawad Museum",
      },
      {
        year: "1997",
        name: "Mallas Residence",
      },
      {
        year: "1998",
        name: "Renaissance Of A Garden",
      },
      {
        year: "1998",
        name: "Lagoon Amid The Rocks",
      },
      {
        year: "1998",
        name: "Beirut's Hippodrome",
      },
      {
        year: "1998",
        name: "Assaf Residence",
      },
      {
        year: "1998",
        name: "Nasrallah Residence",
      },
      {
        year: "1998",
        name: "Calland Residence",
      },
      {
        year: "1998",
        name: "Hariri Residence",
      },
      {
        year: "1998",
        name: "Kassem Residence",
      },
      {
        year: "1998",
        name: "Wakim residence",
      },
      {
        year: "1999",
        name: "Rural Oasis",
      },
      {
        year: "1999",
        name: "Juxtaposition Of Textures",
      },
      {
        year: "1999",
        name: "Khatib and Alami Head Office",
      },
      {
        year: "1999",
        name: "Country Lodge",
      },
      {
        year: "1999",
        name: "Salesse residence",
      },
      {
        year: "1999",
        name: "Mouawad Residential Tower",
      },
      {
        year: "1999",
        name: "Comati Residence",
      },
      {
        year: "1999",
        name: "Hariri Residence",
      },
      {
        year: "2000",
        name: "Al Assad Residence",
      },
      {
        year: "2000",
        name: "Barakat Residence",
      },
      {
        year: "2000",
        name: "Kiami Residence",
      },
      {
        year: "2000",
        name: "Raad Residence",
      },
      {
        year: "2001",
        name: "Beirut City Center",
      },
      {
        year: "2001",
        name: "Abou Adal establishement head office",
      },
      {
        year: "2001",
        name: "Quadisha grotto",
      },
      {
        year: "2001",
        name: "Terra Blanca residence",
      },
      {
        year: "2001",
        name: "Daher Residence",
      },
      {
        year: "2001",
        name: "Kassir Residence",
      },
      {
        year: "2001",
        name: "Saliba residence",
      },
      {
        year: "2001",
        name: "Abou Adal Residence",
      },
      {
        year: "2002",
        name: "Voile Bleue",
      },
      {
        year: "2002",
        name: "Baalbaki Residence",
      },
      {
        year: "2002",
        name: "Aridi Residence",
      },
      {
        year: "2002",
        name: "Talih residence",
      },
      {
        year: "2002",
        name: "Massoud Residence",
      },
      {
        year: "2002",
        name: "Aoun Residence",
      },
      {
        year: "2002",
        name: "Hamiyeh Residence",
      },
      {
        year: "2002",
        name: "Halabi Residence",
      },
      {
        year: "2002",
        name: "Sensory Garden",
      },
      {
        year: "2003",
        name: "Rest House",
      },
      {
        year: "2003",
        name: "Port D'amour Beach Resort",
      },
      {
        year: "2003",
        name: "Les Domaines Residential Project",
      },
      {
        year: "2003",
        name: "Nassour Residence",
      },
      {
        year: "2003",
        name: "Eido Residence",
      },
      {
        year: "2003",
        name: "Hariri Residence",
      },
      {
        year: "2004",
        name: "Urban Square",
      },
      {
        year: "2004",
        name: "Movenpick Hotel and Resort",
      },
      {
        year: "2004",
        name: "St. Georges cathedral",
      },
      {
        year: "2004",
        name: "American Embassy Consular Section",
      },
      {
        year: "2004",
        name: "Chammas Residence",
      },
      {
        year: "2005",
        name: "A Coastal Retreat",
      },
      {
        year: "2005",
        name: "The Lab",
      },
      {
        year: "2005",
        name: "Rural Spine",
      },
      {
        year: "2005",
        name: "Modern Versailles",
      },
      {
        year: "2005",
        name: "Saida Country Club",
      },
      {
        year: "2005",
        name: "Dbaye Public Garden",
      },
      {
        year: "2005",
        name: "American University Of Beirut",
      },
      {
        year: "2005",
        name: "Tyre old city",
      },
      {
        year: "2005",
        name: "Tyre old city",
      },
      {
        year: "2005",
        name: "Merhebi Residence",
      },
      {
        year: "2005",
        name: "Kamal Residence",
      },
      {
        year: "2005",
        name: "Bin Saud Residence",
      },
      {
        year: "2005",
        name: "Lozi Residence",
      },
      {
        year: "2005",
        name: "Chidiac Residence",
      },
      {
        year: "2005",
        name: "Salame residence",
      },
      {
        year: "2005",
        name: "Feyrouz Residence",
      },
      {
        year: "2005",
        name: "Boustany Residence",
      },
      {
        year: "2005",
        name: "Saad Residence",
      },
      {
        year: "2005",
        name: "Berry Residence",
      },
      {
        year: "2005",
        name: "Kassar Residence",
      },
      {
        year: "2006",
        name: "Rural Escape",
      },
      {
        year: "2006",
        name: "Urban Essence",
      },
      {
        year: "2006",
        name: "Meshref Village",
      },
      {
        year: "2006",
        name: "Solidere (the lebanese company for the development and reconstruction of Beirut central district s.a.l.) guidelines",
      },
      {
        year: "2006",
        name: "Byblos Old City",
      },
      {
        year: "2006",
        name: "Tueini residence",
      },
      {
        year: "2006",
        name: "Al Okar Residence",
      },
      {
        year: "2006 - Present",
        name: "Toutounji residence",
      },
      {
        year: "2006 - Present",
        name: "Hark Residence",
      },
      {
        year: "2007",
        name: "Between Two Worlds",
      },
      {
        year: "2007",
        name: "The Diagonal",
      },
      {
        year: "2007",
        name: "Military Club",
      },
      {
        year: "2008",
        name: "El Solh Residence",
      },
      {
        year: "2008",
        name: "Capital Gardens",
      },
      {
        year: "2008",
        name: "The Pavilions",
      },
      {
        year: "2008 - Present",
        name: "Eagles Nest",
      },
      {
        year: "2008 - Present",
        name: "Raouche Residential Project",
      },
      {
        year: "2008 - Present",
        name: "Al Sabah Residence",
      },
      {
        year: "2009",
        name: "Linear Transparency",
      },
      {
        year: "2009",
        name: "Khoury Residence",
      },
      {
        year: "2009",
        name: "Abu Hamza Residence",
      },
      {
        year: "2009",
        name: "Fouladfard Residence",
      },
      {
        year: "2009",
        name: "Abi Nader Residence",
      },
      {
        year: "2009",
        name: "Saifi Suites & Saifi Pearl",
      },
      {
        year: "2009",
        name: "Hariri Residence",
      },
      {
        year: "2009 - Present",
        name: "Verdun Heights",
      },
      {
        year: "2010",
        name: "Memories Of The Past",
      },
      {
        year: "2010",
        name: "Sophisticated Geometry",
      },
      {
        year: "2010",
        name: "Fead and irani oxy engineering complex, american university of beirut",
      },
      {
        year: "2010",
        name: "Bliss Building 259",
      },
      {
        year: "2010",
        name: "Bin Hamad Al Thani residence",
      },
      {
        year: "2010",
        name: "Skygate Residential Tower",
      },
      {
        year: "2010",
        name: "Tilal Faqra",
      },
      {
        year: "2010",
        name: "Najjar Residence",
      },
      {
        year: "2010",
        name: "1442 Ras Beirut Building",
      },
      {
        year: "2010",
        name: "Sky garden",
      },
      {
        year: "2011",
        name: "A Magical Setting",
      },
      {
        year: "2011",
        name: "This Is Not A Framed Garden",
      },
      {
        year: "2011",
        name: "Vanishing Point",
      },
      {
        year: "2011",
        name: "Green Box",
      },
      {
        year: "2011",
        name: "Green Corridor",
      },
      {
        year: "2011",
        name: "Byblos Beach Village",
      },
      {
        year: "2011",
        name: "Aidi Tower",
      },
      {
        year: "2011",
        name: "Alami Residence",
      },
      {
        year: "2011",
        name: "Yammine residence",
      },
      {
        year: "2011",
        name: "De Picciotto Residence",
      },
      {
        year: "2011 - Present",
        name: "Zen Symmetry",
      },
    ],
  },
];

/** Partial list of projects, grouped as published by the firm. */
export const projectList = [
  {
    title: "URBAN PLANNING",
    rows: [
      {
        name: "BEIRUT CITY LANDSCAPE MASTERPLAN",
        meta: ["Beirut - Lebanon", "2011- Present"],
      },
      {
        name: "MESHREF VILLAGE",
        meta: ["Meshref - Lebanon", "2004 - 2006", "150,000m²"],
      },
      {
        name: "SOLIDERE (The Lebanese Company for the Development and Reconstruction of Beirut Central District s.a.l) Guidelines, Beirut - Lebanon",
        meta: ["2004 - 2006"],
      },
      {
        name: "BYBLOS OLD CITY",
        meta: ["Byblos - Lebanon", "2003 - 2006", "25,000 m²"],
      },
      {
        name: "TYRE OLD CITY",
        meta: ["Tyre - Lebanon", "2003 - 2005", "35,000 m²"],
      },
      {
        name: "BROUMANA OLD VILLAGE",
        meta: ["Broummana - Lebanon", "2001 - 2005", "20,000 m²"],
      },
      {
        name: "PARK AVENUE",
        meta: ["Solidere - Beirut’s Central District - Lebanon", "1996 - 1997"],
      },
      {
        name: "TAL AL GHAZAL RESIDENTIAL AREA",
        meta: ["Bsalim - Lebanon", "1996", "1.000,000m²"],
      },
      {
        name: "LES DOMAINES RESIDENTIAL PROJECT",
        meta: ["Deir El Kalaa - Lebanon", "1995 - 2003", "50,000m²"],
      },
      {
        name: "BEIRUT CENTRAL DISTRICT",
        meta: ["Saifi sector - Lebanon", "1995", "60,000m²"],
      },
    ],
  },
  {
    title: "UNIVERSITIES // SCHOOLS",
    rows: [
      {
        name: "FEAD AND IRANI OXY ENGINEERING COMPLEX, American University of Beirut",
        meta: ["Beirut - Lebanon", "2010", "2,000m²"],
      },
      {
        name: "KING ABDULLAH UNIVERSITY OF SCIENCE",
        meta: ["(KAUST), Dammam - Saudi Arabia", "2007", "200,000m²"],
      },
      {
        name: "UNIVERSITY OF CENTRAL ASIA",
        meta: ["Khorog - Tajikistan", "2006 - 2007", "700,000 m²"],
      },
      {
        name: "FACULTY OF MEDICINE BEN AKHNOUN",
        meta: ["Alger - Algeria", "2006", "20,000m²"],
      },
      {
        name: "AMERICAN UNIVERSITY OF BEIRUT",
        meta: ["Beirut - Lebanon", "2004 - 2005", "1,500m²"],
      },
      {
        name: "AL MADARESS SCHOOL",
        meta: ["Riyadh - Saudi Arabia", "2002 - 2004", "25,000m²"],
      },
      {
        name: "ECOLE SUPERIEURE DES AFFAIRES",
        meta: ["Clemenceau - Lebanon", "1996 - 1998", "20,000m²"],
      },
    ],
  },
  {
    title: "RESIDENTIAL // PRIVATE",
    rows: [
      {
        name: "MR. MARC CHALHOUB RESIDENCE",
        meta: ["Faraya - Lebanon", "(1,000m²)"],
      },
      {
        name: "MR .ALI KOLAGASSI RESIDENCE",
        meta: ["Ryadh - Saudi Arabia", "(3,000m²)"],
      },
      {
        name: "MR. SELIM KHEIREDDINE RESIDENCE",
        meta: ["Beirut - Lebanon", "(2,000m²)"],
      },
      {
        name: "WAVE RESIDENTIAL TOWER",
        meta: ["Beirut - Lebanon", "(1,000m²)"],
      },
      {
        name: "BOBO RESIDENTIAL TOWER",
        meta: ["Beirut - Lebanon", "(1,000m²)"],
      },
      {
        name: "AY HOUSE",
        meta: ["Rabieh - Lebanon", "(4,000 m²)"],
      },
      {
        name: "AIDI TOWER",
        meta: ["Beirut - Lebanon", "500 m²"],
      },
      {
        name: "DR. ALAMI RESIDENCE",
        meta: ["Chemlane - Lebanon", "4,000 m²"],
      },
      {
        name: "MR. BASSAM YAMMINE RESIDENCE",
        meta: ["Ehden - Lebanon", "45,000 m²"],
      },
      {
        name: "MR. EDGARD DE PICIOTTO",
        meta: ["Faqra - Lebanon", "3,500 m²"],
      },
      {
        name: "WADI ABOU JMIL LOT 800, BEIRUT CENTRAL DISTRICT",
        meta: ["Beirut - Lebanon", "2011", "700m²"],
      },
      {
        name: "ROTANA APPARTMENTS BUILDING, BEIRUT CENTRAL DISTRICT",
        meta: ["Beirut - Lebanon", "2011", "1500m²"],
      },
      {
        name: "MR. ALI AL SHAREEF RESIDENCE",
        meta: ["Doha - Qatar", "4,000 m²"],
      },
      {
        name: "HARBOUR TOWER",
        meta: ["Beirut - Lebanon", "2010 - Present", "1,000m²"],
      },
      {
        name: "SHEIKH MOHAMAD BIN KHALIFA BIN HAMAD AL THANI",
        meta: ["Rabieh - Lebanon", "4,000 m²"],
      },
      {
        name: "BLISS BUILDING 259",
        meta: ["Beirut - Lebanon", "2010", "1,500m²"],
      },
      {
        name: "MONOT 38 RESIDENTIAL BUILDING",
        meta: ["Beirut - Lebanon", "2010", "800m²"],
      },
      {
        name: "SKYGATE RESIDENTIAL TOWER",
        meta: ["Beirut - Lebanon", "2010", "4,000m²"],
      },
      {
        name: "TILAL FAQRA",
        meta: ["Faqra - Lebanon", "2010", "15,000m²"],
      },
      {
        name: "MR. ANTOINE NAJJAR RESIDENCE",
        meta: ["Broumana - Lebanon", "2010", "4,000m²"],
      },
      {
        name: "H.H. SHEIKH HAMAD BIN SUHAIM AL-THANI",
        meta: ["Doha - Qatar", "2009 - Present", "15,000m²"],
      },
      {
        name: "1442 RAS BEIRUT BUILDING",
        meta: ["Beirut - Lebanon", "2009 - 2010", "3,000m²"],
      },
      {
        name: "VERDUN HEIGHTS",
        meta: ["Beirut - Lebanon", "2009 - 2010", "1,000m²"],
      },
      {
        name: "MR. FOUAD KHOURY RESIDENCE",
        meta: ["Ebrine - Lebanon", "2009 - 2010", "6,000m²"],
      },
      {
        name: "MR. CHAFIC TABET RESIDENCE",
        meta: ["Cedars - Lebanon", "2008 - Present", "3,000m²"],
      },
      {
        name: "RAOUCHE RESIDENTIAL PROJECT",
        meta: ["Beirut - Lebanon", "2008 - Present", "4,000m²"],
      },
      {
        name: "HH SHEIKH MISHAL AL AHMAD AL SABAH",
        meta: ["Khairan - Kuwait", "2008", "5,000m²"],
      },
      {
        name: "SHEIKH WAJDI ABU HAMZA",
        meta: ["Kreibe - Lebanon", "2008 - Present", "10,000m²"],
      },
      {
        name: "KAUST EXECUTIVE VILLAS",
        meta: ["Thuwal - Saudi Arabia", "2008 - 2009", "15,000m²"],
      },
      {
        name: "H.H. SHEIKH OSSAMA EL SAYED",
        meta: ["Jeddah - Saudi Arabia", "2008 - Present", "10,000m²"],
      },
      {
        name: "H.H. SHEIKH OSSAMA EL SAYED",
        meta: ["Riyadh - Saudi", "2008 - Present Arabia", "5,000m²"],
      },
      {
        name: "BLUE MARINA RESIDENCE PROJECT-YAMANIAH HEIGHTS",
        meta: ["Aqaba - Jordan", "2008", "100,000 m²"],
      },
      {
        name: "MR. MOUSTAPHA EL SOLH RESIDENCE",
        meta: ["Chemlane - Lebanon", "2008 - Present", "8,000m²"],
      },
      {
        name: "MR. AMR HOWEEDY RESIDENCE",
        meta: ["Cairo - Egypt", "2007", "4,000m²"],
      },
      {
        name: "MR. MALEK ANTABI RESIDENCE",
        meta: ["Jeddah - Saudi Arabia", "2007", "4,000m²"],
      },
      {
        name: "DR. ESSAM ALAMDAR RESIDENCE",
        meta: ["Riyadh - Saudi Arabia", "2007", "8,000m²"],
      },
      {
        name: "MR. BANDARI RESIDENCE",
        meta: ["Riyadh - Saudi Arabia", "2007", "10,000m²"],
      },
      {
        name: "MR. NICOLAS TUEINI RESIDENCE",
        meta: ["Achrafieh - Lebanon", "2006 - 2009", "300m²"],
      },
      {
        name: "MR. MAHMOUD FOULADFARD RESIDENCE",
        meta: ["Meshref - Lebanon", "2006 - 2009", "5,000m²"],
      },
      {
        name: "MR. WAFIC TOUTOUNJI RESIDENCE",
        meta: ["Broummana - Lebanon", "2006 - Present", "2,000m²"],
      },
      {
        name: "MR. MICHEL ABI NADER RESIDENCE",
        meta: ["Batroun - Lebanon", "2006 - 2009", "12,000m²"],
      },
      {
        name: "SAIFI SUITES & SAIFI PEARL",
        meta: ["Beirut - Lebanon", "2006 - Present", "2,000m²"],
      },
      {
        name: "MR. ASSAAD HARK RESIDENCE",
        meta: ["Batroun - Lebanon", "2006 - 2009", "18,000m²"],
      },
      {
        name: "PRIVATE RESIDENCE",
        meta: ["Sabboura - Syria", "2006 - Present", "20,000m²"],
      },
      {
        name: "MR. ALI JAIDAH RESIDENCE",
        meta: ["Doha - Qatar", "2006 - 2009", "8,000m²"],
      },
      {
        name: "MR. BADR DARWISH RESIDENCE",
        meta: ["Doha - Qatar", "2006 - Present", "2,000m²"],
      },
      {
        name: "DARWISH TOWERS",
        meta: ["Doha - Qatar", "2006 - 2007", "4,000m²"],
      },
      {
        name: "SHEIKH WALID IBRAHIM",
        meta: ["Dubai - United Arab Emirates", "2006", "5,000m²"],
      },
      {
        name: "PRINCE MANSOUR BIN ABDALLAH BIN ABDUL AZIZ",
        meta: ["Riyadh - Saudi Arabia", "2006", "24,000m²"],
      },
      {
        name: "MR. OSAMA AL MUTABAGANI RESIDENCE",
        meta: ["Jeddah - Saudi Arabia", "2005 - 2006", "3,000m²"],
      },
      {
        name: "MR. MAHER MERHEBI RESIDENCE",
        meta: ["Bennay - Lebanon", "2005", "4,000m²"],
      },
      {
        name: "H.E. DR. YOUSSEF KAMAL RESIDENCE",
        meta: ["Dhour Abadiyé - Lebanon", "2005", "3,000m²"],
      },
      {
        name: "MR. YOUSSEF GHAITH RESIDENCE",
        meta: ["Doha el Hoss - Lebanon", "2005", "15,000m²"],
      },
      {
        name: "H.E. PRINCE ABDEL AZIZ BIN SAUD",
        meta: ["Bikfaya - Lebanon", "2005", "4,000m²"],
      },
      {
        name: "MRS. OMAYA LOZI RESIDENCE",
        meta: ["Yarze - Lebanon", "2005", "1,600m²"],
      },
      {
        name: "MR. GHASSAN CHIDIAC RESIDENCE",
        meta: ["Bikfaya - Lebanon", "8,000m²"],
      },
      {
        name: "MR. FADI SALAME RESIDENCE",
        meta: ["Beit Mery - Lebanon", "2005", "800m²"],
      },
      {
        name: "MR. FEYROUZ RESIDENCE",
        meta: ["Tripoli - Lebanon", "2005", "2,500m²"],
      },
      {
        name: "MR. RALPH BOUSTANY RESIDENCE",
        meta: ["Faqra - Lebanon", "2005", "4,000m²"],
      },
      {
        name: "MRS. LEYLA SAAD RESIDENCE",
        meta: ["Faqra - Lebanon", "2005", "4,000m²"],
      },
      {
        name: "PRIVATE RESIDENCE",
        meta: ["Jeddah - Saudi Arabia", "2005", "2,000m²"],
      },
      {
        name: "SHEIKH ABDELRAHMAN BIN MAHFOUZ",
        meta: ["Jeddah - Saudi Arabia", "2005", "13,000m²"],
      },
      {
        name: "SHEIKH FAHIM",
        meta: ["Rabat - Morocco", "2005", "14,000 m²"],
      },
      {
        name: "H.E SHEIKH DIAB BIN ZAYED",
        meta: ["Rabat - Morocco", "2005", "4.000m²"],
      },
      {
        name: "CAPITAL GARDENS",
        meta: ["Solidere - Beirut’s Central District - Lebanon", "2004 - 2008", "2,500m²"],
      },
      {
        name: "THE PAVILIONS",
        meta: ["Solidere - Beirut’s Central District - Lebanon", "2004 - 2008", "3,000m²"],
      },
      {
        name: "H.E. MR. WIAM WAHAB RESIDENCE",
        meta: ["Jahlieh - Lebanon", "2004 - 2008", "8,000m²"],
      },
      {
        name: "MR. EDMOND CHAMMAS RESIDENCE",
        meta: ["Amioun - Lebanon", "2004", "7,000m²"],
      },
      {
        name: "H.E. MR. SAAD HARIRI RESIDENCE",
        meta: ["Zoukak el Blat - Lebanon", "2004 - 2009", "9,000m²"],
      },
      {
        name: "H. H. SHEIKH SAEED BIN ZAYED AL NAHYAN",
        meta: ["Rabat - Morocco", "2004 - 2008", "22,000 m²"],
      },
      {
        name: "SHEIKH ABDUL RAHMAN BIN MAHFOUZ",
        meta: ["Jeddah - Saudi Arabia", "2004 - 2007", "13,000m²"],
      },
      {
        name: "MR. MOHAMMAD AL OKAR RESIDENCE",
        meta: ["Saida - Lebanon", "2004 - 2006", "10,000m²"],
      },
      {
        name: "MRS. MAHA AYASS RESIDENCE",
        meta: ["Mechref - Lebanon", "2004 - 2006", "2,000m²"],
      },
      {
        name: "H. H. SHEIKH MANSOUR BIN ZAYED",
        meta: ["Rabat - Morocco", "2004 - 2006", "45,000m²"],
      },
      {
        name: "H. H. SHEIKH MANSOUR BIN ZAYED",
        meta: ["Rabat - Morocco", "2004 - 2006", "40,000m²"],
      },
      {
        name: "MR. FAYCAL AL WAHAB RESIDENCE",
        meta: ["Aley - Lebanon", "2004 - 2005", "12,000m²", "Rehabilitated 2010 - 2011"],
      },
      {
        name: "MRS. SHERIFA NAJIAH RESIDENCE",
        meta: ["Jeddah - Saudi Arabia", "2004 - 2005", "5,000m²"],
      },
      {
        name: "MR. KHALIL NASSOUR RESIDENCE",
        meta: ["Debbié - Lebanon", "2003", "12,000m²"],
      },
      {
        name: "DR. NAZIH HARIRI RESIDENCE",
        meta: ["Bhamdoun - Lebanon", "2003", "5,000m²"],
      },
      {
        name: "MR. GHASSAN EIDO RESIDENCE",
        meta: ["Chemlane - Lebanon", "2003", "3,000 m²"],
      },
      {
        name: "MR. ABDALLAH BERRY RESIDENCE",
        meta: ["Tibnine - Lebanon", "2003 - 2005", "8,000m²"],
      },
      {
        name: "H.E. SHEIKH M. AL TOBAISHI",
        meta: ["Riyadh - Saudi Arabia", "2003 - 2005", "250,000m²"],
      },
      {
        name: "H.E. SHEIKH SALEM AL SABAH",
        meta: ["Kuwait City - Kuwait", "2003 - 2005", "3,000m²"],
      },
      {
        name: "MR. HAMAD AL SHAAYA RESIDENCE",
        meta: ["Kuwait City - Kuwait", "2003 - 2005", "5,000m²"],
      },
      {
        name: "H.E. MR. RAFIC HARIRI RESIDENCE",
        meta: ["Neemeh - Lebanon", "2003", "12,000m²"],
      },
      {
        name: "MR. FOUAD HAMDANE RESIDENCE",
        meta: ["Daraya - Lebanon", "2003", "13,000m²"],
      },
      {
        name: "MRS. BASMA SLEIMAN RESIDENCE",
        meta: ["Jeddah - Saudi Arabia", "2003", "1,000m²"],
      },
      {
        name: "MR. ADNAN KASSAR RESIDENCE",
        meta: ["Ramlet el Baida - Lebanon", "2002 - 2005", "1,000m²"],
      },
      {
        name: "MR. ZIAD TAKIEDDINE RESIDENCE",
        meta: ["Baakline - Lebanon", "2002 - 2010", "7,000m²"],
      },
      {
        name: "SHAAYA RESIDENCE",
        meta: ["Kuwait City - Kuwait", "2002 - 2005", "1,000m²"],
      },
      {
        name: "DR. RAMZI BAALBAKI RESIDENCE",
        meta: ["Deir el Kalaa - Lebanon", "2001 - 2002", "2,000m²"],
      },
      {
        name: "MRS. NAYLA MOUAWAD RESIDENCE",
        meta: ["Ehden - Lebanon", "2001 - 2002", "6,000m²"],
      },
      {
        name: "MR. HASSAN and MR. KASSEM HJEIJ RESIDENCE",
        meta: ["Deir Intar - Lebanon", "2000 - 2005", "100,000m²"],
      },
      {
        name: "H.E. MR. GHAZI AL ARIDI RESIDENCE",
        meta: ["Baysour - Lebanon", "2000 - 2002", "6,000m²"],
      },
      {
        name: "MR. OUSSAMA TALIH RESIDENCE",
        meta: ["Jdeidet El Chouf - Lebanon", "2000 - 2002", "7,000m²"],
      },
      {
        name: "MR. GEORGES KHAWAJA RESIDENCE",
        meta: ["Koura - Lebanon", "2000 - 2002", "3,000m²"],
      },
      {
        name: "TERRA BLANCA",
        meta: ["Beirut - Lebanon", "2000 - 2001", "500m²"],
      },
      {
        name: "AL ASSAD RESIDENCE",
        meta: ["Ramlet el Baida - Lebanon", "2000", "2,000m²"],
      },
      {
        name: "MR. JEAN MASSOUD RESIDENCE",
        meta: ["Ghouma - Lebanon", "1999 - 2002", "35,000m²"],
      },
      {
        name: "MR. ALBERT AOUN RESIDENCE",
        meta: ["Broumana - Lebanon", "1999 - 2002", "4,000m²"],
      },
      {
        name: "MR. ADEL HAMIYEH RESIDENCE",
        meta: ["Ainab - Lebanon", "1999 - 2002", "2,500m²"],
      },
      {
        name: "MR. MICHEL DAHER RESIDENCE",
        meta: ["Zahlé - Lebanon", "1999 - 2001", "8,000m²"],
      },
      {
        name: "MR. KHALIL FATTAL RESIDENCE",
        meta: ["Faqra - Lebanon", "1999 - 2001", "4,000m²", "Rehabilitated 2010 - 2011"],
      },
      {
        name: "MR. HIKMAT KASSIR RESIDENCE",
        meta: ["Dohat El Hoss - Lebanon", "1999 - 2001", "4,000m²"],
      },
      {
        name: "MR. ELIE SALIBA RESIDENCE",
        meta: ["Bteghrine - Lebanon", "1999 - 2001", "3,000m²"],
      },
      {
        name: "MR. GEORGES BARAKAT RESIDENCE",
        meta: ["Yahchouch - Lebanon", "1999 - 2000", "1,000 m²"],
      },
      {
        name: "MR. ANTOINE KIAM&Eacute; RESIDENCE",
        meta: ["Mechmech - Lebanon", "1999 - 2000", "50,000m²"],
      },
      {
        name: "MR. CYRUS SALESSE RESIDENCE",
        meta: ["Baabdat - Lebanon", "1999", "500m²"],
      },
      {
        name: "MR. ABBAS HALABI RESIDENCE",
        meta: ["Deir el Harf - Lebanon", "2,500m²"],
      },
      {
        name: "MR. GEORGES ABOU ADAL RESIDENCE",
        meta: ["Adma - Lebanon", "1998 - 2001", "2,000m²"],
      },
      {
        name: "MR. SAMI RAAD RESIDENCE",
        meta: ["Ghazir - Lebanon", "1998 - 2000", "4,000m²"],
      },
      {
        name: "MR. JOSEPH MOUAWAD RESIDENCE",
        meta: ["Bsalim - Lebanon", "1998 - 2000", "6,000m²", "Rehabilitated 2010 - 2011"],
      },
      {
        name: "ROBERT MOUAWAD RESIDENTIAL TOWER",
        meta: ["Achrafieh - Lebanon", "1998 - 1999", "2,000 m²"],
      },
      {
        name: "MR. MARCEL MECATTAF RESIDENCE",
        meta: ["Awkar - Lebanon", "1998 - 1999", "3,000m²"],
      },
      {
        name: "MR. TOUFIC ASSAF RESIDENCE",
        meta: ["Aitat - Lebanon", "1998", "6,500m²"],
      },
      {
        name: "AL HATLANI RESIDENCE",
        meta: ["Riyadh - Saudi Arabia", "1998", "5,000m²"],
      },
      {
        name: "MR. MICHEL COMATI RESIDENCE",
        meta: ["Rabieh - Lebanon", "1997 - 1999", "2,500m²"],
      },
      {
        name: "MR. ANTOINE NASRALLAH RESIDENCE",
        meta: ["Kaslik - Lebanon", "1997 - 1998", "2,000m²"],
      },
      {
        name: "MR. ANTOINE FADEL RESIDENCE",
        meta: ["Rabwé - Lebanon", "1997 - 1998", "1,000m²"],
      },
      {
        name: "MR. PAUL CALLAND RESIDENCE",
        meta: ["Kfar Habab - Lebanon", "1997 - 1998", "7,500m²"],
      },
      {
        name: "H.E. MR. RAFIC HARIRI RESIDENCE",
        meta: ["Faqra - Lebanon", "1996 - 1999", "15,000m²"],
      },
      {
        name: "H.E. MR. RAFIC HARIRI RESIDENCE",
        meta: ["Beirut - Lebanon", "1996 - 1998", "4,000m²"],
      },
      {
        name: "MR. RAIF KASSEM RESIDENCE",
        meta: ["Cornet Chehwan - Lebanon", "1996 - 1998", "6,500m²"],
      },
      {
        name: "MR. ANTOINE WAKIM RESIDENCE",
        meta: ["Deir el Kalaa - Lebanon", "1996 - 1998", "1,800m²"],
      },
      {
        name: "MR. RIAD TABET RESIDENCE",
        meta: ["Ajaltoun - Lebanon", "1996 - 1998", "6,500m²"],
      },
      {
        name: "MR. BECHIR MALLAS RESIDENCE",
        meta: ["Faqra - Lebanon", "1996 - 1997", "1,500m²"],
      },
      {
        name: "MR. ANTOINE ASSOUAD RESIDENCE",
        meta: ["Bikfaya - Lebanon", "13.000m²"],
      },
      {
        name: "DR. FRAN&Ccedil;OIS BASSIL RESIDENCE",
        meta: ["Maayen - Jbei l - Lebanon", "1995 - 1996", "5,000m²"],
      },
      {
        name: "MR. RAFFOUL SABBAGHA RESIDENCE",
        meta: ["Faqra - Lebanon", "1995 - 1996", "1,000m²"],
      },
      {
        name: "MR. JOSEPH KHARRAT RESIDENCE",
        meta: ["Bikfaya - Lebanon", "1988 - 1991", "5,000m²"],
      },
    ],
  },
  {
    title: "PARKS // PUBLIC GARDENS",
    rows: [
      {
        name: "SAINT NICOLAS PUBLIC GARDEN",
        meta: ["Beirut - Lebanon", "2011 - Present", "(2,000 m²)"],
      },
      {
        name: "KING ABDALLAH MONUMENT PARK",
        meta: ["Thuwal - Saudi Arabia", "2010", "(40,000m²)"],
      },
      {
        name: "PUBLIC GARDEN",
        meta: ["Tripoli - Lebanon", "2007", "17,000m²"],
      },
      {
        name: "DBAYE PUBLIC GARDEN",
        meta: ["Dbayé - Lebanon", "2002 - 2005", "10,000m²"],
      },
      {
        name: "AL SHALLAL THEME PARK",
        meta: ["Jeddah - Saudi Arabia", "2002 - 2004", "40,000m²"],
      },
      {
        name: "SIN EL FIL PUBLIC GARDEN",
        meta: ["Beirut - Lebanon", "2001 - 2004", "5,000m²"],
      },
      {
        name: "QUADISHA GROTTO",
        meta: ["Becharré - Lebanon", "2000 - 2001", "10,000m²"],
      },
      {
        name: "HISTORICAL SITE OF CANA",
        meta: ["Cana - Lebanon", "1998 - 1999", "20,000m²"],
      },
      {
        name: "BEIRUT’S HIPPODROME",
        meta: ["Beirut - Lebanon", "1997 - 1998", "50,000m²"],
      },
      {
        name: "PINE FOREST PUBLIC GARDEN",
        meta: ["Beirut - Lebanon", "1993 - 1995", "300,000m²"],
      },
      {
        name: "PINE FOREST PUBLIC GARDEN",
        meta: ["Beirut - Lebanon", "1992 - 1993", "300,000m²"],
      },
      {
        name: "S.E.R.A",
        meta: ["Brussels - Belgium", "1992"],
      },
      {
        name: "J.N. CAPART INTERNATIONAL",
        meta: ["Brussels - Belgium", "1991"],
      },
      {
        name: "A.A.W. ANTHONY ARCHER WILLS",
        meta: ["Pulborough - England", "1988"],
      },
      {
        name: "BERRY’S GARDEN COMPANY",
        meta: ["London - England", "1988"],
      },
      {
        name: "AZUR PAYSAGE",
        meta: ["Cannes - France", "1986"],
      },
    ],
  },
  {
    title: "LEISURE // RESORTS // HOTELS",
    rows: [
      {
        name: "BYBLOS BEACH VILLAGE",
        meta: ["Byblos - Lebanon", "2011", "15,000m²"],
      },
      {
        name: "KEMPINSKI HOTEL",
        meta: ["Jeddah - KSA", "2010", "15,000m²"],
      },
      {
        name: "QANAT QUARTIER SIGNATURE BOUTIQUE RESORT",
        meta: ["Doha - Qatar", "2008", "8,000m²"],
      },
      {
        name: "AL ANDALUS MIXED USE COMPLEX",
        meta: ["Kuwait City - Kuwait", "2008 - Present", "20,000m²"],
      },
      {
        name: "AL QASR HOTEL (SARAYA AQABA RESORT)",
        meta: ["Aqaba - Jordan", "2008 - Present", "30,000m²"],
      },
      {
        name: "AL QALAA HOTEL (SARAYA AQABA RESORT)",
        meta: ["Aqaba - Jordan", "2008", "40,000m²"],
      },
      {
        name: "DAR AL MASYAF - BOUTIQUE HOTEL (SARAYA AQABA RESORT)",
        meta: ["Aqaba - Jordan", "2008 - Present", "30,000m²"],
      },
      {
        name: "AL SHOUBEILY RESORT",
        meta: ["Dammam - Saudi Arabia", "2008 - Present", "200,000m²"],
      },
      {
        name: "KIWAN MIXED USE DEVELOPMENT (INTERCONTINENTAL HOTEL)",
        meta: ["Damascus - Syria", "2008 - 2010", "60,000m²"],
      },
      {
        name: "BLUE MARINA RESIDENCE PROJECT-YAMANIAH HEIGHTS",
        meta: ["Aqaba - Jordan", "2008 - Present", "100,000m²"],
      },
      {
        name: "J.W. MARRIOTT ABU DHABI RESORT HOTEL & SPA",
        meta: ["Abu Dhabi - United Arab Emirates", "2006", "220,000 m²"],
      },
      {
        name: "DEAD SEA HOTEL AND RESORT",
        meta: ["Dead Sea - Jordan", "2006 - 2009", "40,000m²"],
      },
      {
        name: "ROYAL MERIDIEN RESORT",
        meta: ["Aqaba - Jordan", "2006 - 2009", "35,000m²"],
      },
      {
        name: "LUXURY COLLECTION RESORT",
        meta: ["Aqaba - Jordan", "2006 - 2009", "25,000m²"],
      },
      {
        name: "CORDOBA HILLS",
        meta: ["Aleppo - Syria", "2006 - 2008", "300,000m²"],
      },
      {
        name: "AL HAMRA TOWERS",
        meta: ["Kuwait City - Kuwait", "2005 - Present", "15,000m²"],
      },
      {
        name: "CRYSTAL TOURISTIC COMPLEX",
        meta: ["Constantine - Algeria", "2005", "15,000 m²"],
      },
      {
        name: "AL CORNICHE HOTEL",
        meta: ["Jeddah - Saudi Arabia", "2005", "7,000m²"],
      },
      {
        name: "MOVENPICK HOTEL",
        meta: ["Yanbu - Saudi Arabia", "2005", "50,000m²"],
      },
      {
        name: "MILITARY CLUB",
        meta: ["Beirut - Lebanon", "2004 - 2007", "30,000m²"],
      },
      {
        name: "MILITARY CLUB",
        meta: ["Tripoli - Lebanon", "2004 - 2007", "20,000m²"],
      },
      {
        name: "MOVENPICK HOTEL",
        meta: ["Tripoli - Libya", "2004 - 2005", "20,000m²"],
      },
      {
        name: "MARRIOTT HOTEL",
        meta: ["Alger - Algeria", "2003 - 2005", "25,000m²"],
      },
      {
        name: "SHERATON HOTEL",
        meta: ["Dammam - Saudi Arabia", "2003 - 2005", "10,000m²"],
      },
      {
        name: "REST HOUSE",
        meta: ["Tyre - Lebanon", "2003", "20,000m²"],
      },
      {
        name: "PORT D’AMOUR BEACH RESORT",
        meta: ["Damour - Lebanon", "2003", "200,000m²"],
      },
      {
        name: "EKO HOTEL",
        meta: ["Lagos - Nigeria", "2002 - 2003", "6,000m²"],
      },
      {
        name: "VOILE BLEUE",
        meta: ["Byblos - Lebanon", "2002", "15,000m²"],
      },
      {
        name: "LAGUAVA BEACH RESORT",
        meta: ["Rmeilé - Lebanon", "2001 - 2005", "20,000m²"],
      },
      {
        name: "MOVENPICK HOTEL AND RESORT",
        meta: ["Beirut - Lebanon", "2001 - 2004", "12,000m²"],
      },
      {
        name: "BATROUN VILLAGE CLUB",
        meta: ["Batroun - Lebanon", "2000 - 2005", "120,000m²"],
      },
      {
        name: "NOVOTEL BEACH RESORT",
        meta: ["Dead Sea - Jordan", "1998 - 2000", "60,000m²"],
      },
      {
        name: "DUBAI BEACH MARINA RESORT",
        meta: ["Dubai - United Arab Emirates", "1998 - 2000", "12,000m²"],
      },
      {
        name: "SAIDA COUNTRY CLUB",
        meta: ["Saida - Lebanon", "1997 - 2005", "100,000m²"],
      },
      {
        name: "COUNTRY LODGE",
        meta: ["Bsalim - Lebanon", "1997 – 1999", "20,000m²"],
      },
      {
        name: "SPLASH MOUNTAIN AQUA-PARK",
        meta: ["Ain Saadé - Lebanon", "1995 - 1996", "15,000m²"],
      },
      {
        name: "DEIR EL KALAA COUNTRY CLUB",
        meta: ["Beit Mery - Lebanon", "1995 - 1996", "10,000m²"],
      },
      {
        name: "HOTEL ALEXANDRE",
        meta: ["Achrafieh - Lebanon", "1995", "2,000m²"],
      },
    ],
  },
  {
    title: "CULTURAL SITES // MUSEUMS",
    rows: [
      {
        name: "KING ABDALLAH II HOUSE OF CULRUE AND ARTS",
        meta: ["Amman - Jordan", "25,000 m²"],
      },
      {
        name: "ROBERT MOUAWAD MUSEUM",
        meta: ["Beirut - Lebanon", "1997", "5,000m²"],
      },
    ],
  },
  {
    title: "COMMERCIAL // PUBLIC BUILDINGS",
    rows: [
      {
        name: "AL NASSYRIAH RECEPTION PALACE",
        meta: ["RIYADH, SAUDI ARABIA", "2012", "15,000m²"],
      },
      {
        name: "YUNBUH EXPORT REFINERY PROJECT (YERP)",
        meta: ["YUNBUH, SAUDI ARABIA", "2011", "320,000m²"],
      },
      {
        name: "TONY WARD HAUTE COUTURE",
        meta: ["BEIRUT, LEBANON", "2011-PRESENT", "500m²"],
      },
      {
        name: "AL NASSYRIAH RECEPTION PALACE",
        meta: ["RIYADH, SAUDI ARABIA", "2012", "15,000m²"],
      },
      {
        name: "YUNBUH EXPORT REFINERY PROJECT (YERP)",
        meta: ["YUNBUH, SAUDI ARABIA", "2011", "320,000m²"],
      },
      {
        name: "TONY WARD HAUTE COUTURE",
        meta: ["BEIRUT, LEBANON", "2011-PRESENT", "500m²"],
      },
    ],
  },
];

/** Philosophy pillars — drawn from the firm's own statements. */
export const principles = [
  {
    title: "Strong, simple design",
    body: "The work is characterized by a philosophy of strong, simple design incorporating cultural and environmental forces that are unique to each site.",
    image: "/images/projects/vanishing-point.jpg",
  },
  {
    title: "Cost and buildability",
    body: "This design philosophy is integrated with a clear understanding of costs, current construction techniques and scheduling, and guided by the ever important emphasis on the client's needs and goals.",
    image: "/images/projects/a-minimalist-approach.jpg",
  },
  {
    title: "Art and culture",
    body: "Exploring the relationship between art and culture, Francis Landscapes challenges traditional concepts of design, balancing knowledge of history and tradition with sympathy for contemporary needs.",
    image: "/images/projects/a-classical-spirit.jpg",
  },
  {
    title: "Mastery of detail",
    body: "Their successful and innovative work results from exploiting a clear understanding of both conceptual and material processes, expressed through a mastery of construction and detail.",
    image: "/images/projects/juxtaposition-of-textures.jpg",
  },
];

/** Pull-quotes lifted from the firm's philosophy and profile texts. */
export const quotes = [
  {
    quote:
      "\u201cThe Firm embodies a commitment to creative solutions that melds with cultural desires and functionality.\u201d",
    author: "Philosophy \u2014 Francis Landscapes",
  },
  {
    quote:
      "\u201cHis creative landscapes express harmony and serenity that can provide a real enchantment for the soul.\u201d",
    author: "On Frederic Francis, Principal",
  },
  {
    quote: "\u201cThe overriding goal being to provide excellence and timeless design.\u201d",
    author: "Firm profile \u2014 Francis Landscapes",
  },
];

/** Capability strip captions, paired with project imagery. */
export const capabilities = [
  { caption: "Masterplanning at city scale", src: "/images/projects/urban-essence.jpg" },
  {
    caption: "Public parks that give a city its lung",
    src: "/images/projects/lungs-of-the-city.jpg",
  },
  {
    caption: "Water as the spine of a landscape",
    src: "/images/projects/mediterranean-venice.jpg",
  },
  {
    caption: "Gardens shaped around how people live",
    src: "/images/projects/this-is-not-a-framed-garden.jpg",
  },
  {
    caption: "Resorts planned around arrival and the long view",
    src: "/images/projects/basic-sensations.jpg",
  },
  {
    caption: "Roof gardens within tight loads and depths",
    src: "/images/projects/linear-transparency.jpg",
  },
  { caption: "Courtyards for campus life", src: "/images/projects/renaissance-of-a-garden.jpg" },
  {
    caption: "Landscape as a building's public face",
    src: "/images/projects/breaking-linearity.jpg",
  },
  {
    caption: "Mountain retreats set into their terrain",
    src: "/images/gallery/a-magical-setting-1.jpg",
  },
];

export const credits = {
  photography: ["Fares Jammal", "Priscilla Elora Sharuk"],
  copywriting: ["Egg Raja Farah", "Priscilla Elora Sharuk", "Carla Khatib", "Mariam Saab"],
  copyright:
    "Copyrighted material, including text and photographs, may not be downloaded from this site without the express permission of the author or owner of the copyrighted material. You may not copy, reproduce, retransmit, distribute, publish, commercially exploit or otherwise transfer any copyrighted material without written consent.",
};
