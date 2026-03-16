// Study space data for U of T St. George campus buildings
// Attributes match the low-fidelity prototype filters
// Includes structured hours, busyness indicators, and access types

const buildings = [
  {
    id: 'robarts',
    name: 'Robarts Library',
    address: '130 St George St',
    lat: 43.6645,
    lng: -79.3997,
    description:
      'The largest library at the University of Toronto and one of the largest in North America. Offers extensive quiet study areas and group collaboration rooms.',
    hours: 'Mon–Fri: 8:30 AM – 11 PM | Sat–Sun: 10 AM – 9 PM',
    openHours: {
      mon: { open: '08:30', close: '23:00' },
      tue: { open: '08:30', close: '23:00' },
      wed: { open: '08:30', close: '23:00' },
      thu: { open: '08:30', close: '23:00' },
      fri: { open: '08:30', close: '23:00' },
      sat: { open: '10:00', close: '21:00' },
      sun: { open: '10:00', close: '21:00' },
    },
    bookingUrl: 'https://utoronto.libcal.com/reserve/robarts',
    soloSpaces: [
      {
        id: 'robarts-solo-1',
        name: 'Silent Study Hall (4th Floor)',
        spaceType: 'Open Study Space',
        noiseLevel: 'Silent',
        accessibleSeating: true,
        monitorAvailable: false,
        whiteChalkBoard: false,
        printersNearby: true,
        dimmableLighting: false,
        naturalLight: false,
        foodNearby: false,
        plugPoints: true,
        busyness: 'Moderate',
        freeSpots: 12,
        accessType: 'Open to All',
      },
      {
        id: 'robarts-solo-2',
        name: 'Reading Room (2nd Floor)',
        spaceType: 'Open Study Space',
        noiseLevel: 'Quiet',
        accessibleSeating: true,
        monitorAvailable: false,
        whiteChalkBoard: false,
        printersNearby: true,
        dimmableLighting: false,
        naturalLight: true,
        foodNearby: true,
        plugPoints: true,
        busyness: 'Busy at Peak Hours',
        freeSpots: 8,
        accessType: 'Open to All',
      },
      {
        id: 'robarts-solo-3',
        name: 'Individual Study Room (3rd Floor)',
        spaceType: 'Room',
        noiseLevel: 'Silent',
        accessibleSeating: false,
        monitorAvailable: true,
        whiteChalkBoard: false,
        printersNearby: false,
        dimmableLighting: true,
        naturalLight: false,
        foodNearby: false,
        plugPoints: true,
        busyness: 'Usually Quiet',
        freeSpots: 4,
        accessType: 'Bookable',
      },
    ],
    groupSpaces: [
      {
        id: 'robarts-group-1',
        name: 'Collaboration Pod A (1st Floor)',
        spaceType: 'Room',
        capacity: 4,
        accessibleSeating: true,
        monitorAvailable: false,
        whiteChalkBoard: true,
        printersNearby: true,
        dimmableLighting: false,
        naturalLight: false,
        foodNearby: true,
        plugPoints: true,
        busyness: 'Busy at Peak Hours',
        freeSpots: 3,
        accessType: 'Bookable',
      },
      {
        id: 'robarts-group-2',
        name: 'Group Study Room B (5th Floor)',
        spaceType: 'Room',
        capacity: 6,
        accessibleSeating: true,
        monitorAvailable: true,
        whiteChalkBoard: true,
        printersNearby: false,
        dimmableLighting: false,
        naturalLight: true,
        foodNearby: false,
        plugPoints: true,
        busyness: 'Moderate',
        freeSpots: 2,
        accessType: 'Bookable',
      },
      {
        id: 'robarts-group-3',
        name: 'Large Seminar Room (6th Floor)',
        spaceType: 'Room',
        capacity: 10,
        accessibleSeating: true,
        monitorAvailable: true,
        whiteChalkBoard: true,
        printersNearby: false,
        dimmableLighting: true,
        naturalLight: true,
        foodNearby: false,
        plugPoints: true,
        busyness: 'Usually Quiet',
        freeSpots: 1,
        accessType: 'Bookable',
      },
    ],
  },
  {
    id: 'gerstein',
    name: 'Gerstein Science Information Centre',
    address: '9 King\'s College Cir',
    lat: 43.6622,
    lng: -79.3935,
    description:
      'A premier science library with modern study facilities. Ideal for STEM students looking for focused study environments.',
    hours: 'Mon–Fri: 8:30 AM – 11 PM | Sat–Sun: 11 AM – 7 PM',
    openHours: {
      mon: { open: '08:30', close: '23:00' },
      tue: { open: '08:30', close: '23:00' },
      wed: { open: '08:30', close: '23:00' },
      thu: { open: '08:30', close: '23:00' },
      fri: { open: '08:30', close: '23:00' },
      sat: { open: '11:00', close: '19:00' },
      sun: { open: '11:00', close: '19:00' },
    },
    bookingUrl: 'https://utoronto.libcal.com/reserve/gerstein',
    soloSpaces: [
      {
        id: 'gerstein-solo-1',
        name: 'Quiet Study Zone (2nd Floor)',
        spaceType: 'Open Study Space',
        noiseLevel: 'Quiet',
        accessibleSeating: true,
        monitorAvailable: false,
        whiteChalkBoard: false,
        printersNearby: true,
        dimmableLighting: false,
        naturalLight: false,
        foodNearby: false,
        plugPoints: true,
        busyness: 'Busy at Peak Hours',
        freeSpots: 15,
        accessType: 'Open to All',
      },
      {
        id: 'gerstein-solo-2',
        name: 'Window Study Carrels (3rd Floor)',
        spaceType: 'Open Study Space',
        noiseLevel: 'Silent',
        accessibleSeating: true,
        monitorAvailable: false,
        whiteChalkBoard: false,
        printersNearby: false,
        dimmableLighting: false,
        naturalLight: true,
        foodNearby: false,
        plugPoints: true,
        busyness: 'Usually Quiet',
        freeSpots: 6,
        accessType: 'Open to All',
      },
    ],
    groupSpaces: [
      {
        id: 'gerstein-group-1',
        name: 'Study Room 201',
        spaceType: 'Room',
        capacity: 4,
        accessibleSeating: true,
        monitorAvailable: false,
        whiteChalkBoard: true,
        printersNearby: true,
        dimmableLighting: false,
        naturalLight: false,
        foodNearby: false,
        plugPoints: true,
        busyness: 'Moderate',
        freeSpots: 2,
        accessType: 'Bookable',
      },
      {
        id: 'gerstein-group-2',
        name: 'Collaborative Learning Space (1st Floor)',
        spaceType: 'Open Study Space',
        capacity: 8,
        accessibleSeating: true,
        monitorAvailable: true,
        whiteChalkBoard: true,
        printersNearby: true,
        dimmableLighting: false,
        naturalLight: true,
        foodNearby: true,
        plugPoints: true,
        busyness: 'Busy at Peak Hours',
        freeSpots: 5,
        accessType: 'Open to All',
      },
    ],
  },
  {
    id: 'bahen',
    name: 'Bahen Centre for Information Technology',
    address: '40 St George St',
    lat: 43.6596,
    lng: -79.3975,
    description:
      'Home to the Department of Computer Science and Mathematics. Features modern study areas and tech-equipped group rooms.',
    hours: 'Mon–Fri: 7 AM – 11 PM | Sat–Sun: 9 AM – 9 PM',
    openHours: {
      mon: { open: '07:00', close: '23:00' },
      tue: { open: '07:00', close: '23:00' },
      wed: { open: '07:00', close: '23:00' },
      thu: { open: '07:00', close: '23:00' },
      fri: { open: '07:00', close: '23:00' },
      sat: { open: '09:00', close: '21:00' },
      sun: { open: '09:00', close: '21:00' },
    },
    bookingUrl: 'https://utoronto.libcal.com/reserve/bahen',
    soloSpaces: [
      {
        id: 'bahen-solo-1',
        name: 'Atrium Study Tables (1st Floor)',
        spaceType: 'Open Study Space',
        noiseLevel: 'Normal',
        accessibleSeating: true,
        monitorAvailable: false,
        whiteChalkBoard: false,
        printersNearby: true,
        dimmableLighting: false,
        naturalLight: true,
        foodNearby: true,
        plugPoints: true,
        busyness: 'Busy at Peak Hours',
        freeSpots: 10,
        accessType: 'Open to All',
      },
      {
        id: 'bahen-solo-2',
        name: 'Upper Floor Study Desks (3rd Floor)',
        spaceType: 'Open Study Space',
        noiseLevel: 'Quiet',
        accessibleSeating: true,
        monitorAvailable: false,
        whiteChalkBoard: false,
        printersNearby: true,
        dimmableLighting: false,
        naturalLight: false,
        foodNearby: false,
        plugPoints: true,
        busyness: 'Moderate',
        freeSpots: 7,
        accessType: 'Open to All',
      },
    ],
    groupSpaces: [
      {
        id: 'bahen-group-1',
        name: 'Tutorial Room BA2135',
        spaceType: 'Room',
        capacity: 6,
        accessibleSeating: true,
        monitorAvailable: true,
        whiteChalkBoard: true,
        printersNearby: true,
        dimmableLighting: true,
        naturalLight: false,
        foodNearby: false,
        plugPoints: true,
        busyness: 'Usually Quiet',
        freeSpots: 1,
        accessType: 'Requires Affiliation',
      },
      {
        id: 'bahen-group-2',
        name: 'Open Collaboration Space (2nd Floor)',
        spaceType: 'Open Study Space',
        capacity: 4,
        accessibleSeating: true,
        monitorAvailable: false,
        whiteChalkBoard: false,
        printersNearby: false,
        dimmableLighting: false,
        naturalLight: true,
        foodNearby: true,
        plugPoints: true,
        busyness: 'Moderate',
        freeSpots: 4,
        accessType: 'Open to All',
      },
      {
        id: 'bahen-group-3',
        name: 'Large Project Room BA3000',
        spaceType: 'Room',
        capacity: 10,
        accessibleSeating: true,
        monitorAvailable: true,
        whiteChalkBoard: true,
        printersNearby: false,
        dimmableLighting: true,
        naturalLight: false,
        foodNearby: false,
        plugPoints: true,
        busyness: 'Usually Quiet',
        freeSpots: 1,
        accessType: 'Requires Affiliation',
      },
    ],
  },
  {
    id: 'myhal',
    name: 'Myhal Centre',
    address: '55 St George St',
    lat: 43.6609,
    lng: -79.3966,
    description:
      'A modern engineering hub with state-of-the-art study and collaboration spaces. Features standing desks and flexible seating.',
    hours: 'Mon–Fri: 7 AM – 11 PM | Sat–Sun: 9 AM – 9 PM',
    openHours: {
      mon: { open: '07:00', close: '23:00' },
      tue: { open: '07:00', close: '23:00' },
      wed: { open: '07:00', close: '23:00' },
      thu: { open: '07:00', close: '23:00' },
      fri: { open: '07:00', close: '23:00' },
      sat: { open: '09:00', close: '21:00' },
      sun: { open: '09:00', close: '21:00' },
    },
    bookingUrl: 'https://utoronto.libcal.com/reserve/myhal',
    soloSpaces: [
      {
        id: 'myhal-solo-1',
        name: 'Standing Desk Area (2nd Floor)',
        spaceType: 'Open Study Space',
        noiseLevel: 'Normal',
        accessibleSeating: true,
        monitorAvailable: true,
        whiteChalkBoard: false,
        printersNearby: false,
        dimmableLighting: false,
        naturalLight: true,
        foodNearby: true,
        plugPoints: true,
        busyness: 'Moderate',
        freeSpots: 5,
        accessType: 'Open to All',
      },
      {
        id: 'myhal-solo-2',
        name: 'Quiet Study Lounge (5th Floor)',
        spaceType: 'Open Study Space',
        noiseLevel: 'Quiet',
        accessibleSeating: true,
        monitorAvailable: false,
        whiteChalkBoard: false,
        printersNearby: false,
        dimmableLighting: true,
        naturalLight: true,
        foodNearby: false,
        plugPoints: true,
        busyness: 'Usually Quiet',
        freeSpots: 3,
        accessType: 'Open to All',
      },
    ],
    groupSpaces: [
      {
        id: 'myhal-group-1',
        name: 'Innovation Studio (3rd Floor)',
        spaceType: 'Room',
        capacity: 8,
        accessibleSeating: true,
        monitorAvailable: true,
        whiteChalkBoard: true,
        printersNearby: false,
        dimmableLighting: true,
        naturalLight: true,
        foodNearby: false,
        plugPoints: true,
        busyness: 'Moderate',
        freeSpots: 2,
        accessType: 'Requires Affiliation',
      },
      {
        id: 'myhal-group-2',
        name: 'Open Collaboration Tables (1st Floor)',
        spaceType: 'Open Study Space',
        capacity: 4,
        accessibleSeating: true,
        monitorAvailable: false,
        whiteChalkBoard: false,
        printersNearby: false,
        dimmableLighting: false,
        naturalLight: true,
        foodNearby: true,
        plugPoints: true,
        busyness: 'Busy at Peak Hours',
        freeSpots: 6,
        accessType: 'Open to All',
      },
    ],
  },
  {
    id: 'sidney-smith',
    name: 'Sidney Smith Hall',
    address: '100 St George St',
    lat: 43.6625,
    lng: -79.3985,
    description:
      'A central campus building with multiple study lounges and bookable rooms used by Arts & Science students.',
    hours: 'Mon–Fri: 8 AM – 10 PM | Sat: 9 AM – 5 PM | Sun: Closed',
    openHours: {
      mon: { open: '08:00', close: '22:00' },
      tue: { open: '08:00', close: '22:00' },
      wed: { open: '08:00', close: '22:00' },
      thu: { open: '08:00', close: '22:00' },
      fri: { open: '08:00', close: '22:00' },
      sat: { open: '09:00', close: '17:00' },
      sun: null,
    },
    bookingUrl: 'https://utoronto.libcal.com/reserve/sidneysmith',
    soloSpaces: [
      {
        id: 'ss-solo-1',
        name: 'Lobby Study Area (1st Floor)',
        spaceType: 'Open Study Space',
        noiseLevel: 'Normal',
        accessibleSeating: true,
        monitorAvailable: false,
        whiteChalkBoard: false,
        printersNearby: true,
        dimmableLighting: false,
        naturalLight: true,
        foodNearby: true,
        plugPoints: true,
        busyness: 'Busy at Peak Hours',
        freeSpots: 9,
        accessType: 'Open to All',
      },
      {
        id: 'ss-solo-2',
        name: 'Upper Hallway Desks (2nd Floor)',
        spaceType: 'Open Study Space',
        noiseLevel: 'Quiet',
        accessibleSeating: false,
        monitorAvailable: false,
        whiteChalkBoard: false,
        printersNearby: false,
        dimmableLighting: false,
        naturalLight: false,
        foodNearby: false,
        plugPoints: false,
        busyness: 'Usually Quiet',
        freeSpots: 5,
        accessType: 'Open to All',
      },
    ],
    groupSpaces: [
      {
        id: 'ss-group-1',
        name: 'Student Lounge (Basement)',
        spaceType: 'Open Study Space',
        capacity: 6,
        accessibleSeating: false,
        monitorAvailable: false,
        whiteChalkBoard: true,
        printersNearby: false,
        dimmableLighting: false,
        naturalLight: false,
        foodNearby: true,
        plugPoints: true,
        busyness: 'Moderate',
        freeSpots: 3,
        accessType: 'Open to All',
      },
    ],
  },
  {
    id: 'hart-house',
    name: 'Hart House',
    address: '7 Hart House Cir',
    lat: 43.6635,
    lng: -79.3951,
    description:
      'A historic student activity centre offering elegant reading rooms and cozy study corners with a classic ambiance.',
    hours: 'Mon–Fri: 8 AM – 11 PM | Sat–Sun: 10 AM – 8 PM',
    openHours: {
      mon: { open: '08:00', close: '23:00' },
      tue: { open: '08:00', close: '23:00' },
      wed: { open: '08:00', close: '23:00' },
      thu: { open: '08:00', close: '23:00' },
      fri: { open: '08:00', close: '23:00' },
      sat: { open: '10:00', close: '20:00' },
      sun: { open: '10:00', close: '20:00' },
    },
    bookingUrl: 'https://utoronto.libcal.com/reserve/harthouse',
    soloSpaces: [
      {
        id: 'hh-solo-1',
        name: 'Reading Room',
        spaceType: 'Open Study Space',
        noiseLevel: 'Silent',
        accessibleSeating: true,
        monitorAvailable: false,
        whiteChalkBoard: false,
        printersNearby: false,
        dimmableLighting: true,
        naturalLight: true,
        foodNearby: true,
        plugPoints: false,
        busyness: 'Usually Quiet',
        freeSpots: 6,
        accessType: 'Open to All',
      },
      {
        id: 'hh-solo-2',
        name: 'East Common Room',
        spaceType: 'Room',
        noiseLevel: 'Quiet',
        accessibleSeating: true,
        monitorAvailable: false,
        whiteChalkBoard: false,
        printersNearby: false,
        dimmableLighting: false,
        naturalLight: true,
        foodNearby: true,
        plugPoints: true,
        busyness: 'Moderate',
        freeSpots: 4,
        accessType: 'Open to All',
      },
    ],
    groupSpaces: [
      {
        id: 'hh-group-1',
        name: 'Meeting Room (2nd Floor)',
        spaceType: 'Room',
        capacity: 8,
        accessibleSeating: true,
        monitorAvailable: true,
        whiteChalkBoard: true,
        printersNearby: false,
        dimmableLighting: true,
        naturalLight: true,
        foodNearby: true,
        plugPoints: true,
        busyness: 'Moderate',
        freeSpots: 2,
        accessType: 'Bookable',
      },
      {
        id: 'hh-group-2',
        name: 'Debates Room',
        spaceType: 'Room',
        capacity: 10,
        accessibleSeating: true,
        monitorAvailable: true,
        whiteChalkBoard: true,
        printersNearby: false,
        dimmableLighting: true,
        naturalLight: false,
        foodNearby: false,
        plugPoints: true,
        busyness: 'Usually Quiet',
        freeSpots: 1,
        accessType: 'Bookable',
      },
    ],
  },
  {
    id: 'graham',
    name: 'Graham Library',
    address: '25 King\'s College Cir',
    lat: 43.6610,
    lng: -79.3930,
    description:
      'Located in the Faculty of Information building, Graham Library offers peaceful study spaces with a scholarly atmosphere.',
    hours: 'Mon–Fri: 9 AM – 9 PM | Sat: 10 AM – 5 PM | Sun: Closed',
    openHours: {
      mon: { open: '09:00', close: '21:00' },
      tue: { open: '09:00', close: '21:00' },
      wed: { open: '09:00', close: '21:00' },
      thu: { open: '09:00', close: '21:00' },
      fri: { open: '09:00', close: '21:00' },
      sat: { open: '10:00', close: '17:00' },
      sun: null,
    },
    bookingUrl: 'https://utoronto.libcal.com/reserve/graham',
    soloSpaces: [
      {
        id: 'graham-solo-1',
        name: 'Main Reading Area',
        spaceType: 'Open Study Space',
        noiseLevel: 'Silent',
        accessibleSeating: true,
        monitorAvailable: false,
        whiteChalkBoard: false,
        printersNearby: true,
        dimmableLighting: false,
        naturalLight: true,
        foodNearby: false,
        plugPoints: true,
        busyness: 'Usually Quiet',
        freeSpots: 8,
        accessType: 'Open to All',
      },
    ],
    groupSpaces: [
      {
        id: 'graham-group-1',
        name: 'Small Group Table',
        spaceType: 'Open Study Space',
        capacity: 4,
        accessibleSeating: true,
        monitorAvailable: false,
        whiteChalkBoard: false,
        printersNearby: true,
        dimmableLighting: false,
        naturalLight: true,
        foodNearby: false,
        plugPoints: true,
        busyness: 'Moderate',
        freeSpots: 2,
        accessType: 'Open to All',
      },
    ],
  },
  {
    id: 'kelly',
    name: 'Kelly Library',
    address: '113 St Joseph St',
    lat: 43.6680,
    lng: -79.3890,
    description:
      'Part of the Faculty of Theology, Kelly Library is a hidden gem with very quiet study spaces and rich academic resources.',
    hours: 'Mon–Fri: 8:30 AM – 8:30 PM | Sat: 10 AM – 5 PM | Sun: Closed',
    openHours: {
      mon: { open: '08:30', close: '20:30' },
      tue: { open: '08:30', close: '20:30' },
      wed: { open: '08:30', close: '20:30' },
      thu: { open: '08:30', close: '20:30' },
      fri: { open: '08:30', close: '20:30' },
      sat: { open: '10:00', close: '17:00' },
      sun: null,
    },
    bookingUrl: 'https://utoronto.libcal.com/reserve/kelly',
    soloSpaces: [
      {
        id: 'kelly-solo-1',
        name: 'Main Floor Study Desks',
        spaceType: 'Open Study Space',
        noiseLevel: 'Silent',
        accessibleSeating: true,
        monitorAvailable: false,
        whiteChalkBoard: false,
        printersNearby: true,
        dimmableLighting: false,
        naturalLight: false,
        foodNearby: false,
        plugPoints: true,
        busyness: 'Usually Quiet',
        freeSpots: 10,
        accessType: 'Open to All',
      },
    ],
    groupSpaces: [
      {
        id: 'kelly-group-1',
        name: 'Quiet Group Study Corner',
        spaceType: 'Open Study Space',
        capacity: 3,
        accessibleSeating: true,
        monitorAvailable: false,
        whiteChalkBoard: false,
        printersNearby: true,
        dimmableLighting: false,
        naturalLight: false,
        foodNearby: false,
        plugPoints: true,
        busyness: 'Usually Quiet',
        freeSpots: 3,
        accessType: 'Open to All',
      },
    ],
  },
  {
    id: 'ej-pratt',
    name: 'E.J. Pratt Library',
    address: '71 Queen\'s Park Crescent E',
    lat: 43.6643,
    lng: -79.3917,
    description:
      'Victoria University\'s main library. Offers beautiful, historic study rooms and modern collaboration spaces.',
    hours: 'Mon–Fri: 8:30 AM – 11 PM | Sat–Sun: 10 AM – 10 PM',
    openHours: {
      mon: { open: '08:30', close: '23:00' },
      tue: { open: '08:30', close: '23:00' },
      wed: { open: '08:30', close: '23:00' },
      thu: { open: '08:30', close: '23:00' },
      fri: { open: '08:30', close: '23:00' },
      sat: { open: '10:00', close: '22:00' },
      sun: { open: '10:00', close: '22:00' },
    },
    bookingUrl: 'https://utoronto.libcal.com/reserve/pratt',
    soloSpaces: [
      {
        id: 'ejp-solo-1',
        name: 'Upper Gallery Study Desks',
        spaceType: 'Open Study Space',
        noiseLevel: 'Quiet',
        accessibleSeating: false,
        monitorAvailable: false,
        whiteChalkBoard: false,
        printersNearby: false,
        dimmableLighting: true,
        naturalLight: true,
        foodNearby: false,
        plugPoints: true,
        busyness: 'Usually Quiet',
        freeSpots: 7,
        accessType: 'Open to All',
      },
      {
        id: 'ejp-solo-2',
        name: 'Ground Floor Carrels',
        spaceType: 'Room',
        noiseLevel: 'Silent',
        accessibleSeating: true,
        monitorAvailable: false,
        whiteChalkBoard: false,
        printersNearby: true,
        dimmableLighting: false,
        naturalLight: false,
        foodNearby: false,
        plugPoints: true,
        busyness: 'Moderate',
        freeSpots: 5,
        accessType: 'Open to All',
      },
    ],
    groupSpaces: [
      {
        id: 'ejp-group-1',
        name: 'Study Room A',
        spaceType: 'Room',
        capacity: 4,
        accessibleSeating: true,
        monitorAvailable: false,
        whiteChalkBoard: true,
        printersNearby: false,
        dimmableLighting: false,
        naturalLight: true,
        foodNearby: false,
        plugPoints: true,
        busyness: 'Moderate',
        freeSpots: 2,
        accessType: 'Bookable',
      },
      {
        id: 'ejp-group-2',
        name: 'Seminar Room',
        spaceType: 'Room',
        capacity: 10,
        accessibleSeating: true,
        monitorAvailable: true,
        whiteChalkBoard: true,
        printersNearby: false,
        dimmableLighting: true,
        naturalLight: false,
        foodNearby: false,
        plugPoints: true,
        busyness: 'Usually Quiet',
        freeSpots: 1,
        accessType: 'Bookable',
      },
    ],
  },
]

