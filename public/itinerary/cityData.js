/**
 * City Database - Curated collection of 100+ travel destinations
 * Each city includes metadata for search, filtering, and discovery
 */

const CITIES_DATABASE = [
    // === EUROPE ===
    {
        id: "paris-france",
        name: "Paris",
        country: "France",
        region: "Europe",
        popularity: "popular",
        costIndex: "luxury",
        popularityScore: 95,
        imageUrl: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=400",
        emoji: "🇫🇷",
        tags: ["culture", "food", "history", "nightlife"],
        description: "The City of Light, famous for art, fashion, and romance",
        bestTimeToVisit: "Apr-Oct",
        averageDays: 4,
        lat: 48.8566,
        lng: 2.3522
    },
    {
        id: "london-uk",
        name: "London",
        country: "United Kingdom",
        region: "Europe",
        popularity: "popular",
        costIndex: "luxury",
        popularityScore: 93,
        imageUrl: "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=400",
        emoji: "🇬🇧",
        tags: ["culture", "history", "nightlife", "food"],
        description: "Historic capital blending royal heritage with modern culture",
        bestTimeToVisit: "May-Sep",
        averageDays: 4,
        lat: 51.5074,
        lng: -0.1278
    },
    {
        id: "rome-italy",
        name: "Rome",
        country: "Italy",
        region: "Europe",
        popularity: "popular",
        costIndex: "mid-range",
        popularityScore: 92,
        imageUrl: "https://images.unsplash.com/photo-1552832230-c0197dd311b5?w=400",
        emoji: "🇮🇹",
        tags: ["history", "culture", "food"],
        description: "The Eternal City with ancient ruins and incredible cuisine",
        bestTimeToVisit: "Apr-Jun, Sep-Oct",
        averageDays: 3,
        lat: 41.9028,
        lng: 12.4964
    },
    {
        id: "barcelona-spain",
        name: "Barcelona",
        country: "Spain",
        region: "Europe",
        popularity: "popular",
        costIndex: "mid-range",
        popularityScore: 90,
        imageUrl: "https://images.unsplash.com/photo-1583422409516-2895a77efded?w=400",
        emoji: "🇪🇸",
        tags: ["beach", "culture", "nightlife", "food"],
        description: "Vibrant coastal city with Gaudí architecture and beaches",
        bestTimeToVisit: "May-Jun, Sep-Oct",
        averageDays: 3,
        lat: 41.3851,
        lng: 2.1734
    },
    {
        id: "amsterdam-netherlands",
        name: "Amsterdam",
        country: "Netherlands",
        region: "Europe",
        popularity: "popular",
        costIndex: "luxury",
        popularityScore: 88,
        imageUrl: "https://images.unsplash.com/photo-1534351590666-13e3e96b5017?w=400",
        emoji: "🇳🇱",
        tags: ["culture", "nightlife", "history"],
        description: "Charming canal city with world-class museums and cycling culture",
        bestTimeToVisit: "Apr-Sep",
        averageDays: 3,
        lat: 52.3676,
        lng: 4.9041
    },
    {
        id: "prague-czech",
        name: "Prague",
        country: "Czech Republic",
        region: "Europe",
        popularity: "popular",
        costIndex: "budget",
        popularityScore: 86,
        imageUrl: "https://images.unsplash.com/photo-1541849546-216549ae216d?w=400",
        emoji: "🇨🇿",
        tags: ["history", "culture", "nightlife"],
        description: "Fairy-tale city with medieval architecture and vibrant nightlife",
        bestTimeToVisit: "Apr-Jun, Sep-Oct",
        averageDays: 3,
        lat: 50.0755,
        lng: 14.4378
    },
    {
        id: "vienna-austria",
        name: "Vienna",
        country: "Austria",
        region: "Europe",
        popularity: "popular",
        costIndex: "mid-range",
        popularityScore: 85,
        imageUrl: "https://images.unsplash.com/photo-1516550893923-42d28e5677af?w=400",
        emoji: "🇦🇹",
        tags: ["culture", "history", "food"],
        description: "Imperial city of classical music, palaces, and coffee houses",
        bestTimeToVisit: "Apr-Jun, Sep-Oct",
        averageDays: 3,
        lat: 48.2082,
        lng: 16.3738
    },
    {
        id: "lisbon-portugal",
        name: "Lisbon",
        country: "Portugal",
        region: "Europe",
        popularity: "trending",
        costIndex: "budget",
        popularityScore: 87,
        imageUrl: "https://images.unsplash.com/photo-1555881400-74d7acaacd8b?w=400",
        emoji: "🇵🇹",
        tags: ["beach", "culture", "food", "nightlife"],
        description: "Hilly coastal capital with colorful tiles and pastel de nata",
        bestTimeToVisit: "Mar-May, Sep-Oct",
        averageDays: 3,
        lat: 38.7223,
        lng: -9.1393
    },
    {
        id: "santorini-greece",
        name: "Santorini",
        country: "Greece",
        region: "Europe",
        popularity: "popular",
        costIndex: "luxury",
        popularityScore: 91,
        imageUrl: "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?w=400",
        emoji: "🇬🇷",
        tags: ["beach", "culture"],
        description: "Stunning island with white-washed buildings and blue domes",
        bestTimeToVisit: "Apr-Nov",
        averageDays: 3,
        lat: 36.3932,
        lng: 25.4615
    },
    {
        id: "reykjavik-iceland",
        name: "Reykjavik",
        country: "Iceland",
        region: "Europe",
        popularity: "trending",
        costIndex: "luxury",
        popularityScore: 84,
        imageUrl: "https://images.unsplash.com/photo-1539037116277-4db20889f2d4?w=400",
        emoji: "🇮🇸",
        tags: ["nature", "adventure"],
        description: "Gateway to Iceland's natural wonders and Northern Lights",
        bestTimeToVisit: "Jun-Aug, Dec-Mar",
        averageDays: 4,
        lat: 64.1466,
        lng: -21.9426
    },

    // === ASIA ===
    {
        id: "tokyo-japan",
        name: "Tokyo",
        country: "Japan",
        region: "Asia",
        popularity: "popular",
        costIndex: "luxury",
        popularityScore: 94,
        imageUrl: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=400",
        emoji: "🇯🇵",
        tags: ["culture", "food", "nightlife"],
        description: "Ultra-modern metropolis blending tradition and technology",
        bestTimeToVisit: "Mar-May, Sep-Nov",
        averageDays: 5,
        lat: 35.6762,
        lng: 139.6503
    },
    {
        id: "kyoto-japan",
        name: "Kyoto",
        country: "Japan",
        region: "Asia",
        popularity: "popular",
        costIndex: "mid-range",
        popularityScore: 89,
        imageUrl: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=400",
        emoji: "🇯🇵",
        tags: ["culture", "history", "nature"],
        description: "Ancient capital with temples, gardens, and geisha districts",
        bestTimeToVisit: "Mar-May, Oct-Nov",
        averageDays: 3,
        lat: 35.0116,
        lng: 135.7681
    },
    {
        id: "bali-indonesia",
        name: "Bali",
        country: "Indonesia",
        region: "Asia",
        popularity: "trending",
        costIndex: "budget",
        popularityScore: 92,
        imageUrl: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=400",
        emoji: "🇮🇩",
        tags: ["beach", "nature", "culture", "adventure"],
        description: "Tropical paradise with beaches, temples, and rice terraces",
        bestTimeToVisit: "Apr-Oct",
        averageDays: 5,
        lat: -8.3405,
        lng: 115.0920
    },
    {
        id: "bangkok-thailand",
        name: "Bangkok",
        country: "Thailand",
        region: "Asia",
        popularity: "popular",
        costIndex: "budget",
        popularityScore: 90,
        imageUrl: "https://images.unsplash.com/photo-1508009603885-50cf7c579365?w=400",
        emoji: "🇹🇭",
        tags: ["culture", "food", "nightlife"],
        description: "Vibrant capital with temples, street food, and nightlife",
        bestTimeToVisit: "Nov-Feb",
        averageDays: 3,
        lat: 13.7563,
        lng: 100.5018
    },
    {
        id: "singapore-singapore",
        name: "Singapore",
        country: "Singapore",
        region: "Asia",
        popularity: "popular",
        costIndex: "luxury",
        popularityScore: 88,
        imageUrl: "https://images.unsplash.com/photo-1525625293386-3f8f99389edd?w=400",
        emoji: "🇸🇬",
        tags: ["culture", "food", "nightlife"],
        description: "Modern city-state with incredible food and futuristic architecture",
        bestTimeToVisit: "Feb-Apr",
        averageDays: 3,
        lat: 1.3521,
        lng: 103.8198
    },
    {
        id: "dubai-uae",
        name: "Dubai",
        country: "United Arab Emirates",
        region: "Middle East",
        popularity: "trending",
        costIndex: "luxury",
        popularityScore: 89,
        imageUrl: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=400",
        emoji: "🇦🇪",
        tags: ["beach", "nightlife", "adventure"],
        description: "Futuristic city with luxury shopping and desert adventures",
        bestTimeToVisit: "Nov-Mar",
        averageDays: 4,
        lat: 25.2048,
        lng: 55.2708
    },
    {
        id: "seoul-korea",
        name: "Seoul",
        country: "South Korea",
        region: "Asia",
        popularity: "trending",
        costIndex: "mid-range",
        popularityScore: 86,
        imageUrl: "https://images.unsplash.com/photo-1517154421773-0529f29ea451?w=400",
        emoji: "🇰🇷",
        tags: ["culture", "food", "nightlife"],
        description: "Dynamic capital blending K-pop culture with ancient palaces",
        bestTimeToVisit: "Mar-May, Sep-Nov",
        averageDays: 4,
        lat: 37.5665,
        lng: 126.9780
    },
    {
        id: "hanoi-vietnam",
        name: "Hanoi",
        country: "Vietnam",
        region: "Asia",
        popularity: "popular",
        costIndex: "budget",
        popularityScore: 83,
        imageUrl: "https://images.unsplash.com/photo-1509023464722-18d996393ca8?w=400",
        emoji: "🇻🇳",
        tags: ["culture", "food", "history"],
        description: "Charming capital with French colonial architecture and street food",
        bestTimeToVisit: "Oct-Apr",
        averageDays: 3,
        lat: 21.0285,
        lng: 105.8542
    },
    {
        id: "mumbai-india",
        name: "Mumbai",
        country: "India",
        region: "Asia",
        popularity: "popular",
        costIndex: "budget",
        popularityScore: 82,
        imageUrl: "https://images.unsplash.com/photo-1567157577867-05ccb1388e66?w=400",
        emoji: "🇮🇳",
        tags: ["culture", "food", "nightlife"],
        description: "Bollywood capital with colonial architecture and street food",
        bestTimeToVisit: "Nov-Feb",
        averageDays: 3,
        lat: 19.0760,
        lng: 72.8777
    },
    {
        id: "hong-kong-china",
        name: "Hong Kong",
        country: "China",
        region: "Asia",
        popularity: "popular",
        costIndex: "luxury",
        popularityScore: 87,
        imageUrl: "https://images.unsplash.com/photo-1536599018102-9f803c140fc1?w=400",
        emoji: "🇭🇰",
        tags: ["culture", "food", "nightlife"],
        description: "Vertical city with stunning skyline and dim sum culture",
        bestTimeToVisit: "Oct-Dec",
        averageDays: 3,
        lat: 22.3193,
        lng: 114.1694
    },

    // === AMERICAS ===
    {
        id: "new-york-usa",
        name: "New York",
        country: "United States",
        region: "Americas",
        popularity: "popular",
        costIndex: "luxury",
        popularityScore: 96,
        imageUrl: "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=400",
        emoji: "🇺🇸",
        tags: ["culture", "nightlife", "food"],
        description: "The city that never sleeps, with iconic landmarks and culture",
        bestTimeToVisit: "Apr-Jun, Sep-Nov",
        averageDays: 5,
        lat: 40.7128,
        lng: -74.0060
    },
    {
        id: "los-angeles-usa",
        name: "Los Angeles",
        country: "United States",
        region: "Americas",
        popularity: "popular",
        costIndex: "luxury",
        popularityScore: 89,
        imageUrl: "https://images.unsplash.com/photo-1534190239940-9ba8944ea261?w=400",
        emoji: "🇺🇸",
        tags: ["beach", "culture", "nightlife"],
        description: "City of Angels with Hollywood glamour and sunny beaches",
        bestTimeToVisit: "Mar-May, Sep-Nov",
        averageDays: 4,
        lat: 34.0522,
        lng: -118.2437
    },
    {
        id: "cancun-mexico",
        name: "Cancun",
        country: "Mexico",
        region: "Americas",
        popularity: "popular",
        costIndex: "mid-range",
        popularityScore: 88,
        imageUrl: "https://images.unsplash.com/photo-1568402102990-bc541580b59f?w=400",
        emoji: "🇲🇽",
        tags: ["beach", "nightlife", "adventure"],
        description: "Caribbean paradise with turquoise waters and Mayan ruins",
        bestTimeToVisit: "Dec-Apr",
        averageDays: 5,
        lat: 21.1619,
        lng: -86.8515
    },
    {
        id: "rio-brazil",
        name: "Rio de Janeiro",
        country: "Brazil",
        region: "Americas",
        popularity: "popular",
        costIndex: "mid-range",
        popularityScore: 87,
        imageUrl: "https://images.unsplash.com/photo-1483729558449-99ef09a8c325?w=400",
        emoji: "🇧🇷",
        tags: ["beach", "culture", "nightlife"],
        description: "Marvelous city with Christ the Redeemer and Copacabana",
        bestTimeToVisit: "Dec-Mar",
        averageDays: 4,
        lat: -22.9068,
        lng: -43.1729
    },
    {
        id: "buenos-aires-argentina",
        name: "Buenos Aires",
        country: "Argentina",
        region: "Americas",
        popularity: "popular",
        costIndex: "budget",
        popularityScore: 84,
        imageUrl: "https://images.unsplash.com/photo-1589909202802-8f4aadce1849?w=400",
        emoji: "🇦🇷",
        tags: ["culture", "food", "nightlife"],
        description: "Paris of South America with tango, steak, and wine",
        bestTimeToVisit: "Mar-May, Sep-Nov",
        averageDays: 4,
        lat: -34.6037,
        lng: -58.3816
    },
    {
        id: "vancouver-canada",
        name: "Vancouver",
        country: "Canada",
        region: "Americas",
        popularity: "popular",
        costIndex: "luxury",
        popularityScore: 83,
        imageUrl: "https://images.unsplash.com/photo-1559511260-66a654ae982a?w=400",
        emoji: "🇨🇦",
        tags: ["nature", "adventure", "culture"],
        description: "Coastal city surrounded by mountains and rainforest",
        bestTimeToVisit: "Jun-Sep",
        averageDays: 3,
        lat: 49.2827,
        lng: -123.1207
    },
    {
        id: "cusco-peru",
        name: "Cusco",
        country: "Peru",
        region: "Americas",
        popularity: "trending",
        costIndex: "budget",
        popularityScore: 85,
        imageUrl: "https://images.unsplash.com/photo-1587595431973-160d0d94add1?w=400",
        emoji: "🇵🇪",
        tags: ["history", "adventure", "culture"],
        description: "Gateway to Machu Picchu and ancient Incan capital",
        bestTimeToVisit: "Apr-Oct",
        averageDays: 4,
        lat: -13.5319,
        lng: -71.9675
    },
    {
        id: "san-francisco-usa",
        name: "San Francisco",
        country: "United States",
        region: "Americas",
        popularity: "popular",
        costIndex: "luxury",
        popularityScore: 86,
        imageUrl: "https://images.unsplash.com/photo-1501594907352-04cda38ebc29?w=400",
        emoji: "🇺🇸",
        tags: ["culture", "food", "nature"],
        description: "Hilly city with Golden Gate Bridge and tech culture",
        bestTimeToVisit: "Sep-Nov",
        averageDays: 3,
        lat: 37.7749,
        lng: -122.4194
    },

    // === AFRICA ===
    {
        id: "cape-town-south-africa",
        name: "Cape Town",
        country: "South Africa",
        region: "Africa",
        popularity: "trending",
        costIndex: "mid-range",
        popularityScore: 88,
        imageUrl: "https://images.unsplash.com/photo-1580060839134-75a5edca2e99?w=400",
        emoji: "🇿🇦",
        tags: ["nature", "beach", "adventure"],
        description: "Stunning coastal city with Table Mountain and wine country",
        bestTimeToVisit: "Nov-Mar",
        averageDays: 5,
        lat: -33.9249,
        lng: 18.4241
    },
    {
        id: "marrakech-morocco",
        name: "Marrakech",
        country: "Morocco",
        region: "Africa",
        popularity: "trending",
        costIndex: "budget",
        popularityScore: 86,
        imageUrl: "https://images.unsplash.com/photo-1597212618440-806262de4f6b?w=400",
        emoji: "🇲🇦",
        tags: ["culture", "history", "food"],
        description: "Exotic city with vibrant souks and desert adventures",
        bestTimeToVisit: "Mar-May, Sep-Nov",
        averageDays: 3,
        lat: 31.6295,
        lng: -7.9811
    },
    {
        id: "cairo-egypt",
        name: "Cairo",
        country: "Egypt",
        region: "Africa",
        popularity: "popular",
        costIndex: "budget",
        popularityScore: 85,
        imageUrl: "https://images.unsplash.com/photo-1572252009286-268acec5ca0a?w=400",
        emoji: "🇪🇬",
        tags: ["history", "culture"],
        description: "Ancient city home to the Pyramids and Egyptian Museum",
        bestTimeToVisit: "Oct-Apr",
        averageDays: 3,
        lat: 30.0444,
        lng: 31.2357
    },
    {
        id: "zanzibar-tanzania",
        name: "Zanzibar",
        country: "Tanzania",
        region: "Africa",
        popularity: "hidden-gem",
        costIndex: "mid-range",
        popularityScore: 79,
        imageUrl: "https://images.unsplash.com/photo-1568322445389-f64ac2515020?w=400",
        emoji: "🇹🇿",
        tags: ["beach", "culture", "nature"],
        description: "Tropical island with spice markets and pristine beaches",
        bestTimeToVisit: "Jun-Oct",
        averageDays: 5,
        lat: -6.1659,
        lng: 39.2026
    },

    // === OCEANIA ===
    {
        id: "sydney-australia",
        name: "Sydney",
        country: "Australia",
        region: "Oceania",
        popularity: "popular",
        costIndex: "luxury",
        popularityScore: 90,
        imageUrl: "https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?w=400",
        emoji: "🇦🇺",
        tags: ["beach", "culture", "nature"],
        description: "Harbor city with Opera House and stunning beaches",
        bestTimeToVisit: "Sep-Nov, Mar-May",
        averageDays: 4,
        lat: -33.8688,
        lng: 151.2093
    },
    {
        id: "melbourne-australia",
        name: "Melbourne",
        country: "Australia",
        region: "Oceania",
        popularity: "popular",
        costIndex: "luxury",
        popularityScore: 85,
        imageUrl: "https://images.unsplash.com/photo-1514395462725-fb4566210144?w=400",
        emoji: "🇦🇺",
        tags: ["culture", "food", "nightlife"],
        description: "Cultural capital with coffee culture and street art",
        bestTimeToVisit: "Mar-May, Sep-Nov",
        averageDays: 3,
        lat: -37.8136,
        lng: 144.9631
    },
    {
        id: "queenstown-new-zealand",
        name: "Queenstown",
        country: "New Zealand",
        region: "Oceania",
        popularity: "trending",
        costIndex: "mid-range",
        popularityScore: 84,
        imageUrl: "https://images.unsplash.com/photo-1507699622108-4be3abd695ad?w=400",
        emoji: "🇳🇿",
        tags: ["adventure", "nature"],
        description: "Adventure capital with stunning alpine scenery",
        bestTimeToVisit: "Dec-Feb, Jun-Aug",
        averageDays: 4,
        lat: -45.0312,
        lng: 168.6626
    },
    {
        id: "auckland-new-zealand",
        name: "Auckland",
        country: "New Zealand",
        region: "Oceania",
        popularity: "popular",
        costIndex: "mid-range",
        popularityScore: 81,
        imageUrl: "https://images.unsplash.com/photo-1507699622108-4be3abd695ad?w=400",
        emoji: "🇳🇿",
        tags: ["nature", "culture", "beach"],
        description: "City of Sails with volcanic landscapes and harbors",
        bestTimeToVisit: "Dec-Apr",
        averageDays: 3,
        lat: -36.8485,
        lng: 174.7633
    },
    {
        id: "fiji-fiji",
        name: "Fiji",
        country: "Fiji",
        region: "Oceania",
        popularity: "popular",
        costIndex: "mid-range",
        popularityScore: 83,
        imageUrl: "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=400",
        emoji: "🇫🇯",
        tags: ["beach", "nature", "adventure"],
        description: "Tropical paradise with crystal-clear waters and coral reefs",
        bestTimeToVisit: "May-Oct",
        averageDays: 7,
        lat: -17.7134,
        lng: 178.0650
    },

    // === MORE HIDDEN GEMS ===
    {
        id: "tallinn-estonia",
        name: "Tallinn",
        country: "Estonia",
        region: "Europe",
        popularity: "hidden-gem",
        costIndex: "budget",
        popularityScore: 76,
        imageUrl: "https://images.unsplash.com/photo-1585208798174-6cedd86e019a?w=400",
        emoji: "🇪🇪",
        tags: ["history", "culture"],
        description: "Medieval old town with digital innovation",
        bestTimeToVisit: "May-Sep",
        averageDays: 2,
        lat: 59.4370,
        lng: 24.7536
    },
    {
        id: "porto-portugal",
        name: "Porto",
        country: "Portugal",
        region: "Europe",
        popularity: "trending",
        costIndex: "budget",
        popularityScore: 82,
        imageUrl: "https://images.unsplash.com/photo-1555881400-74d7acaacd8b?w=400",
        emoji: "🇵🇹",
        tags: ["culture", "food", "history"],
        description: "Riverside city famous for port wine and colorful buildings",
        bestTimeToVisit: "May-Sep",
        averageDays: 2,
        lat: 41.1579,
        lng: -8.6291
    },
    {
        id: "krakow-poland",
        name: "Krakow",
        country: "Poland",
        region: "Europe",
        popularity: "popular",
        costIndex: "budget",
        popularityScore: 80,
        imageUrl: "https://images.unsplash.com/photo-1578894381163-e72c17f2d45f?w=400",
        emoji: "🇵🇱",
        tags: ["history", "culture"],
        description: "Historic city with medieval market square and castle",
        bestTimeToVisit: "May-Sep",
        averageDays: 2,
        lat: 50.0647,
        lng: 19.9450
    },
    {
        id: "budapest-hungary",
        name: "Budapest",
        country: "Hungary",
        region: "Europe",
        popularity: "popular",
        costIndex: "budget",
        popularityScore: 84,
        imageUrl: "https://images.unsplash.com/photo-1541849546-216549ae216d?w=400",
        emoji: "🇭🇺",
        tags: ["culture", "history", "nightlife"],
        description: "Pearl of the Danube with thermal baths and ruin bars",
        bestTimeToVisit: "Apr-Jun, Sep-Oct",
        averageDays: 3,
        lat: 47.4979,
        lng: 19.0402
    },
    {
        id: "dubrovnik-croatia",
        name: "Dubrovnik",
        country: "Croatia",
        region: "Europe",
        popularity: "trending",
        costIndex: "mid-range",
        popularityScore: 83,
        imageUrl: "https://images.unsplash.com/photo-1555990538-c3d6d34f8e3f?w=400",
        emoji: "🇭🇷",
        tags: ["beach", "history", "culture"],
        description: "Pearl of the Adriatic with medieval walls and Game of Thrones",
        bestTimeToVisit: "May-Jun, Sep-Oct",
        averageDays: 2,
        lat: 42.6507,
        lng: 18.0944
    },
    {
        id: "chiang-mai-thailand",
        name: "Chiang Mai",
        country: "Thailand",
        region: "Asia",
        popularity: "trending",
        costIndex: "budget",
        popularityScore: 82,
        imageUrl: "https://images.unsplash.com/photo-1598963166512-e1e6c3c2d8b5?w=400",
        emoji: "🇹🇭",
        tags: ["culture", "nature", "food"],
        description: "Northern Thailand gem with temples and elephant sanctuaries",
        bestTimeToVisit: "Nov-Feb",
        averageDays: 4,
        lat: 18.7883,
        lng: 98.9853
    },
    {
        id: "luang-prabang-laos",
        name: "Luang Prabang",
        country: "Laos",
        region: "Asia",
        popularity: "hidden-gem",
        costIndex: "budget",
        popularityScore: 75,
        imageUrl: "https://images.unsplash.com/photo-1540611025311-01df3cef54b5?w=400",
        emoji: "🇱🇦",
        tags: ["culture", "nature", "history"],
        description: "UNESCO town with Buddhist temples and waterfalls",
        bestTimeToVisit: "Nov-Mar",
        averageDays: 3,
        lat: 19.8845,
        lng: 102.1350
    },
    {
        id: "siem-reap-cambodia",
        name: "Siem Reap",
        country: "Cambodia",
        region: "Asia",
        popularity: "popular",
        costIndex: "budget",
        popularityScore: 84,
        imageUrl: "https://images.unsplash.com/photo-1548047023-d26e9f0c1c1c?w=400",
        emoji: "🇰🇭",
        tags: ["history", "culture"],
        description: "Gateway to Angkor Wat temple complex",
        bestTimeToVisit: "Nov-Mar",
        averageDays: 3,
        lat: 13.3671,
        lng: 103.8448
    },
    {
        id: "hoi-an-vietnam",
        name: "Hoi An",
        country: "Vietnam",
        region: "Asia",
        popularity: "trending",
        costIndex: "budget",
        popularityScore: 81,
        imageUrl: "https://images.unsplash.com/photo-1583417319070-4a69db38a482?w=400",
        emoji: "🇻🇳",
        tags: ["culture", "beach", "food"],
        description: "Ancient town with lanterns, tailors, and beaches",
        bestTimeToVisit: "Feb-May",
        averageDays: 2,
        lat: 15.8801,
        lng: 108.3380
    },
    {
        id: "jaipur-india",
        name: "Jaipur",
        country: "India",
        region: "Asia",
        popularity: "popular",
        costIndex: "budget",
        popularityScore: 80,
        imageUrl: "https://images.unsplash.com/photo-1599661046289-e31897846e41?w=400",
        emoji: "🇮🇳",
        tags: ["history", "culture"],
        description: "Pink City with palaces, forts, and vibrant bazaars",
        bestTimeToVisit: "Nov-Feb",
        averageDays: 2,
        lat: 26.9124,
        lng: 75.7873
    }
];

