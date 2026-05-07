const cityList=[
  {
    city: "Delhi",
    state: "Delhi",
    category: "History",
    description: "Capital city of India known for history, street food, markets, and hidden heritage spots.",
    budget: {
      min: 8000,
      max: 20000,
      trasnport: 3000,
      accomodation: 8000,
      foodAndActivities: 4000
    },
    placesToVisit: {
      places: [
        {
          placeName: "Mehrauli Archaeological Park",
          type: "Offbeat Heritage",
          description: "Ruins, tombs, and hidden monuments spread across a vast green area.",
          bestTime: "October to March",
          requiredTime: "2-3 hours"
        },
        {
          placeName: "Hauz Khas Village",
          type: "Local Culture",
          description: "Old fort ruins combined with cafes and art spaces.",
          bestTime: "Evening",
          requiredTime: "2 hours"
        },
        {
          placeName: "Chandni Chowk",
          type: "Local Market",
          description: "Historic market famous for street food and narrow lanes.",
          bestTime: "Morning to Evening",
          requiredTime: "3 hours"
        },
        {
          placeName: "Agrasen Ki Baoli",
          type: "Offbeat Monument",
          description: "Ancient stepwell hidden between modern buildings.",
          bestTime: "Morning",
          requiredTime: "1 hour"
        },
        {
          placeName: "Majnu Ka Tila",
          type: "Local Experience",
          description: "Tibetan colony known for monasteries and food.",
          bestTime: "Evening",
          requiredTime: "2 hours"
        }
      ]
    }
  },

  {
    city: "Puri",
    state: "Odisha",
    category: "Spiritual",
    description: "Sacred coastal town famous for temples, beaches, and local culture.",
    budget: {
      min: 7000,
      max: 18000,
      trasnport: 3000,
      accomodation: 7000,
      foodAndActivities: 3000
    },
    placesToVisit: {
      places: [
        {
          placeName: "Jagannath Temple",
          type: "Spiritual",
          description: "One of the four Char Dham pilgrimage sites.",
          bestTime: "Early Morning",
          requiredTime: "2 hours"
        },
        {
          placeName: "Golden Beach",
          type: "Beach",
          description: "Clean and less crowded beach for peaceful walks.",
          bestTime: "Morning or Evening",
          requiredTime: "2 hours"
        },
        {
          placeName: "Chilika Lake (Satapada)",
          type: "Offbeat Nature",
          description: "Brackish water lagoon famous for dolphins.",
          bestTime: "November to February",
          requiredTime: "Half day"
        },
        {
          placeName: "Loknath Temple Area",
          type: "Local Spiritual",
          description: "Less crowded spiritual area with local vibe.",
          bestTime: "Morning",
          requiredTime: "1 hour"
        },
        {
          placeName: "Pipili Village",
          type: "Local Art",
          description: "Famous for applique handicrafts.",
          bestTime: "Daytime",
          requiredTime: "1-2 hours"
        }
      ]
    }
  },

  {
    city: "Goa",
    state: "Goa",
    category: "Beach | Party | Offbeat",
    description: "Beach destination offering nightlife, heritage villages, and hidden beaches.",
    budget: {
      min: 12000,
      max: 30000,
      trasnport: 5000,
      accomodation: 12000,
      foodAndActivities: 7000
    },
    placesToVisit: {
      places: [
        {
          placeName: "Butterfly Beach",
          type: "Offbeat Beach",
          description: "Hidden beach accessible by trek or boat.",
          bestTime: "Morning",
          requiredTime: "3 hours"
        },
        {
          placeName: "Fontainhas",
          type: "Local Heritage",
          description: "Portuguese-style old Latin quarter.",
          bestTime: "Evening",
          requiredTime: "2 hours"
        },
        {
          placeName: "Chapora Fort",
          type: "Viewpoint",
          description: "Hilltop fort offering sunset views.",
          bestTime: "Sunset",
          requiredTime: "1-2 hours"
        },
        {
          placeName: "Arambol Beach",
          type: "Local Beach",
          description: "Less commercial beach with a hippie vibe.",
          bestTime: "Morning or Evening",
          requiredTime: "3 hours"
        },
        {
          placeName: "Spice Plantation",
          type: "Local Experience",
          description: "Guided tour of traditional spice farms.",
          bestTime: "Daytime",
          requiredTime: "2 hours"
        }
      ]
    }
  },

  {
    city: "Rishikesh",
    state: "Uttarakhand",
    category: "Adventure | Spiritual | Nature",
    description: "Yoga capital of the world located on the banks of River Ganga.",
    budget: {
      min: 6000,
      max: 15000,
      trasnport: 3000,
      accomodation: 6000,
      foodAndActivities: 3000
    },
    placesToVisit: {
      places: [
        {
          placeName: "Neer Garh Waterfall",
          type: "Offbeat Nature",
          description: "Natural waterfall reached by a short trek.",
          bestTime: "Morning",
          requiredTime: "2 hours"
        },
        {
          placeName: "Laxman Jhula Area",
          type: "Local Exploration",
          description: "Cafes, temples, and river views.",
          bestTime: "Evening",
          requiredTime: "2 hours"
        },
        {
          placeName: "Parmarth Niketan Ghat",
          type: "Spiritual",
          description: "Famous for evening Ganga Aarti.",
          bestTime: "Evening",
          requiredTime: "1 hour"
        },
        {
          placeName: "Shivpuri",
          type: "Adventure",
          description: "Rafting and camping zone.",
          bestTime: "March to June",
          requiredTime: "Half day"
        },
        {
          placeName: "Beatles Ashram",
          type: "Offbeat Heritage",
          description: "Abandoned ashram with murals and history.",
          bestTime: "Morning",
          requiredTime: "2 hours"
        }
      ]
    }
  },

  {
    city: "Haridwar",
    state: "Uttarakhand",
    category: "Spiritual | Culture",
    description: "Holy city on the banks of the Ganga known for rituals and temples.",
    budget: {
      min: 5000,
      max: 12000,
      trasnport: 2500,
      accomodation: 5000,
      foodAndActivities: 2000
    },
    placesToVisit: {
      places: [
        {
          placeName: "Har Ki Pauri",
          type: "Spiritual",
          description: "Main ghat famous for evening Ganga Aarti.",
          bestTime: "Evening",
          requiredTime: "1-2 hours"
        },
        {
          placeName: "Chandi Devi Temple",
          type: "Temple",
          description: "Hilltop temple reached by ropeway.",
          bestTime: "Morning",
          requiredTime: "2 hours"
        },
        {
          placeName: "Mansa Devi Temple",
          type: "Temple",
          description: "Popular temple offering city views.",
          bestTime: "Morning",
          requiredTime: "2 hours"
        },
        {
          placeName: "Sapt Rishi Ashram",
          type: "Offbeat Spiritual",
          description: "Peaceful ashram away from crowds.",
          bestTime: "Daytime",
          requiredTime: "1 hour"
        },
        {
          placeName: "Bharat Mata Mandir",
          type: "Cultural",
          description: "Multi-storey temple dedicated to India.",
          bestTime: "Daytime",
          requiredTime: "1 hour"
        }
      ]
    }
  },

  {
    city: "Nainital",
    state: "Uttarakhand",
    category: "Hill Station | Nature",
    description: "Popular hill town centered around a scenic lake.",
    budget: {
      min: 8000,
      max: 18000,
      trasnport: 3500,
      accomodation: 8000,
      foodAndActivities: 3000
    },
    placesToVisit: {
      places: [
        {
          placeName: "Naini Lake",
          type: "Nature",
          description: "Central lake ideal for boating.",
          bestTime: "Morning or Evening",
          requiredTime: "2 hours"
        },
        {
          placeName: "Tiffin Top",
          type: "Offbeat Viewpoint",
          description: "Hilltop spot offering panoramic views.",
          bestTime: "Morning",
          requiredTime: "2 hours"
        },
        {
          placeName: "Snow View Point",
          type: "Viewpoint",
          description: "Cable car ride to snow peaks view.",
          bestTime: "Daytime",
          requiredTime: "1-2 hours"
        },
        {
          placeName: "Kilbury Bird Sanctuary",
          type: "Offbeat Nature",
          description: "Quiet forest area ideal for bird watching.",
          bestTime: "Morning",
          requiredTime: "2 hours"
        },
        {
          placeName: "Mall Road",
          type: "Local Market",
          description: "Shopping and food street.",
          bestTime: "Evening",
          requiredTime: "2 hours"
        }
      ]
    }
  },

  {
    city: "Darjeeling",
    state: "West Bengal",
    category: "Hill Station | Culture | Nature",
    description: "Famous for tea gardens, mountain views, and colonial charm.",
    budget: {
      min: 9000,
      max: 22000,
      trasnport: 4000,
      accomodation: 9000,
      foodAndActivities: 4000
    },
    placesToVisit: {
      places: [
        {
          placeName: "Tiger Hill",
          type: "Viewpoint",
          description: "Sunrise point with Himalayan views.",
          bestTime: "Early Morning",
          requiredTime: "1 hour"
        },
        {
          placeName: "Happy Valley Tea Estate",
          type: "Local Experience",
          description: "Tea garden visit and factory tour.",
          bestTime: "Daytime",
          requiredTime: "2 hours"
        },
        {
          placeName: "Batasia Loop",
          type: "Offbeat Scenic",
          description: "Railway loop with garden and views.",
          bestTime: "Morning",
          requiredTime: "1 hour"
        },
        {
          placeName: "Rock Garden",
          type: "Nature",
          description: "Waterfalls and terraced gardens.",
          bestTime: "Daytime",
          requiredTime: "2 hours"
        },
        {
          placeName: "Chowrasta Mall",
          type: "Local Market",
          description: "Town center with shops and cafes.",
          bestTime: "Evening",
          requiredTime: "2 hours"
        }
      ]
    }
  },

  {
    city: "Udaipur",
    state: "Rajasthan",
    category: "Heritage | Romantic | Culture",
    description: "City of lakes known for royal palaces and old streets.",
    budget: {
      min: 9000,
      max: 25000,
      trasnport: 4000,
      accomodation: 10000,
      foodAndActivities: 5000
    },
    placesToVisit: {
      places: [
        {
          placeName: "City Palace",
          type: "Heritage",
          description: "Royal palace complex overlooking Lake Pichola.",
          bestTime: "Morning",
          requiredTime: "3 hours"
        },
        {
          placeName: "Gangaur Ghat",
          type: "Offbeat Local",
          description: "Quiet ghat with cultural atmosphere.",
          bestTime: "Evening",
          requiredTime: "1 hour"
        },
        {
          placeName: "Bagore Ki Haveli",
          type: "Cultural",
          description: "Historic haveli with folk performances.",
          bestTime: "Evening",
          requiredTime: "2 hours"
        },
        {
          placeName: "Sajjangarh Fort",
          type: "Viewpoint",
          description: "Hilltop palace offering sunset views.",
          bestTime: "Sunset",
          requiredTime: "2 hours"
        },
        {
          placeName: "Shilpgram",
          type: "Local Art",
          description: "Rural arts and crafts village.",
          bestTime: "Daytime",
          requiredTime: "2 hours"
        }
      ]
    }
  },

  {
    city: "Varanasi",
    state: "Uttar Pradesh",
    category: "Spiritual | Culture | Heritage",
    description: "One of the oldest living cities with deep spiritual significance.",
    budget: {
      min: 6000,
      max: 16000,
      trasnport: 3000,
      accomodation: 6000,
      foodAndActivities: 3000
    },
    placesToVisit: {
      places: [
        {
          placeName: "Dashashwamedh Ghat",
          type: "Spiritual",
          description: "Main ghat known for evening Aarti.",
          bestTime: "Evening",
          requiredTime: "1-2 hours"
        },
        {
          placeName: "Assi Ghat",
          type: "Local Experience",
          description: "Calmer ghat popular with locals and students.",
          bestTime: "Morning",
          requiredTime: "2 hours"
        },
        {
          placeName: "Ramnagar Fort",
          type: "Offbeat Heritage",
          description: "Historic fort across the Ganga.",
          bestTime: "Daytime",
          requiredTime: "2 hours"
        },
        {
          placeName: "Kashi Vishwanath Corridor",
          type: "Spiritual",
          description: "Temple complex with improved access.",
          bestTime: "Morning",
          requiredTime: "2 hours"
        },
        {
          placeName: "Old City Lanes",
          type: "Local Culture",
          description: "Narrow lanes showcasing daily life.",
          bestTime: "Morning",
          requiredTime: "2-3 hours"
        }
      ]
    }
  }
]

module.exports = { cityData: cityList };