export default buildings

// Helper: get day key from a date string (YYYY-MM-DD)
function getDayKey(dateStr) {
  const date = new Date(dateStr + 'T12:00:00')
  const days = ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat']
  return days[date.getDay()]
}

// Helper: check if a building is open during the given time slot
export function isBuildingOpen(building, dateStr, startTime, endTime) {
  if (!dateStr || !building.openHours) return true
  if (!startTime && !endTime) return true
  const dayKey = getDayKey(dateStr)
  const dayHours = building.openHours[dayKey]
  if (!dayHours) return false // Closed on this day
  // If only startTime provided, check that start is within hours
  if (startTime && !endTime) {
    return startTime >= dayHours.open && startTime < dayHours.close
  }
  // If only endTime provided, check that end is within hours
  if (!startTime && endTime) {
    return endTime > dayHours.open && endTime <= dayHours.close
  }
  // Both provided: entire slot must fall within open hours
  return startTime >= dayHours.open && endTime <= dayHours.close
}

// Helper: get total free solo spots for a building
export function getTotalFreeSoloSpots(building) {
  return building.soloSpaces.reduce((sum, s) => sum + s.freeSpots, 0)
}

// Helper: get total free group spots for a building
export function getTotalFreeGroupSpots(building) {
  return building.groupSpaces.reduce((sum, s) => sum + s.freeSpots, 0)
}

