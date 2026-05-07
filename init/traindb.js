const trainList=[
  {
    trainNumber: "15708",
    trainName: "Amrapali Express",
    fromCity: "Patna",
    toCity: "Darjeeling",
    departureTime: "21:30",
    arrivalTime: "07:45",
    duration: "10h 15m",
    distanceKm: 475,
    classesAvailable: ["SL", "3A", "2A"],
    daysRunning: ["Tue", "Fri"],
    fare: {
      sleeper: 430,
      ac3: 960,
      ac2: 1380,
      ac1: 0
    }
  },

  {
    trainNumber: "12488",
    trainName: "Seemanchal Express",
    fromCity: "Patna",
    toCity: "Darjeeling",
    departureTime: "08:10",
    arrivalTime: "18:30",
    duration: "10h 20m",
    distanceKm: 475,
    classesAvailable: ["SL", "3A"],
    daysRunning: ["Mon", "Wed", "Sat"],
    fare: {
      sleeper: 410,
      ac3: 930,
      ac2: 0,
      ac1: 0
    }
  },

  {
    trainNumber: "07544",
    trainName: "Patna NJP Special",
    fromCity: "Patna",
    toCity: "Darjeeling",
    departureTime: "15:00",
    arrivalTime: "01:20",
    duration: "10h 20m",
    distanceKm: 475,
    classesAvailable: ["SL"],
    daysRunning: ["Thu"],
    fare: {
      sleeper: 390,
      ac3: 0,
      ac2: 0,
      ac1: 0
    }
  },

  {
    trainNumber: "15483",
    trainName: "Sikkim Mahananda Express",
    fromCity: "Patna",
    toCity: "Darjeeling",
    departureTime: "19:40",
    arrivalTime: "06:00",
    duration: "10h 20m",
    distanceKm: 475,
    classesAvailable: ["SL", "3A"],
    daysRunning: ["Daily"],
    fare: {
      sleeper: 440,
      ac3: 970,
      ac2: 0,
      ac1: 0
    }
  },

  {
    trainNumber: "22388",
    trainName: "Patna Darjeeling Humsafar",
    fromCity: "Patna",
    toCity: "Darjeeling",
    departureTime: "22:15",
    arrivalTime: "08:25",
    duration: "10h 10m",
    distanceKm: 475,
    classesAvailable: ["3A"],
    daysRunning: ["Sun"],
    fare: {
      sleeper: 0,
      ac3: 1120,
      ac2: 0,
      ac1: 0
    }
  },

  {
    trainNumber: "18450",
    trainName: "B Nath Dham Express",
    fromCity: "Patna",
    toCity: "Puri",
    departureTime: "05:20",
    arrivalTime: "16:00",
    duration: "10h 40m",
    distanceKm: 615,
    classesAvailable: ["SL", "3A", "2A"],
    daysRunning: ["Daily"],
    fare: {
      sleeper: 480,
      ac3: 980,
      ac2: 1420,
      ac1: 0
    }
  },

  {
    trainNumber: "22824",
    trainName: "Puri Rajdhani Link",
    fromCity: "Patna",
    toCity: "Puri",
    departureTime: "19:00",
    arrivalTime: "05:30",
    duration: "10h 30m",
    distanceKm: 615,
    classesAvailable: ["3A", "2A", "1A"],
    daysRunning: ["Mon", "Thu"],
    fare: {
      sleeper: 0,
      ac3: 1350,
      ac2: 1850,
      ac1: 2900
    }
  },

  {
    trainNumber: "03288",
    trainName: "Patna Puri Special",
    fromCity: "Patna",
    toCity: "Puri",
    departureTime: "23:40",
    arrivalTime: "10:30",
    duration: "10h 50m",
    distanceKm: 615,
    classesAvailable: ["SL"],
    daysRunning: ["Fri"],
    fare: {
      sleeper: 460,
      ac3: 0,
      ac2: 0,
      ac1: 0
    }
  },

  {
    trainNumber: "12582",
    trainName: "PNBE Puri SF Express",
    fromCity: "Patna",
    toCity: "Puri",
    departureTime: "14:10",
    arrivalTime: "01:00",
    duration: "10h 50m",
    distanceKm: 615,
    classesAvailable: ["SL", "3A"],
    daysRunning: ["Tue", "Sat"],
    fare: {
      sleeper: 490,
      ac3: 1020,
      ac2: 0,
      ac1: 0
    }
  },

  {
    trainNumber: "22838",
    trainName: "PNBE Puri Weekly",
    fromCity: "Patna",
    toCity: "Puri",
    departureTime: "07:45",
    arrivalTime: "18:30",
    duration: "10h 45m",
    distanceKm: 615,
    classesAvailable: ["SL", "3A", "2A"],
    daysRunning: ["Sun"],
    fare: {
      sleeper: 500,
      ac3: 1040,
      ac2: 1480,
      ac1: 0
    }
  },

  /* ===================== PATNA → VARANASI ===================== */

  {
    trainNumber: "13257",
    trainName: "Jan Sadharan Express",
    fromCity: "Patna",
    toCity: "Varanasi",
    departureTime: "06:40",
    arrivalTime: "11:30",
    duration: "4h 50m",
    distanceKm: 255,
    classesAvailable: ["SL", "3A"],
    daysRunning: ["Daily"],
    fare: {
      sleeper: 270,
      ac3: 610,
      ac2: 0,
      ac1: 0
    }
  },

  {
    trainNumber: "12392",
    trainName: "Shramjeevi Express",
    fromCity: "Patna",
    toCity: "Varanasi",
    departureTime: "15:10",
    arrivalTime: "20:05",
    duration: "4h 55m",
    distanceKm: 255,
    classesAvailable: ["SL", "3A", "2A"],
    daysRunning: ["Daily"],
    fare: {
      sleeper: 290,
      ac3: 650,
      ac2: 920,
      ac1: 0
    }
  },

  {
    trainNumber: "03262",
    trainName: "Patna Varanasi Special",
    fromCity: "Patna",
    toCity: "Varanasi",
    departureTime: "22:20",
    arrivalTime: "03:10",
    duration: "4h 50m",
    distanceKm: 255,
    classesAvailable: ["SL"],
    daysRunning: ["Mon", "Thu"],
    fare: {
      sleeper: 250,
      ac3: 0,
      ac2: 0,
      ac1: 0
    }
  },

  {
    trainNumber: "22420",
    trainName: "Danapur Garib Rath",
    fromCity: "Patna",
    toCity: "Varanasi",
    departureTime: "18:00",
    arrivalTime: "22:35",
    duration: "4h 35m",
    distanceKm: 255,
    classesAvailable: ["3A"],
    daysRunning: ["Wed", "Sun"],
    fare: {
      sleeper: 0,
      ac3: 520,
      ac2: 0,
      ac1: 0
    }
  },

  {
    trainNumber: "15647",
    trainName: "Lohit Express",
    fromCity: "Patna",
    toCity: "Varanasi",
    departureTime: "09:30",
    arrivalTime: "14:25",
    duration: "4h 55m",
    distanceKm: 255,
    classesAvailable: ["SL", "3A"],
    daysRunning: ["Tue", "Sat"],
    fare: {
      sleeper: 300,
      ac3: 670,
      ac2: 0,
      ac1: 0
    }
  },

  /* ===================== PATNA → RISHIKESH ===================== */

  {
    trainNumber: "14674",
    trainName: "Shaheed Express",
    fromCity: "Patna",
    toCity: "Rishikesh",
    departureTime: "05:50",
    arrivalTime: "19:20",
    duration: "13h 30m",
    distanceKm: 860,
    classesAvailable: ["SL", "3A", "2A"],
    daysRunning: ["Daily"],
    fare: {
      sleeper: 520,
      ac3: 1080,
      ac2: 1580,
      ac1: 0
    }
  },

  {
    trainNumber: "03218",
    trainName: "Danapur Rishikesh Special",
    fromCity: "Patna",
    toCity: "Rishikesh",
    departureTime: "21:00",
    arrivalTime: "10:30",
    duration: "13h 30m",
    distanceKm: 860,
    classesAvailable: ["SL"],
    daysRunning: ["Fri"],
    fare: {
      sleeper: 480,
      ac3: 0,
      ac2: 0,
      ac1: 0
    }
  },


  {
    trainNumber: "03248",
    trainName: "Patliputra Varanasi Special",
    fromCity: "Patliputra",
    toCity: "Varanasi",
    departureTime: "21:40",
    arrivalTime: "02:35",
    duration: "4h 55m",
    distanceKm: 248,
    classesAvailable: ["SL"],
    daysRunning: ["Mon", "Thu"],
    fare: {
      sleeper: 250,
      ac3: 0,
      ac2: 0,
      ac1: 0
    }
  },

  {
    trainNumber: "22422",
    trainName: "Patliputra Sampark Kranti",
    fromCity: "Patliputra",
    toCity: "Varanasi",
    departureTime: "18:15",
    arrivalTime: "22:55",
    duration: "4h 40m",
    distanceKm: 248,
    classesAvailable: ["SL", "3A", "2A"],
    daysRunning: ["Wed", "Sun"],
    fare: {
      sleeper: 300,
      ac3: 670,
      ac2: 950,
      ac1: 0
    }
  },

  {
    trainNumber: "15621",
    trainName: "Patliputra Express",
    fromCity: "Patliputra",
    toCity: "Varanasi",
    departureTime: "09:20",
    arrivalTime: "14:15",
    duration: "4h 55m",
    distanceKm: 248,
    classesAvailable: ["SL", "3A"],
    daysRunning: ["Tue", "Sat"],
    fare: {
      sleeper: 290,
      ac3: 650,
      ac2: 0,
      ac1: 0
    }
  },

  {
    trainNumber: "22456",
    trainName: "Patliputra Varanasi Humsafar",
    fromCity: "Patliputra",
    toCity: "Varanasi",
    departureTime: "20:30",
    arrivalTime: "01:00",
    duration: "4h 30m",
    distanceKm: 248,
    classesAvailable: ["3A"],
    daysRunning: ["Fri"],
    fare: {
      sleeper: 0,
      ac3: 720,
      ac2: 0,
      ac1: 0
    }
  },

  /* ===================== PATLIPUTRA → GANGTOK ===================== */

  {
    trainNumber: "15712",
    trainName: "Patliputra Sikkim Express",
    fromCity: "Patliputra",
    toCity: "Gangtok",
    departureTime: "05:10",
    arrivalTime: "16:00",
    duration: "10h 50m",
    distanceKm: 510,
    classesAvailable: ["SL", "3A"],
    daysRunning: ["Daily"],
    fare: {
      sleeper: 420,
      ac3: 940,
      ac2: 0,
      ac1: 0
    }
  },

  {
    trainNumber: "12492",
    trainName: "Patliputra Seemanchal SF",
    fromCity: "Patliputra",
    toCity: "Gangtok",
    departureTime: "23:00",
    arrivalTime: "09:30",
    duration: "10h 30m",
    distanceKm: 510,
    classesAvailable: ["SL", "3A", "2A"],
    daysRunning: ["Daily"],
    fare: {
      sleeper: 450,
      ac3: 980,
      ac2: 1450,
      ac1: 0
    }
  },

  {
    trainNumber: "07546",
    trainName: "Patliputra NJP Special",
    fromCity: "Patliputra",
    toCity: "Gangtok",
    departureTime: "12:40",
    arrivalTime: "23:30",
    duration: "10h 50m",
    distanceKm: 510,
    classesAvailable: ["SL"],
    daysRunning: ["Thu"],
    fare: {
      sleeper: 400,
      ac3: 0,
      ac2: 0,
      ac1: 0
    }
  },

  {
    trainNumber: "15486",
    trainName: "Mahananda Hills Express",
    fromCity: "Patliputra",
    toCity: "Gangtok",
    departureTime: "18:10",
    arrivalTime: "04:45",
    duration: "10h 35m",
    distanceKm: 510,
    classesAvailable: ["SL", "3A"],
    daysRunning: ["Mon", "Thu"],
    fare: {
      sleeper: 430,
      ac3: 960,
      ac2: 0,
      ac1: 0
    }
  },

  {
    trainNumber: "22392",
    trainName: "Patliputra Gangtok Humsafar",
    fromCity: "Patliputra",
    toCity: "Gangtok",
    departureTime: "21:45",
    arrivalTime: "08:10",
    duration: "10h 25m",
    distanceKm: 510,
    classesAvailable: ["3A"],
    daysRunning: ["Sun"],
    fare: {
      sleeper: 0,
      ac3: 1120,
      ac2: 0,
      ac1: 0
    }
  },
  /* ===================== DELHI → JAIPUR ===================== */

  {
    trainNumber: "12915",
    trainName: "Ashram Express",
    fromCity: "Delhi",
    toCity: "Jaipur",
    departureTime: "06:20",
    arrivalTime: "11:00",
    duration: "4h 40m",
    distanceKm: 308,
    classesAvailable: ["SL", "3A", "2A"],
    daysRunning: ["Daily"],
    fare: {
      sleeper: 320,
      ac3: 620,
      ac2: 920,
      ac1: 1450
    }
  },

  {
    trainNumber: "12016",
    trainName: "Ajmer Shatabdi",
    fromCity: "Delhi",
    toCity: "Jaipur",
    departureTime: "06:05",
    arrivalTime: "10:40",
    duration: "4h 35m",
    distanceKm: 308,
    classesAvailable: ["CC", "EC"],
    daysRunning: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
    fare: {
      sleeper: 0,
      ac3: 0,
      ac2: 760,
      ac1: 1150
    }
  },

  {
    trainNumber: "12414",
    trainName: "Pooja SF Express",
    fromCity: "Delhi",
    toCity: "Jaipur",
    departureTime: "22:00",
    arrivalTime: "02:45",
    duration: "4h 45m",
    distanceKm: 308,
    classesAvailable: ["SL", "3A", "2A"],
    daysRunning: ["Daily"],
    fare: {
      sleeper: 300,
      ac3: 600,
      ac2: 890,
      ac1: 0
    }
  },

  {
    trainNumber: "22996",
    trainName: "Delhi Jaipur Double Decker",
    fromCity: "Delhi",
    toCity: "Jaipur",
    departureTime: "17:25",
    arrivalTime: "22:05",
    duration: "4h 40m",
    distanceKm: 308,
    classesAvailable: ["CC"],
    daysRunning: ["Daily"],
    fare: {
      sleeper: 0,
      ac3: 0,
      ac2: 520,
      ac1: 0
    }
  },

  {
    trainNumber: "22463",
    trainName: "Rajasthan Sampark Kranti",
    fromCity: "Delhi",
    toCity: "Jaipur",
    departureTime: "14:20",
    arrivalTime: "19:00",
    duration: "4h 40m",
    distanceKm: 308,
    classesAvailable: ["SL", "3A", "2A"],
    daysRunning: ["Wed", "Sun"],
    fare: {
      sleeper: 330,
      ac3: 650,
      ac2: 950,
      ac1: 0
    }
  },

  /* ===================== MUMBAI → GOA ===================== */

  {
    trainNumber: "10111",
    trainName: "Konkan Kanya Express",
    fromCity: "Mumbai",
    toCity: "Goa",
    departureTime: "23:05",
    arrivalTime: "10:45",
    duration: "11h 40m",
    distanceKm: 581,
    classesAvailable: ["SL", "3A", "2A"],
    daysRunning: ["Daily"],
    fare: {
      sleeper: 450,
      ac3: 980,
      ac2: 1450,
      ac1: 0
    }
  },

  {
    trainNumber: "12052",
    trainName: "Madgaon Jan Shatabdi",
    fromCity: "Mumbai",
    toCity: "Goa",
    departureTime: "05:25",
    arrivalTime: "14:15",
    duration: "8h 50m",
    distanceKm: 581,
    classesAvailable: ["CC"],
    daysRunning: ["Mon", "Wed", "Fri"],
    fare: {
      sleeper: 0,
      ac3: 0,
      ac2: 620,
      ac1: 0
    }
  },

  {
    trainNumber: "22119",
    trainName: "Tejas Express",
    fromCity: "Mumbai",
    toCity: "Goa",
    departureTime: "06:00",
    arrivalTime: "14:30",
    duration: "8h 30m",
    distanceKm: 581,
    classesAvailable: ["CC", "EC"],
    daysRunning: ["Thu", "Sat"],
    fare: {
      sleeper: 0,
      ac3: 0,
      ac2: 1150,
      ac1: 1650
    }
  },

  {
    trainNumber: "11099",
    trainName: "LTT Madgaon Express",
    fromCity: "Mumbai",
    toCity: "Goa",
    departureTime: "20:00",
    arrivalTime: "08:15",
    duration: "12h 15m",
    distanceKm: 581,
    classesAvailable: ["SL", "3A"],
    daysRunning: ["Daily"],
    fare: {
      sleeper: 430,
      ac3: 960,
      ac2: 0,
      ac1: 0
    }
  },

  {
    trainNumber: "22414",
    trainName: "Mumbai Goa Humsafar",
    fromCity: "Mumbai",
    toCity: "Goa",
    departureTime: "21:45",
    arrivalTime: "09:00",
    duration: "11h 15m",
    distanceKm: 581,
    classesAvailable: ["3A"],
    daysRunning: ["Sun"],
    fare: {
      sleeper: 0,
      ac3: 1080,
      ac2: 0,
      ac1: 0
    }
  },
  /* ===================== BENGALURU → OOTY ===================== */

  {
    trainNumber: "16527",
    trainName: "Nilgiri Express",
    fromCity: "Bengaluru",
    toCity: "Ooty",
    departureTime: "21:00",
    arrivalTime: "06:30",
    duration: "9h 30m",
    distanceKm: 270,
    classesAvailable: ["SL", "3A", "2A"],
    daysRunning: ["Daily"],
    fare: {
      sleeper: 260,
      ac3: 620,
      ac2: 890,
      ac1: 0
    }
  },

  {
    trainNumber: "16526",
    trainName: "Island Rock Express",
    fromCity: "Bengaluru",
    toCity: "Ooty",
    departureTime: "22:30",
    arrivalTime: "07:45",
    duration: "9h 15m",
    distanceKm: 270,
    classesAvailable: ["SL", "3A"],
    daysRunning: ["Mon", "Thu"],
    fare: {
      sleeper: 250,
      ac3: 590,
      ac2: 0,
      ac1: 0
    }
  },

  {
    trainNumber: "06231",
    trainName: "Bengaluru Ooty Special",
    fromCity: "Bengaluru",
    toCity: "Ooty",
    departureTime: "23:55",
    arrivalTime: "09:10",
    duration: "9h 15m",
    distanceKm: 270,
    classesAvailable: ["SL"],
    daysRunning: ["Fri"],
    fare: {
      sleeper: 230,
      ac3: 0,
      ac2: 0,
      ac1: 0
    }
  },

  {
    trainNumber: "22625",
    trainName: "Ooty SF Express",
    fromCity: "Bengaluru",
    toCity: "Ooty",
    departureTime: "06:10",
    arrivalTime: "15:30",
    duration: "9h 20m",
    distanceKm: 270,
    classesAvailable: ["SL", "3A", "2A"],
    daysRunning: ["Wed", "Sun"],
    fare: {
      sleeper: 270,
      ac3: 640,
      ac2: 910,
      ac1: 0
    }
  },

  {
    trainNumber: "22314",
    trainName: "Bengaluru Ooty Humsafar",
    fromCity: "Bengaluru",
    toCity: "Ooty",
    departureTime: "20:15",
    arrivalTime: "05:30",
    duration: "9h 15m",
    distanceKm: 270,
    classesAvailable: ["3A"],
    daysRunning: ["Sat"],
    fare: {
      sleeper: 0,
      ac3: 720,
      ac2: 0,
      ac1: 0
    }
  },

  /* ===================== HYDERABAD → GOA ===================== */

  {
    trainNumber: "12741",
    trainName: "Vasco Da Gama Express",
    fromCity: "Hyderabad",
    toCity: "Goa",
    departureTime: "14:50",
    arrivalTime: "08:20",
    duration: "17h 30m",
    distanceKm: 890,
    classesAvailable: ["SL", "3A", "2A"],
    daysRunning: ["Daily"],
    fare: {
      sleeper: 520,
      ac3: 1080,
      ac2: 1580,
      ac1: 0
    }
  },

  {
    trainNumber: "17019",
    trainName: "Hyderabad Goa Express",
    fromCity: "Hyderabad",
    toCity: "Goa",
    departureTime: "05:30",
    arrivalTime: "22:45",
    duration: "17h 15m",
    distanceKm: 890,
    classesAvailable: ["SL", "3A"],
    daysRunning: ["Daily"],
    fare: {
      sleeper: 500,
      ac3: 1050,
      ac2: 0,
      ac1: 0
    }
  },

  {
    trainNumber: "07355",
    trainName: "Hyderabad Goa Special",
    fromCity: "Hyderabad",
    toCity: "Goa",
    departureTime: "23:40",
    arrivalTime: "17:10",
    duration: "17h 30m",
    distanceKm: 890,
    classesAvailable: ["SL"],
    daysRunning: ["Thu"],
    fare: {
      sleeper: 480,
      ac3: 0,
      ac2: 0,
      ac1: 0
    }
  },

  {
    trainNumber: "22118",
    trainName: "Hyderabad Goa SF Express",
    fromCity: "Hyderabad",
    toCity: "Goa",
    departureTime: "16:10",
    arrivalTime: "09:30",
    duration: "17h 20m",
    distanceKm: 890,
    classesAvailable: ["SL", "3A", "2A"],
    daysRunning: ["Mon", "Fri"],
    fare: {
      sleeper: 540,
      ac3: 1120,
      ac2: 1620,
      ac1: 0
    }
  },

  {
    trainNumber: "22418",
    trainName: "Hyderabad Goa Humsafar",
    fromCity: "Hyderabad",
    toCity: "Goa",
    departureTime: "21:00",
    arrivalTime: "14:00",
    duration: "17h 00m",
    distanceKm: 890,
    classesAvailable: ["3A"],
    daysRunning: ["Sun"],
    fare: {
      sleeper: 0,
      ac3: 1200,
      ac2: 0,
      ac1: 0
    }
  },
  /* ===================== VARANASI → PATNA ===================== */

  {
    trainNumber: "13201R",
    trainName: "Rajgriha Express",
    fromCity: "Varanasi",
    toCity: "Patna",
    departureTime: "15:00",
    arrivalTime: "19:50",
    duration: "4h 50m",
    distanceKm: 252,
    classesAvailable: ["SL", "3A", "2A"],
    daysRunning: ["Daily"],
    fare: {
      sleeper: 280,
      ac3: 620,
      ac2: 890,
      ac1: 0
    }
  },

  {
    trainNumber: "12333R",
    trainName: "Vibhuti Express",
    fromCity: "Varanasi",
    toCity: "Patna",
    departureTime: "07:30",
    arrivalTime: "12:25",
    duration: "4h 55m",
    distanceKm: 252,
    classesAvailable: ["SL", "3A"],
    daysRunning: ["Daily"],
    fare: {
      sleeper: 260,
      ac3: 580,
      ac2: 0,
      ac1: 0
    }
  },

  {
    trainNumber: "03215R",
    trainName: "BSB PNBE Special",
    fromCity: "Varanasi",
    toCity: "Patna",
    departureTime: "23:10",
    arrivalTime: "04:05",
    duration: "4h 55m",
    distanceKm: 252,
    classesAvailable: ["SL"],
    daysRunning: ["Mon", "Thu"],
    fare: {
      sleeper: 240,
      ac3: 0,
      ac2: 0,
      ac1: 0
    }
  },

  {
    trainNumber: "15623R",
    trainName: "BGKT Express",
    fromCity: "Varanasi",
    toCity: "Patna",
    departureTime: "18:20",
    arrivalTime: "23:10",
    duration: "4h 50m",
    distanceKm: 252,
    classesAvailable: ["SL", "3A", "2A"],
    daysRunning: ["Tue", "Sat"],
    fare: {
      sleeper: 290,
      ac3: 640,
      ac2: 910,
      ac1: 0
    }
  },

  {
    trainNumber: "22405R",
    trainName: "Bihar Sampark Kranti",
    fromCity: "Varanasi",
    toCity: "Patna",
    departureTime: "05:30",
    arrivalTime: "10:10",
    duration: "4h 40m",
    distanceKm: 252,
    classesAvailable: ["SL", "3A", "2A"],
    daysRunning: ["Wed", "Sun"],
    fare: {
      sleeper: 300,
      ac3: 660,
      ac2: 950,
      ac1: 0
    }
  },

  /* ===================== DARJEELING → PATNA ===================== */

  {
    trainNumber: "15707R",
    trainName: "Amrapali Express",
    fromCity: "Darjeeling",
    toCity: "Patna",
    departureTime: "18:30",
    arrivalTime: "05:00",
    duration: "10h 30m",
    distanceKm: 475,
    classesAvailable: ["SL", "3A"],
    daysRunning: ["Daily"],
    fare: {
      sleeper: 420,
      ac3: 950,
      ac2: 0,
      ac1: 0
    }
  },

  {
    trainNumber: "12487R",
    trainName: "Seemanchal Express",
    fromCity: "Darjeeling",
    toCity: "Patna",
    departureTime: "22:00",
    arrivalTime: "08:10",
    duration: "10h 10m",
    distanceKm: 475,
    classesAvailable: ["SL", "3A", "2A"],
    daysRunning: ["Daily"],
    fare: {
      sleeper: 450,
      ac3: 980,
      ac2: 1450,
      ac1: 0
    }
  },

  {
    trainNumber: "07543R",
    trainName: "NJP PNBE Special",
    fromCity: "Darjeeling",
    toCity: "Patna",
    departureTime: "09:30",
    arrivalTime: "20:00",
    duration: "10h 30m",
    distanceKm: 475,
    classesAvailable: ["SL"],
    daysRunning: ["Fri"],
    fare: {
      sleeper: 400,
      ac3: 0,
      ac2: 0,
      ac1: 0
    }
  },

  {
    trainNumber: "15484R",
    trainName: "Mahananda Express",
    fromCity: "Darjeeling",
    toCity: "Patna",
    departureTime: "16:10",
    arrivalTime: "02:30",
    duration: "10h 20m",
    distanceKm: 475,
    classesAvailable: ["SL", "3A"],
    daysRunning: ["Mon", "Thu"],
    fare: {
      sleeper: 430,
      ac3: 920,
      ac2: 0,
      ac1: 0
    }
  },

  {
    trainNumber: "22387R",
    trainName: "PNBE Humsafar",
    fromCity: "Darjeeling",
    toCity: "Patna",
    departureTime: "20:45",
    arrivalTime: "07:00",
    duration: "10h 15m",
    distanceKm: 475,
    classesAvailable: ["3A"],
    daysRunning: ["Wed", "Sun"],
    fare: {
      sleeper: 0,
      ac3: 1100,
      ac2: 0,
      ac1: 0
    }
  },
  {
    trainNumber: "18450R",
    trainName: "B Nath Dham Express",
    fromCity: "Puri",
    toCity: "Patna",
    departureTime: "17:30",
    arrivalTime: "04:10",
    duration: "10h 40m",
    distanceKm: 615,
    classesAvailable: ["SL", "3A", "2A"],
    daysRunning: ["Daily"],
    fare: {
      sleeper: 480,
      ac3: 980,
      ac2: 1420,
      ac1: 0
    }
  },

  {
    trainNumber: "22824R",
    trainName: "Puri Rajdhani Link",
    fromCity: "Puri",
    toCity: "Patna",
    departureTime: "06:20",
    arrivalTime: "16:50",
    duration: "10h 30m",
    distanceKm: 615,
    classesAvailable: ["3A", "2A", "1A"],
    daysRunning: ["Mon", "Thu"],
    fare: {
      sleeper: 0,
      ac3: 1350,
      ac2: 1850,
      ac1: 2900
    }
  },

  {
    trainNumber: "03288R",
    trainName: "Puri Patna Special",
    fromCity: "Puri",
    toCity: "Patna",
    departureTime: "19:40",
    arrivalTime: "06:30",
    duration: "10h 50m",
    distanceKm: 615,
    classesAvailable: ["SL"],
    daysRunning: ["Fri"],
    fare: {
      sleeper: 460,
      ac3: 0,
      ac2: 0,
      ac1: 0
    }
  },

  {
    trainNumber: "12582R",
    trainName: "Puri PNBE SF Express",
    fromCity: "Puri",
    toCity: "Patna",
    departureTime: "14:30",
    arrivalTime: "01:20",
    duration: "10h 50m",
    distanceKm: 615,
    classesAvailable: ["SL", "3A"],
    daysRunning: ["Tue", "Sat"],
    fare: {
      sleeper: 490,
      ac3: 1020,
      ac2: 0,
      ac1: 0
    }
  },

  {
    trainNumber: "22838R",
    trainName: "Puri PNBE Weekly",
    fromCity: "Puri",
    toCity: "Patna",
    departureTime: "18:00",
    arrivalTime: "04:45",
    duration: "10h 45m",
    distanceKm: 615,
    classesAvailable: ["SL", "3A", "2A"],
    daysRunning: ["Sun"],
    fare: {
      sleeper: 500,
      ac3: 1040,
      ac2: 1480,
      ac1: 0
    }
  },
  {
    trainNumber: "13257R",
    trainName: "Jan Sadharan Express",
    fromCity: "Varanasi",
    toCity: "Danapur",
    departureTime: "15:20",
    arrivalTime: "20:10",
    duration: "4h 50m",
    distanceKm: 255,
    classesAvailable: ["SL", "3A"],
    daysRunning: ["Daily"],
    fare: {
      sleeper: 270,
      ac3: 610,
      ac2: 0,
      ac1: 0
    }
  },

  {
    trainNumber: "12392R",
    trainName: "Shramjeevi Express",
    fromCity: "Varanasi",
    toCity: "Danapur",
    departureTime: "07:10",
    arrivalTime: "12:05",
    duration: "4h 55m",
    distanceKm: 255,
    classesAvailable: ["SL", "3A", "2A"],
    daysRunning: ["Daily"],
    fare: {
      sleeper: 290,
      ac3: 650,
      ac2: 920,
      ac1: 0
    }
  },

  {
    trainNumber: "03262R",
    trainName: "Varanasi Danapur Special",
    fromCity: "Varanasi",
    toCity: "Danapur",
    departureTime: "23:00",
    arrivalTime: "03:50",
    duration: "4h 50m",
    distanceKm: 255,
    classesAvailable: ["SL"],
    daysRunning: ["Mon", "Thu"],
    fare: {
      sleeper: 250,
      ac3: 0,
      ac2: 0,
      ac1: 0
    }
  },

  {
    trainNumber: "22420R",
    trainName: "Danapur Garib Rath",
    fromCity: "Varanasi",
    toCity: "Danapur",
    departureTime: "18:40",
    arrivalTime: "23:15",
    duration: "4h 35m",
    distanceKm: 255,
    classesAvailable: ["3A"],
    daysRunning: ["Wed", "Sun"],
    fare: {
      sleeper: 0,
      ac3: 520,
      ac2: 0,
      ac1: 0
    }
  },

  {
    trainNumber: "15647R",
    trainName: "Lohit Express",
    fromCity: "Varanasi",
    toCity: "Danapur",
    departureTime: "09:10",
    arrivalTime: "14:05",
    duration: "4h 55m",
    distanceKm: 255,
    classesAvailable: ["SL", "3A"],
    daysRunning: ["Tue", "Sat"],
    fare: {
      sleeper: 300,
      ac3: 670,
      ac2: 0,
      ac1: 0
    }
  }
]

module.exports = { data: trainList };