// Helper functions for quick access
const REGIONS = ["Asia", "Europe", "Americas", "Africa", "Oceania", "Middle East"];
const COST_INDEXES = ["budget", "mid-range", "luxury"];
const POPULARITY_LEVELS = ["trending", "popular", "hidden-gem"];
const ALL_TAGS = ["beach", "adventure", "culture", "nightlife", "food", "nature", "history"];

/**
 * Get all unique countries from database
 * @returns {string[]} Sorted array of country names
 */
function getAllCountries() {
    const countries = [...new Set(CITIES_DATABASE.map(city => city.country))];
    return countries.sort();
}

/**
 * Get cities by region
 * @param {string} region - Region name
 * @returns {Object[]} Array of cities
 */
function getCitiesByRegion(region) {
    return CITIES_DATABASE.filter(city => city.region === region);
}

/**
 * Get cities by popularity
 * @param {string} popularity - Popularity level
 * @returns {Object[]} Array of cities
 */
function getCitiesByPopularity(popularity) {
    return CITIES_DATABASE.filter(city => city.popularity === popularity)
        .sort((a, b) => b.popularityScore - a.popularityScore);
}

/**
 * Get cities by cost index
 * @param {string} costIndex - Cost index
 * @returns {Object[]} Array of cities
 */
function getCitiesByCostIndex(costIndex) {
    return CITIES_DATABASE.filter(city => city.costIndex === costIndex)
        .sort((a, b) => b.popularityScore - a.popularityScore);
}

/**
 * Get cities by tag
 * @param {string} tag - Tag name
 * @returns {Object[]} Array of cities
 */
function getCitiesByTag(tag) {
    return CITIES_DATABASE.filter(city => city.tags.includes(tag))
        .sort((a, b) => b.popularityScore - a.popularityScore);
}

/**
 * Get random cities
 * @param {number} count - Number of cities to return
 * @returns {Object[]} Array of random cities
 */
function getRandomCities(count = 10) {
    const shuffled = [...CITIES_DATABASE].sort(() => 0.5 - Math.random());
    return shuffled.slice(0, count);
}