// Filter solo spaces in a building by preferences
export function filterSoloSpaces(building, filters) {
  // If date/time specified, check if building is open during that slot
  if (filters.date && (filters.startTime || filters.endTime)) {
    if (!isBuildingOpen(building, filters.date, filters.startTime, filters.endTime)) return []
  }

  return building.soloSpaces.filter((space) => {
    if (filters.spaceType && filters.spaceType !== 'Either Works' && space.spaceType !== filters.spaceType) return false
    if (filters.noiseLevel) {
      const levels = ['Silent', 'Quiet', 'Normal']
      const filterIdx = levels.indexOf(filters.noiseLevel)
      const spaceIdx = levels.indexOf(space.noiseLevel)
      // Space noise must be at or below the selected level
      if (spaceIdx > filterIdx) return false
    }
    if (filters.accessibleSeating && !space.accessibleSeating) return false
    if (filters.monitorAvailable && !space.monitorAvailable) return false
    if (filters.whiteChalkBoard && !space.whiteChalkBoard) return false
    if (filters.printersNearby && !space.printersNearby) return false
    if (filters.dimmableLighting && !space.dimmableLighting) return false
    if (filters.naturalLight && !space.naturalLight) return false
    if (filters.foodNearby && !space.foodNearby) return false
    if (filters.plugPoints && !space.plugPoints) return false
    return true
  })
}

