/**
 * Multi-level geographic and destination dataset for Roamy Vibes 3D Aerial Explore.
 * Supports:
 * - Level 0: World overview & country registry
 * - Level 1: Country (with correct administrative division terminology per country)
 * - Level 2: Region / State / Prefecture / Canton / Province
 * - Level 3: City / District / Municipality
 * - Level 4: Attraction / Best Places to Visit
 *
 * Sourced with verified photography from Wikimedia Commons & Unsplash.
 */

import { POPULAR_PLACE_COUNTRIES } from "./popularPlaces";

export const WORLD_CENTER = [20, 20];
export const WORLD_ZOOM = 2.2;
export const WORLD_PITCH = 58;
export const WORLD_BEARING = 0;

// Only these countries get a highlighted name label on the world map (ISO 3166-1 alpha-3).
export const POPULAR_TOURIST_ISO3 = [
  "IND", "USA", "FRA", "JPN", "CHE", "THA", "ITA", "ESP", "ARE", "GBR",
  "TUR", "EGY", "MYS", "SGP", "AUS", "GRC", "DEU", "NLD", "PRT", "AUT",
  "CZE", "HUN", "MEX", "BRA", "ARG", "PER", "CAN", "NZL", "IDN", "VNM",
  "KHM", "LKA", "NPL", "MDV", "KEN", "TZA", "ZAF", "MAR", "NOR", "ISL",
  "IRL", "KOR", "CHN", "HRV", "JOR", "OMN", "QAT", "CUB", "JAM", "RUS",
];

// Full zoom-out used by the WORLD VIEW button (whole globe, flat)
export const WORLD_FULL_CENTER = [10, 15];
export const WORLD_FULL_ZOOM = 1.9;
export const WORLD_FULL_PITCH = 0;

