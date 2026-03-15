// Study space data for U of T St. George campus buildings
// Each building has solo and group study spaces with detailed attributes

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
    bookingUrl: 'https://utoronto.libcal.com/reserve/robarts',
    soloSpaces: [
      {
        id: 'robarts-solo-1',
        name: 'Silent Study Hall (4th Floor)',
        noiseLevel: 'Silent',
        outlets: 'Required',
        lighting: 'Well-lit Indoors',
        seatingType: 'Desk & Chair',
        timeOfDay: ['Morning', 'Afternoon', 'Evening'],
        accessibility: true,
        capacity: 1,
        freeSpots: 12,
      },
      {
        id: 'robarts-solo-2',
        name: 'Reading Room (2nd Floor)',
        noiseLevel: 'Quiet',
        outlets: 'Preferred',
        lighting: 'Natural Light',
        seatingType: 'Desk & Chair',
        timeOfDay: ['Morning', 'Afternoon'],
        accessibility: true,
        capacity: 1,
        freeSpots: 8,
      },
      {
        id: 'robarts-solo-3',
        name: 'Cozy Nook (3rd Floor)',
        noiseLevel: 'Quiet',
        outlets: 'Not Important',
        lighting: 'Dim / Cozy',
        seatingType: 'Couch / Lounge',
        timeOfDay: ['Afternoon', 'Evening'],
        accessibility: false,
        capacity: 1,
        freeSpots: 4,
      },
    ],
    groupSpaces: [
      {
        id: 'robarts-group-1',
        name: 'Collaboration Pod A (1st Floor)',
        groupSize: '2-3 people',
        whiteboard: 'Required',
        projector: 'Not Important',
        noiseLevel: 'Quiet Discussion',
        booking: 'Bookable Room',
        timeOfDay: ['Morning', 'Afternoon', 'Evening'],
        accessibility: true,
        capacity: 4,
        freeSpots: 3,
      },
      {
        id: 'robarts-group-2',
        name: 'Group Study Room B (5th Floor)',
        groupSize: '4-6 people',
        whiteboard: 'Required',
        projector: 'Preferred',
        noiseLevel: 'Normal Conversation',
        booking: 'Bookable Room',
        timeOfDay: ['Morning', 'Afternoon', 'Evening'],
        accessibility: true,
        capacity: 6,
        freeSpots: 2,
      },
      {
        id: 'robarts-group-3',
        name: 'Large Seminar Room (6th Floor)',
        groupSize: '7-10 people',
        whiteboard: 'Required',
        projector: 'Required',
        noiseLevel: 'Normal Conversation',
        booking: 'Bookable Room',
        timeOfDay: ['Morning', 'Afternoon'],
        accessibility: true,
        capacity: 10,
        freeSpots: 1,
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
    bookingUrl: 'https://utoronto.libcal.com/reserve/gerstein',
    soloSpaces: [
      {
        id: 'gerstein-solo-1',
        name: 'Quiet Study Zone (2nd Floor)',
        noiseLevel: 'Quiet',
        outlets: 'Required',
        lighting: 'Well-lit Indoors',
        seatingType: 'Desk & Chair',
        timeOfDay: ['Morning', 'Afternoon', 'Evening'],
        accessibility: true,
        capacity: 1,
        freeSpots: 15,
      },
      {
        id: 'gerstein-solo-2',
        name: 'Window Study Carrels (3rd Floor)',
        noiseLevel: 'Silent',
        outlets: 'Preferred',
        lighting: 'Natural Light',
        seatingType: 'Desk & Chair',
        timeOfDay: ['Morning', 'Afternoon'],
        accessibility: true,
        capacity: 1,
        freeSpots: 6,
      },
    ],
    groupSpaces: [
      {
        id: 'gerstein-group-1',
        name: 'Study Room 201',
        groupSize: '2-3 people',
        whiteboard: 'Preferred',
        projector: 'Not Important',
        noiseLevel: 'Quiet Discussion',
        booking: 'Bookable Room',
        timeOfDay: ['Morning', 'Afternoon', 'Evening'],
        accessibility: true,
        capacity: 4,
        freeSpots: 2,
      },
      {
        id: 'gerstein-group-2',
        name: 'Collaborative Learning Space (1st Floor)',
        groupSize: '4-6 people',
        whiteboard: 'Required',
        projector: 'Preferred',
        noiseLevel: 'Normal Conversation',
        booking: 'Drop-in / Open Space',
        timeOfDay: ['Afternoon', 'Evening'],
        accessibility: true,
        capacity: 8,
        freeSpots: 5,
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
    bookingUrl: 'https://utoronto.libcal.com/reserve/bahen',
    soloSpaces: [
      {
        id: 'bahen-solo-1',
        name: 'Atrium Study Tables (1st Floor)',
        noiseLevel: 'Moderate',
        outlets: 'Required',
        lighting: 'Natural Light',
        seatingType: 'Desk & Chair',
        timeOfDay: ['Morning', 'Afternoon', 'Evening'],
        accessibility: true,
        capacity: 1,
        freeSpots: 10,
      },
      {
        id: 'bahen-solo-2',
        name: 'Upper Floor Study Desks (3rd Floor)',
        noiseLevel: 'Quiet',
        outlets: 'Required',
        lighting: 'Well-lit Indoors',
        seatingType: 'Desk & Chair',
        timeOfDay: ['Morning', 'Afternoon', 'Evening', 'Late Night'],
        accessibility: true,
        capacity: 1,
        freeSpots: 7,
      },
    ],
    groupSpaces: [
      {
        id: 'bahen-group-1',
        name: 'Tutorial Room BA2135',
        groupSize: '4-6 people',
        whiteboard: 'Required',
        projector: 'Required',
        noiseLevel: 'Normal Conversation',
        booking: 'Bookable Room',
        timeOfDay: ['Morning', 'Afternoon', 'Evening'],
        accessibility: true,
        capacity: 6,
        freeSpots: 1,
      },
      {
        id: 'bahen-group-2',
        name: 'Open Collaboration Space (2nd Floor)',
        groupSize: '2-3 people',
        whiteboard: 'Not Important',
        projector: 'Not Important',
        noiseLevel: 'Normal Conversation',
        booking: 'Drop-in / Open Space',
        timeOfDay: ['Morning', 'Afternoon', 'Evening', 'Late Night'],
        accessibility: true,
        capacity: 4,
        freeSpots: 4,
      },
      {
        id: 'bahen-group-3',
        name: 'Large Project Room BA3000',
        groupSize: '7-10 people',
        whiteboard: 'Required',
        projector: 'Required',
        noiseLevel: 'Loud / Presentations',
        booking: 'Bookable Room',
        timeOfDay: ['Morning', 'Afternoon'],
        accessibility: true,
        capacity: 12,
        freeSpots: 1,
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
    bookingUrl: 'https://utoronto.libcal.com/reserve/myhal',
    soloSpaces: [
      {
        id: 'myhal-solo-1',
        name: 'Standing Desk Area (2nd Floor)',
        noiseLevel: 'Moderate',
        outlets: 'Required',
        lighting: 'Natural Light',
        seatingType: 'Standing Desk',
        timeOfDay: ['Morning', 'Afternoon'],
        accessibility: true,
        capacity: 1,
        freeSpots: 5,
      },
      {
        id: 'myhal-solo-2',
        name: 'Quiet Study Lounge (5th Floor)',
        noiseLevel: 'Quiet',
        outlets: 'Preferred',
        lighting: 'Well-lit Indoors',
        seatingType: 'Couch / Lounge',
        timeOfDay: ['Afternoon', 'Evening'],
        accessibility: true,
        capacity: 1,
        freeSpots: 3,
      },
    ],
    groupSpaces: [
      {
        id: 'myhal-group-1',
        name: 'Innovation Studio (3rd Floor)',
        groupSize: '4-6 people',
        whiteboard: 'Required',
        projector: 'Required',
        noiseLevel: 'Normal Conversation',
        booking: 'Bookable Room',
        timeOfDay: ['Morning', 'Afternoon', 'Evening'],
        accessibility: true,
        capacity: 8,
        freeSpots: 2,
      },
      {
        id: 'myhal-group-2',
        name: 'Open Collaboration Tables (1st Floor)',
        groupSize: '2-3 people',
        whiteboard: 'Not Important',
        projector: 'Not Important',
        noiseLevel: 'Normal Conversation',
        booking: 'Drop-in / Open Space',
        timeOfDay: ['Morning', 'Afternoon', 'Evening'],
        accessibility: true,
        capacity: 4,
        freeSpots: 6,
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
    bookingUrl: 'https://utoronto.libcal.com/reserve/sidneysmith',
    soloSpaces: [
      {
        id: 'ss-solo-1',
        name: 'Lobby Study Area (1st Floor)',
        noiseLevel: 'Moderate',
        outlets: 'Preferred',
        lighting: 'Well-lit Indoors',
        seatingType: 'Desk & Chair',
        timeOfDay: ['Morning', 'Afternoon'],
        accessibility: true,
        capacity: 1,
        freeSpots: 9,
      },
      {
        id: 'ss-solo-2',
        name: 'Upper Hallway Desks (2nd Floor)',
        noiseLevel: 'Quiet',
        outlets: 'Not Important',
        lighting: 'Well-lit Indoors',
        seatingType: 'Desk & Chair',
        timeOfDay: ['Morning', 'Afternoon', 'Evening'],
        accessibility: false,
        capacity: 1,
        freeSpots: 5,
      },
    ],
    groupSpaces: [
      {
        id: 'ss-group-1',
        name: 'Student Lounge (Basement)',
        groupSize: '4-6 people',
        whiteboard: 'Preferred',
        projector: 'Not Important',
        noiseLevel: 'Normal Conversation',
        booking: 'Drop-in / Open Space',
        timeOfDay: ['Morning', 'Afternoon'],
        accessibility: false,
        capacity: 6,
        freeSpots: 3,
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
    bookingUrl: 'https://utoronto.libcal.com/reserve/harthouse',
    soloSpaces: [
      {
        id: 'hh-solo-1',
        name: 'Reading Room',
        noiseLevel: 'Silent',
        outlets: 'Not Important',
        lighting: 'Dim / Cozy',
        seatingType: 'Couch / Lounge',
        timeOfDay: ['Morning', 'Afternoon', 'Evening'],
        accessibility: true,
        capacity: 1,
        freeSpots: 6,
      },
      {
        id: 'hh-solo-2',
        name: 'East Common Room',
        noiseLevel: 'Quiet',
        outlets: 'Preferred',
        lighting: 'Natural Light',
        seatingType: 'Desk & Chair',
        timeOfDay: ['Morning', 'Afternoon'],
        accessibility: true,
        capacity: 1,
        freeSpots: 4,
      },
    ],
    groupSpaces: [
      {
        id: 'hh-group-1',
        name: 'Meeting Room (2nd Floor)',
        groupSize: '4-6 people',
        whiteboard: 'Preferred',
        projector: 'Preferred',
        noiseLevel: 'Normal Conversation',
        booking: 'Bookable Room',
        timeOfDay: ['Morning', 'Afternoon', 'Evening'],
        accessibility: true,
        capacity: 8,
        freeSpots: 2,
      },
      {
        id: 'hh-group-2',
        name: 'Debates Room',
        groupSize: '7-10 people',
        whiteboard: 'Required',
        projector: 'Required',
        noiseLevel: 'Loud / Presentations',
        booking: 'Bookable Room',
        timeOfDay: ['Afternoon', 'Evening'],
        accessibility: true,
        capacity: 15,
        freeSpots: 1,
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
    bookingUrl: 'https://utoronto.libcal.com/reserve/graham',
    soloSpaces: [
      {
        id: 'graham-solo-1',
        name: 'Main Reading Area',
        noiseLevel: 'Silent',
        outlets: 'Preferred',
        lighting: 'Natural Light',
        seatingType: 'Desk & Chair',
        timeOfDay: ['Morning', 'Afternoon'],
        accessibility: true,
        capacity: 1,
        freeSpots: 8,
      },
    ],
    groupSpaces: [
      {
        id: 'graham-group-1',
        name: 'Small Group Table',
        groupSize: '2-3 people',
        whiteboard: 'Not Important',
        projector: 'Not Important',
        noiseLevel: 'Quiet Discussion',
        booking: 'Drop-in / Open Space',
        timeOfDay: ['Morning', 'Afternoon'],
        accessibility: true,
        capacity: 4,
        freeSpots: 2,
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
    bookingUrl: 'https://utoronto.libcal.com/reserve/kelly',
    soloSpaces: [
      {
        id: 'kelly-solo-1',
        name: 'Main Floor Study Desks',
        noiseLevel: 'Silent',
        outlets: 'Required',
        lighting: 'Well-lit Indoors',
        seatingType: 'Desk & Chair',
        timeOfDay: ['Morning', 'Afternoon', 'Evening'],
        accessibility: true,
        capacity: 1,
        freeSpots: 10,
      },
    ],
    groupSpaces: [
      {
        id: 'kelly-group-1',
        name: 'Quiet Group Study Corner',
        groupSize: '2-3 people',
        whiteboard: 'Not Important',
        projector: 'Not Important',
        noiseLevel: 'Quiet Discussion',
        booking: 'Drop-in / Open Space',
        timeOfDay: ['Morning', 'Afternoon', 'Evening'],
        accessibility: true,
        capacity: 3,
        freeSpots: 3,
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
    bookingUrl: 'https://utoronto.libcal.com/reserve/pratt',
    soloSpaces: [
      {
        id: 'ejp-solo-1',
        name: 'Upper Gallery Study Desks',
        noiseLevel: 'Quiet',
        outlets: 'Preferred',
        lighting: 'Dim / Cozy',
        seatingType: 'Desk & Chair',
        timeOfDay: ['Afternoon', 'Evening', 'Late Night'],
        accessibility: false,
        capacity: 1,
        freeSpots: 7,
      },
      {
        id: 'ejp-solo-2',
        name: 'Ground Floor Carrels',
        noiseLevel: 'Quiet',
        outlets: 'Required',
        lighting: 'Well-lit Indoors',
        seatingType: 'Desk & Chair',
        timeOfDay: ['Morning', 'Afternoon', 'Evening'],
        accessibility: true,
        capacity: 1,
        freeSpots: 5,
      },
    ],
    groupSpaces: [
      {
        id: 'ejp-group-1',
        name: 'Study Room A',
        groupSize: '2-3 people',
        whiteboard: 'Preferred',
        projector: 'Not Important',
        noiseLevel: 'Quiet Discussion',
        booking: 'Bookable Room',
        timeOfDay: ['Morning', 'Afternoon', 'Evening'],
        accessibility: true,
        capacity: 4,
        freeSpots: 2,
      },
      {
        id: 'ejp-group-2',
        name: 'Seminar Room',
        groupSize: '10+ people',
        whiteboard: 'Required',
        projector: 'Required',
        noiseLevel: 'Loud / Presentations',
        booking: 'Bookable Room',
        timeOfDay: ['Morning', 'Afternoon'],
        accessibility: true,
        capacity: 20,
        freeSpots: 1,
      },
    ],
  },
]

export default buildings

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
  return building.soloSpaces.filter((space) => {
    if (filters.noiseLevel && filters.noiseLevel !== 'No Preference' && space.noiseLevel !== filters.noiseLevel) return false
    if (filters.outlets && filters.outlets !== 'Not Important' && space.outlets !== filters.outlets && filters.outlets !== 'No Preference') {
      // "Required" should match "Required", "Preferred" should match "Preferred" or "Required"
      if (filters.outlets === 'Required' && space.outlets !== 'Required') return false
      if (filters.outlets === 'Preferred' && space.outlets === 'Not Important') return false
    }
    if (filters.lighting && filters.lighting !== 'No Preference' && space.lighting !== filters.lighting) return false
    if (filters.seatingType && filters.seatingType !== 'No Preference' && space.seatingType !== filters.seatingType) return false
    if (filters.building && space.id.split('-')[0] !== filters.building && !building.id.includes(filters.building)) {
      return false
    }
    if (filters.timeOfDay && !space.timeOfDay.includes(filters.timeOfDay)) return false
    if (filters.accessibility && !space.accessibility) return false
    return true
  })
}

// Filter group spaces in a building by preferences
export function filterGroupSpaces(building, filters) {
  return building.groupSpaces.filter((space) => {
    if (filters.groupSize && space.groupSize !== filters.groupSize) return false
    if (filters.whiteboard && filters.whiteboard !== 'Not Important' && space.whiteboard !== filters.whiteboard) {
      if (filters.whiteboard === 'Required' && space.whiteboard !== 'Required') return false
      if (filters.whiteboard === 'Preferred' && space.whiteboard === 'Not Important') return false
    }
    if (filters.projector && filters.projector !== 'Not Important' && space.projector !== filters.projector) {
      if (filters.projector === 'Required' && space.projector !== 'Required') return false
      if (filters.projector === 'Preferred' && space.projector === 'Not Important') return false
    }
    if (filters.noiseLevel && filters.noiseLevel !== 'No Preference' && space.noiseLevel !== filters.noiseLevel) return false
    if (filters.booking && filters.booking !== 'No Preference' && space.booking !== filters.booking) return false
    if (filters.building && !building.id.includes(filters.building)) return false
    if (filters.timeOfDay && !space.timeOfDay.includes(filters.timeOfDay)) return false
    if (filters.accessibility && !space.accessibility) return false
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