// Filter group spaces in a building by preferences
export function filterGroupSpaces(building, filters) {
  // If date/time specified, check if building is open during that slot
  if (filters.date && (filters.startTime || filters.endTime)) {
    if (!isBuildingOpen(building, filters.date, filters.startTime, filters.endTime)) return []
  }

  return building.groupSpaces.filter((space) => {
    if (filters.spaceType && filters.spaceType !== 'Either Works' && space.spaceType !== filters.spaceType) return false
    if (filters.capacity && space.capacity < filters.capacity) return false
    if (filters.accessibleSeating && !space.accessibleSeating) return false
    if (filters.monitorAvailable && !space.monitorAvailable) return false
    if (filters.whiteChalkBoard && !space.whiteChalkBoard) return false
    if (filters.printersNearby && !space.printersNearby) return false
    if (filters.dimmableLighting && !space.dimmableLighting) return false
    if (filters.naturalLight && !space.naturalLight) return false
    if (filters.foodNearby && !space.foodNearby) return false
    if (filters.plugPoints && !space.plugPoints) return false
    return true
  })
}

// Get filtered free solo spots count for a building
export function getFilteredFreeSoloSpots(building, filters) {
  const filtered = filterSoloSpaces(building, filters)
  return filtered.reduce((sum, s) => sum + s.freeSpots, 0)
}

// Get filtered free group spots count for a building
export function getFilteredFreeGroupSpots(building, filters) {
  const filtered = filterGroupSpaces(building, filters)
  return filtered.reduce((sum, s) => sum + s.freeSpots, 0)
}