const DETAILED_COUNTRIES = [
  {
    id: "india",
    name: "India",
    iso: "IND",
    continent: "Asia",
    flag: "🇮🇳",
    center: [78.9629, 20.5937],
    zoom: 4.8,
    pitch: 60,
    bearing: -10,
    adminType: "States & Union Territories",
    summary: "A subcontinental kaleidoscope of snow-crested Himalayas, royal desert fortresses, tropical backwaters, and ancient spiritual heritage.",
    coverImage: "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&w=1200&q=80",
    attribution: "Photo by Sylwia Bartyzel on Unsplash",
    regions: [
      {
        id: "tamil-nadu",
        name: "Tamil Nadu",
        adminName: "State",
        center: [78.6569, 11.1271],
        zoom: 6.8,
        pitch: 60,
        bearing: -5,
        summary: "Cradle of classical Dravidian culture, towering temple gopurams, the Bay of Bengal coastline, and misty Nilgiri tea hills.",
        coverImage: "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=1000&q=80",
        attribution: "Photo by Naveen Annam on Unsplash",
        cities: [
          {
            id: "chennai",
            name: "Chennai",
            typeName: "Metropolitan District",
            center: [80.2707, 13.0827],
            zoom: 11.5,
            pitch: 62,
            bearing: -15,
            summary: "The cultural gateway to South India, renowned for classical music traditions, colonial British heritage, and expansive golden beaches.",
            coverImage: "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=1000&q=80",
            attribution: "Photo by Naveen Annam on Unsplash",
            bestSeason: "November to February",
            duration: "2-3 days",
            attractions: [
              {
                id: "marina-beach",
                name: "Marina Beach",
                category: "Coastal Landmark",
                center: [80.2825, 13.0500],
                zoom: 14.5,
                pitch: 65,
                bearing: -20,
                summary: "One of the world's longest natural urban beaches stretching 13 km along the Bay of Bengal, famous for vibrant evening street food and ocean breezes.",
                coverImage: "/images/marina-beach.jpg",
                objectPosition: "left bottom",
                attribution: "Wikimedia Commons / Unsplash",
                bestTime: "5:00 AM – 8:00 AM & 4:30 PM – 7:30 PM",
                activities: ["Sunrise beach promenade", "Local sundal & seafood tasting", "Lighthouse panoramic observation"],
                budget: "Free public access",
                howToReach: "Located along Kamarajar Promenade; 4 km from Chennai Central Railway Station."
              },
              {
                id: "kapaleeshwarar-temple",
                name: "Kapaleeshwarar Temple",
                category: "Heritage Monument",
                center: [80.2694, 13.0336],
                zoom: 15.0,
                pitch: 60,
                bearing: 0,
                summary: "7th-century Dravidian temple complex dedicated to Lord Shiva, renowned for its colorful 37m sculpted gopuram.",
                coverImage: "/images/kapaleeshwarar-temple.avif",
                objectPosition: "center top",
                attribution: "Photo via Wikimedia Commons",
                bestTime: "Morning puja (6:00 AM - 11:00 AM)",
                activities: ["Architectural photography", "Temple music listening", "Mylapore heritage walk"],
                budget: "Free entry",
                howToReach: "Situated in Mylapore; accessible via bus, metro, and auto rickshaws."
              }
            ]
          },
          {
            id: "madurai",
            name: "Madurai",
            typeName: "District",
            center: [78.1198, 9.9252],
            zoom: 11.2,
            pitch: 60,
            bearing: 0,
            summary: "The Athens of the East, continuous habitation for over two millennia around the magnificent Meenakshi Amman Temple.",
            coverImage: "https://images.unsplash.com/photo-1609137144813-7d9921338f24?auto=format&fit=crop&w=1000&q=80",
            attribution: "Photo via Wikimedia Commons",
            bestSeason: "October to March",
            duration: "2 days",
            attractions: [
              {
                id: "meenakshi-temple",
                name: "Meenakshi Amman Temple",
                category: "Heritage Monument",
                center: [78.1194, 9.9195],
                zoom: 15.0,
                pitch: 60,
                bearing: 0,
                summary: "Historic Hindu temple with 14 gateway gopurams decorated with thousands of colorful mythological figures.",
                coverImage: "https://images.unsplash.com/photo-1609137144813-7d9921338f24?auto=format&fit=crop&w=1000&q=80",
                attribution: "Wikimedia Commons",
                bestTime: "Early morning or evening aarti",
                activities: ["Hall of 1000 Pillars visit", "Evening temple ceremony", "Silk shopping"],
                budget: "Free (special darshan available)",
                howToReach: "Center of Madurai city."
              }
            ]
          }
        ]
      },
      {
        id: "kerala",
        name: "Kerala",
        adminName: "State",
        center: [76.2711, 10.8505],
        zoom: 7.0,
        pitch: 60,
        bearing: -5,
        summary: "Narrow tropical paradise along the Malabar Coast, blessed with emerald palm lagoons, cardamom hills, and classical arts.",
        coverImage: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=1000&q=80",
        attribution: "Photo by Abhiram P on Unsplash",
        cities: [
          {
            id: "idukki",
            name: "Idukki",
            typeName: "Highland District",
            center: [77.1025, 9.8500],
            zoom: 11.0,
            pitch: 62,
            bearing: -10,
            summary: "Mountain district in the Western Ghats home to Anamudi peak, wildlife sanctuaries, and rolling tea carpet mountains.",
            coverImage: "https://images.unsplash.com/photo-1593693397690-362cb9666fc2?auto=format&fit=crop&w=1000&q=80",
            attribution: "Photo by Sreehari Devadas on Unsplash",
            bestSeason: "September to May",
            duration: "3-4 days",
            attractions: [
              {
                id: "munnar",
                name: "Munnar",
                category: "Hill Station & Tea Country",
                center: [77.0595, 10.0889],
                zoom: 13.8,
                pitch: 65,
                bearing: -15,
                summary: "Perched at 1,600m at the confluence of three mountain streams, renowned for endless manicured green tea gardens, misty viewpoints, and rare Neelakurinji blooms.",
                coverImage: "https://images.unsplash.com/photo-1593693397690-362cb9666fc2?auto=format&fit=crop&w=1000&q=80",
                attribution: "Photo by Sreehari Devadas on Unsplash",
                bestTime: "October to April",
                activities: ["Tea museum tour", "Trek to Top Station", "Spotting Nilgiri Tahr at Eravikulam National Park"],
                budget: "Moderate",
                howToReach: "110 km from Cochin International Airport (COK) by scenic road."
              },
              {
                id: "mattupetty-dam",
                name: "Mattupetty Dam & Lake",
                category: "Nature & Lake",
                center: [77.1235, 10.1065],
                zoom: 14.0,
                pitch: 60,
                bearing: 0,
                summary: "Concrete gravity dam surrounded by lush tea hills where wild elephants frequently visit the water's edge.",
                coverImage: "https://images.unsplash.com/photo-1588668214407-6ea9a6d8c272?auto=format&fit=crop&w=1000&q=80",
                attribution: "Photo via Wikimedia Commons",
                bestTime: "Morning 9:30 AM – 3:30 PM",
                activities: ["Speedboating", "Elephant watching", "Tea garden photo shoots"],
                budget: "Boat ticket ~₹500",
                howToReach: "13 km east of Munnar town on Top Station highway."
              }
            ]
          },
          {
            id: "alleppey",
            name: "Alleppey (Alappuzha)",
            typeName: "Coastal District",
            center: [76.3388, 9.4981],
            zoom: 11.5,
            pitch: 58,
            bearing: 0,
            summary: "The Venice of the East, famed for its labyrinthine network of tranquil canals, coconut groves, and traditional houseboats.",
            coverImage: "https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?auto=format&fit=crop&w=1000&q=80",
            attribution: "Photo via Unsplash",
            bestSeason: "October to March",
            duration: "2 days",
            attractions: [
              {
                id: "vembanad-backwaters",
                name: "Vembanad Backwaters",
                category: "Canal & Lake System",
                center: [76.3500, 9.5800],
                zoom: 13.0,
                pitch: 55,
                bearing: 0,
                summary: "India's longest lake hosting the annual Nehru Trophy Snake Boat Race and leisurely overnight eco-houseboat cruises.",
                coverImage: "https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?auto=format&fit=crop&w=1000&q=80",
                attribution: "Wikimedia Commons",
                bestTime: "Sunset cruise (4:30 PM – 6:30 PM)",
                activities: ["Overnight houseboat stay", "Village canal canoe ride", "Fresh Karimeen fish dining"],
                budget: "Moderate to Luxury",
                howToReach: "85 km south of Cochin Airport."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    id: "usa",
    name: "United States",
    iso: "USA",
    continent: "North America",
    flag: "🇺🇸",
    center: [-98.5795, 39.8283],
    zoom: 4.2,
    pitch: 58,
    bearing: 0,
    adminType: "States",
    summary: "A vast continent-spanning nation featuring dramatic Pacific coastlines, alpine national parks, neon cities, and rich cinematic culture.",
    coverImage: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80",
    attribution: "Photo by Bailey Zindel on Unsplash",
    regions: [
      {
        id: "california",
        name: "California",
        adminName: "State",
        center: [-119.4179, 36.7783],
        zoom: 6.2,
        pitch: 62,
        bearing: -15,
        summary: "The Golden State: sun-drenched Pacific coast, ancient redwood forests, Sierra Nevada peaks, and world capital of entertainment and tech.",
        coverImage: "https://images.unsplash.com/photo-1580655653885-65763b2597d0?auto=format&fit=crop&w=1000&q=80",
        attribution: "Photo by Cedric Letsch on Unsplash",
        cities: [
          {
            id: "los-angeles",
            name: "Los Angeles",
            typeName: "County / City",
            center: [-118.2437, 34.0522],
            zoom: 11.2,
            pitch: 65,
            bearing: -20,
            summary: "The sprawling Southern California entertainment capital, home to movie studios, sun-kissed beaches, and world-class culinary scenes.",
            coverImage: "https://images.unsplash.com/photo-1580655653885-65763b2597d0?auto=format&fit=crop&w=1000&q=80",
            attribution: "Photo by Cedric Letsch on Unsplash",
            bestSeason: "March to May & September to November",
            duration: "3-5 days",
            attractions: [
              {
                id: "hollywood",
                name: "Hollywood",
                category: "Cultural District",
                center: [-118.3287, 34.1016],
                zoom: 14.5,
                pitch: 65,
                bearing: -25,
                summary: "The world's movie capital with the iconic hilltop Hollywood Sign, Walk of Fame terrazzo stars, and historic TCL Chinese Theatre.",
                coverImage: "https://images.unsplash.com/photo-1580655653885-65763b2597d0?auto=format&fit=crop&w=1000&q=80",
                attribution: "Photo by Cedric Letsch on Unsplash",
                bestTime: "Morning walk & afternoon studio tour",
                activities: ["Walk of Fame stroll", "Griffith Observatory sunset view", "Warner Bros studio backlot tour"],
                budget: "Moderate",
                howToReach: "Accessible via Metro B Line (Red) to Hollywood/Highland station."
              },
              {
                id: "santa-monica-pier",
                name: "Santa Monica Pier",
                category: "Coastal Boardwalk",
                center: [-118.4984, 34.0099],
                zoom: 14.2,
                pitch: 60,
                bearing: -10,
                summary: "Historic 1909 pier marking the official end of Route 66, featuring the solar-powered Pacific Park Ferris Wheel and ocean sunset vistas.",
                coverImage: "https://images.unsplash.com/photo-1515895309288-a3815ab7cf81?auto=format&fit=crop&w=1000&q=80",
                attribution: "Photo via Unsplash",
                bestTime: "Late afternoon until dusk",
                activities: ["Ferris wheel ride", "Boardwalk biking", "Beach volleyball"],
                budget: "Free pier access; ride tickets separate",
                howToReach: "Terminus of Metro E Line."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    id: "france",
    name: "France",
    iso: "FRA",
    continent: "Europe",
    flag: "🇫🇷",
    center: [2.2137, 46.2276],
    zoom: 5.2,
    pitch: 58,
    bearing: 0,
    adminType: "Administrative Regions",
    summary: "Epitome of art de vivre: world-renowned gastronomy, storybook châteaux, romantic coastlines, and alpine splendor.",
    coverImage: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=1200&q=80",
    attribution: "Photo by Chris Karidis on Unsplash",
    regions: [
      {
        id: "ile-de-france",
        name: "Île-de-France",
        adminName: "Region",
        center: [2.3522, 48.8566],
        zoom: 9.8,
        pitch: 62,
        bearing: -10,
        summary: "The vibrant heart of France encompassing historical royal forests, the Palace of Versailles, and the illustrious city of Paris.",
        coverImage: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=1000&q=80",
        attribution: "Photo by Chris Karidis on Unsplash",
        cities: [
          {
            id: "paris",
            name: "Paris",
            typeName: "Department / Capital City",
            center: [2.3522, 48.8566],
            zoom: 12.0,
            pitch: 64,
            bearing: -15,
            summary: "The City of Light along the river Seine, celebrated for haute cuisine, high fashion, masterwork architecture, and bohemian cafes.",
            coverImage: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=1000&q=80",
            attribution: "Photo by Chris Karidis on Unsplash",
            bestSeason: "April to October",
            duration: "4-6 days",
            attractions: [
              {
                id: "eiffel-tower",
                name: "Eiffel Tower",
                category: "Architectural Icon",
                center: [2.2945, 48.8584],
                zoom: 15.2,
                pitch: 65,
                bearing: -25,
                summary: "Gustave Eiffel's 330m wrought-iron marvel on the Champ de Mars, glittering with thousands of golden lights every evening on the hour.",
                coverImage: "https://images.unsplash.com/photo-1511739001486-6bfe10ce785f?auto=format&fit=crop&w=1000&q=80",
                attribution: "Photo by Soroush Karimi on Unsplash",
                bestTime: "Sunset to night sparkle",
                activities: ["Summit glass floor viewing", "Champagne bar toast", "Champ de Mars picnic"],
                budget: "Tickets €18 - €29 (advance booking essential)",
                howToReach: "Bir-Hakeim (Line 6) or Champ de Mars Eiffel Tower (RER C)."
              },
              {
                id: "louvre-museum",
                name: "The Louvre",
                category: "Art Museum",
                center: [2.3364, 48.8606],
                zoom: 15.0,
                pitch: 60,
                bearing: 0,
                summary: "The world's largest art museum housed in a former royal fortress, crowned by I.M. Pei's glass pyramid and home to the Mona Lisa.",
                coverImage: "https://images.unsplash.com/photo-1499856871958-5b9627545d1a?auto=format&fit=crop&w=1000&q=80",
                attribution: "Photo by Pedro Lastra on Unsplash",
                bestTime: "Wednesday & Friday evening openings",
                activities: ["Masterpiece walking tour", "Pyramid night photography", "Tuileries garden stroll"],
                budget: "Tickets €22",
                howToReach: "Palais-Royal Musée du Louvre station."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    id: "japan",
    name: "Japan",
    iso: "JPN",
    continent: "Asia",
    flag: "🇯🇵",
    center: [138.2529, 36.2048],
    zoom: 5.0,
    pitch: 58,
    bearing: 0,
    adminType: "Prefectures",
    summary: "An archipelago blending ancient Shinto zen shrines with cutting-edge bullet trains, neon nightlife, and exquisite gastronomic precision.",
    coverImage: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=1200&q=80",
    attribution: "Photo by Su San Lee on Unsplash",
    regions: [
      {
        id: "tokyo-prefecture",
        name: "Tokyo Prefecture",
        adminName: "Metropolitan Prefecture",
        center: [139.6917, 35.6895],
        zoom: 10.5,
        pitch: 62,
        bearing: -10,
        summary: "The bustling core of Japan, spanning the glittering Tokyo Bay, ancient Asakusa quarters, and futuristic fashion wards.",
        coverImage: "https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=1000&q=80",
        attribution: "Photo by Pawel Nolbert on Unsplash",
        cities: [
          {
            id: "tokyo",
            name: "Tokyo",
            typeName: "Special Wards",
            center: [139.6917, 35.6895],
            zoom: 12.0,
            pitch: 65,
            bearing: -20,
            summary: "Hyper-modern metropolis famed for Michelin-starred ramen, serene imperial gardens, anime centers, and lightning-fast transit.",
            coverImage: "https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=1000&q=80",
            attribution: "Photo by Pawel Nolbert on Unsplash",
            bestSeason: "March-May & October-November",
            duration: "5-7 days",
            attractions: [
              {
                id: "shibuya-crossing",
                name: "Shibuya Crossing",
                category: "Urban Landmark",
                center: [139.7006, 35.6595],
                zoom: 15.5,
                pitch: 65,
                bearing: -30,
                summary: "The world's busiest pedestrian scramble crossing where up to 3,000 people surge across neon-lit asphalt with every green light.",
                coverImage: "https://images.unsplash.com/photo-1542051841857-5f90071e7989?auto=format&fit=crop&w=1000&q=80",
                attribution: "Photo by Jezael Melgoza on Unsplash",
                bestTime: "Dusk to late evening",
                activities: ["Scramble crossing experience", "Shibuya Sky 360 rooftop observation", "Hachiko statue visit"],
                budget: "Free crossing; Shibuya Sky ~¥2,200",
                howToReach: "Directly outside Shibuya Station Hachiko Exit."
              },
              {
                id: "senso-ji",
                name: "Sensō-ji Temple",
                category: "Ancient Temple",
                center: [139.7967, 35.7148],
                zoom: 15.2,
                pitch: 60,
                bearing: 0,
                summary: "Tokyo's oldest Buddhist temple founded in 645 AD, entered through the giant red lantern of the Thunder Gate (Kaminarimon).",
                coverImage: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=1000&q=80",
                attribution: "Photo by Su San Lee on Unsplash",
                bestTime: "Early morning before crowds",
                activities: ["Nakamise shopping street treats", "Incense burner blessing", "Omikuji fortune drawing"],
                budget: "Free temple grounds",
                howToReach: "5 min walk from Asakusa Station (Ginza / Asakusa Subway Lines)."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    id: "switzerland",
    name: "Switzerland",
    iso: "CHE",
    continent: "Europe",
    flag: "🇨🇭",
    center: [8.2275, 46.8182],
    zoom: 7.2,
    pitch: 60,
    bearing: 5,
    adminType: "Cantons",
    summary: "The heart of the Alps featuring pristine mountain air, turquoise glacial lakes, scenic cogwheel trains, and cozy chalets.",
    coverImage: "https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?auto=format&fit=crop&w=1200&q=80",
    attribution: "Photo by Ricardo Gomez Angel on Unsplash",
    regions: [
      {
        id: "valais",
        name: "Valais",
        adminName: "Canton",
        center: [7.5000, 46.2000],
        zoom: 9.5,
        pitch: 62,
        bearing: 10,
        summary: "Home to 45 mountain peaks surpassing 4,000m, including the world-famous silhouette of the Matterhorn.",
        coverImage: "https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?auto=format&fit=crop&w=1000&q=80",
        attribution: "Photo by Ricardo Gomez Angel on Unsplash",
        cities: [
          {
            id: "zermatt",
            name: "Zermatt",
            typeName: "Alpine Resort Town",
            center: [7.7491, 45.9763],
            zoom: 13.0,
            pitch: 65,
            bearing: 15,
            summary: "Car-free alpine jewel sitting at the foot of the iconic pyramid-shaped Matterhorn peak.",
            coverImage: "https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?auto=format&fit=crop&w=1000&q=80",
            attribution: "Photo by Ricardo Gomez Angel on Unsplash",
            bestSeason: "June to September & December to April",
            duration: "3-4 days",
            attractions: [
              {
                id: "matterhorn",
                name: "The Matterhorn",
                category: "Natural Wonder",
                center: [7.6586, 45.9765],
                zoom: 14.5,
                pitch: 65,
                bearing: 20,
                summary: "4,478m geological marvel and one of the world's most photographed alpine peaks.",
                coverImage: "https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?auto=format&fit=crop&w=1000&q=80",
                attribution: "Photo by Ricardo Gomez Angel on Unsplash",
                bestTime: "Early sunrise for golden alpine glow",
                activities: ["Gornergrat cogwheel train", "Matterhorn Glacier Paradise", "Five Lakes hike"],
                budget: "Premium",
                howToReach: "Accessible via Glacier Express or regional train to Zermatt."
              }
            ]
          }
        ]
      }
    ]
  }
];

// Detailed countries (India, USA, France, Japan, Switzerland) use the same country template as the
// other countries: a "Major Cities & Tourist Hubs" list built from their cities. Each entry keeps a
// reference to its city so clicking it opens the city panel.
// Extra major cities / tourist hubs (no detail panel yet) so the list matches the other countries
const hub = (name, lng, lat, type) => ({ id: name.toLowerCase().replace(/[^a-z0-9]+/g, "-"), name, center: [lng, lat], zoom: 9.5, type });
const EXTRA_HUBS = {
  USA: [
    hub("New York", -74.006, 40.7128, "Skyline & Broadway"),
    hub("San Francisco", -122.4194, 37.7749, "Golden Gate & hills"),
    hub("Las Vegas", -115.1398, 36.1699, "Casinos & shows"),
    hub("Chicago", -87.6298, 41.8781, "Architecture & museums"),
    hub("Miami", -80.1918, 25.7617, "Beaches & nightlife"),
    hub("Orlando", -81.3792, 28.5383, "Theme parks"),
  ],
  IND: [
    hub("New Delhi", 77.209, 28.6139, "Capital & monuments"),
    hub("Mumbai", 72.8777, 19.076, "Bollywood & coast"),
    hub("Jaipur", 75.7873, 26.9124, "Pink City & forts"),
    hub("Agra", 78.0081, 27.1767, "Taj Mahal"),
    hub("Goa", 73.8278, 15.2993, "Beaches & churches"),
    hub("Varanasi", 82.9739, 25.3176, "Ghats & spirituality"),
  ],
  JPN: [
    hub("Kyoto", 135.7681, 35.0116, "Temples & geisha districts"),
    hub("Osaka", 135.5023, 34.6937, "Street food & nightlife"),
    hub("Hiroshima", 132.4553, 34.3853, "Peace memorial"),
    hub("Nara", 135.8048, 34.6851, "Deer park & temples"),
    hub("Hakone", 139.0231, 35.2324, "Hot springs & Mt. Fuji views"),
    hub("Sapporo", 141.3545, 43.0618, "Snow festival & ramen"),
  ],
  FRA: [
    hub("Nice", 7.262, 43.7102, "French Riviera"),
    hub("Lyon", 4.8357, 45.764, "Food capital"),
    hub("Marseille", 5.3698, 43.2965, "Old port & coast"),
    hub("Bordeaux", -0.5792, 44.8378, "Wine region"),
    hub("Mont Saint-Michel", -1.5115, 48.6361, "Island abbey"),
    hub("Avignon", 4.8055, 43.9493, "Papal palace"),
  ],
  CHE: [
    hub("Zurich", 8.5417, 47.3769, "Largest city & lakeside"),
    hub("Lucerne", 8.3093, 47.0502, "Chapel bridge & lake"),
    hub("Interlaken", 7.8632, 46.6863, "Adventure gateway"),
    hub("Geneva", 6.1432, 46.2044, "Lake & UN city"),
    hub("Jungfraujoch", 7.985, 46.5475, "Top of Europe"),
    hub("Lausanne", 6.6323, 46.5197, "Olympic capital"),
  ],
};

// Each detailed country gets a list of cities and tourist hubs in the same template as the other countries
const withCityPlaces = (c) => ({
  ...c,
  places: [
    ...(c.regions || []).flatMap((reg) =>
      (reg.cities || []).map((ct) => ({
        id: `${c.id}-${ct.id}`,
        name: ct.name,
        center: ct.center,
        zoom: ct.zoom || 9.5,
        type: reg.name,
        city: ct,
      }))
    ),
    ...(EXTRA_HUBS[c.iso] || []),
  ],
});

// All countries: detailed ones (regions/cities/attractions) plus popular countries with place lists
export const COUNTRIES = [...DETAILED_COUNTRIES.map(withCityPlaces), ...POPULAR_PLACE_COUNTRIES];

// Helper to flatten all searchable nodes
export function getSearchableItems() {
  const items = [];
  COUNTRIES.forEach((c) => {
    items.push({
      type: "Country",
      name: c.name,
      id: c.id,
      flag: c.flag,
      subtitle: `${c.continent} · ${c.adminType}`,
      center: c.center,
      zoom: c.zoom,
      pitch: c.pitch,
      bearing: c.bearing,
      countryId: c.id
    });
    c.regions?.forEach((r) => {
      items.push({
        type: "Region",
        name: r.name,
        id: r.id,
        flag: c.flag,
        subtitle: `${c.name} (${r.adminName})`,
        center: r.center,
        zoom: r.zoom,
        pitch: r.pitch,
        bearing: r.bearing,
        countryId: c.id,
        regionId: r.id
      });
      r.cities?.forEach((city) => {
        items.push({
          type: "City",
          name: city.name,
          id: city.id,
          flag: c.flag,
          subtitle: `${r.name}, ${c.name} · ${city.typeName}`,
          center: city.center,
          zoom: city.zoom,
          pitch: city.pitch,
          bearing: city.bearing,
          countryId: c.id,
          regionId: r.id,
          cityId: city.id
        });
        city.attractions?.forEach((a) => {
          items.push({
            type: "Attraction",
            name: a.name,
            id: a.id,
            flag: c.flag,
            subtitle: `${city.name}, ${c.name} · ${a.category}`,
            center: a.center,
            zoom: a.zoom,
            pitch: a.pitch,
            bearing: a.bearing,
            countryId: c.id,
            regionId: r.id,
            cityId: city.id,
            attractionId: a.id
          });
        });
      });
    });
  });
  return items;
}
