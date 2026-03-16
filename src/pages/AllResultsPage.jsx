import { useState } from 'react'
import { Link } from 'react-router-dom'
import buildings from '../data/buildings'
import { filterSoloSpaces, filterGroupSpaces } from '../data/buildings'

const SORT_OPTIONS = [
  { value: 'availability', label: 'Most Available' },
  { value: 'busyness', label: 'Least Busy' },
  { value: 'building', label: 'Building Name' },
]

const BUSYNESS_ORDER = { 'Usually Quiet': 0, 'Moderate': 1, 'Busy at Peak Hours': 2 }

function AllResultsPage({ soloFilters, groupFilters, soloSubmitted, groupSubmitted }) {
  const [sortBy, setSortBy] = useState('availability')

  // Build a flat list of all matching spaces
  const allSpaces = []

  buildings.forEach((building) => {
    const soloSpaces = soloSubmitted && soloFilters
      ? filterSoloSpaces(building, soloFilters)
      : building.soloSpaces
    const groupSpaces = groupSubmitted && groupFilters
      ? filterGroupSpaces(building, groupFilters)
      : building.groupSpaces

    soloSpaces.forEach((s) =>
      allSpaces.push({ ...s, buildingId: building.id, buildingName: building.name, hours: building.hours, type: 'solo' })
    )
    groupSpaces.forEach((s) =>
      allSpaces.push({ ...s, buildingId: building.id, buildingName: building.name, hours: building.hours, type: 'group' })
    )
  })

  // Sort spaces
  const sortedSpaces = [...allSpaces].sort((a, b) => {
    if (sortBy === 'availability') return b.freeSpots - a.freeSpots
    if (sortBy === 'busyness') return (BUSYNESS_ORDER[a.busyness] ?? 1) - (BUSYNESS_ORDER[b.busyness] ?? 1)
    if (sortBy === 'building') return a.buildingName.localeCompare(b.buildingName)
    return 0
  })

  const soloSpacesList = allSpaces.filter((s) => s.type === 'solo')
  const groupSpacesList = allSpaces.filter((s) => s.type === 'group')
  const soloFreeTotal = soloSpacesList.reduce((sum, s) => sum + s.freeSpots, 0)
  const groupFreeTotal = groupSpacesList.reduce((sum, s) => sum + s.freeSpots, 0)
  const totalFree = soloFreeTotal + groupFreeTotal
  const buildingCount = new Set(allSpaces.map((s) => s.buildingId)).size

  // Busyness badge helper
  const renderBusynessBadge = (busyness) => {
    let className = 'busyness-badge '
    if (busyness === 'Usually Quiet') className += 'busyness-quiet'
    else if (busyness === 'Moderate') className += 'busyness-moderate'
    else if (busyness === 'Busy at Peak Hours') className += 'busyness-busy'

    return (
      <span className={className}>
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
          <circle cx="9" cy="7" r="4" />
          <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
          <path d="M16 3.13a4 4 0 0 1 0 7.75" />
        </svg>
        {busyness}
      </span>
    )
  }

  // Access type badge helper
  const renderAccessBadge = (accessType) => {
    let className = 'access-badge '
    if (accessType === 'Open to All') className += 'access-open'
    else if (accessType === 'Bookable') className += 'access-bookable'
    else if (accessType === 'Requires Affiliation') className += 'access-restricted'

    let icon
    if (accessType === 'Open to All') {
      icon = <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /></svg>
    } else if (accessType === 'Bookable') {
      icon = <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2" /><line x1="16" y1="2" x2="16" y2="6" /><line x1="8" y1="2" x2="8" y2="6" /><line x1="3" y1="10" x2="21" y2="10" /></svg>
    } else {
      icon = <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2" /><path d="M7 11V7a5 5 0 0 1 10 0v4" /></svg>
    }

    return (
      <span className={className}>
        {icon}
        {accessType}
      </span>
    )
  }

  // Tag renderer
  const renderTag = (label, icon) => (
    <span className="space-tag">
      {icon}
      {label}
    </span>
  )

  return (
    <div className="filter-page">
      <header className="header">
        <div className="header-left">
          <Link to="/" className="back-link">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="15 18 9 12 15 6" />
            </svg>
            Back to Map
          </Link>
          <h1 className="page-title">All Study Spaces</h1>
        </div>
      </header>

      <main className="building-detail-content">
        {/* UofT Libraries Booking Banner */}
        <a
          href="https://onesearch.library.utoronto.ca/"
          target="_blank"
          rel="noopener noreferrer"
          className="uoft-libraries-banner"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
            <line x1="16" y1="2" x2="16" y2="6" />
            <line x1="8" y1="2" x2="8" y2="6" />
            <line x1="3" y1="10" x2="21" y2="10" />
          </svg>
          <span>Need to book a study room? Visit UofT Libraries for reservations.</span>
          <svg className="banner-external-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
            <polyline points="15 3 21 3 21 9" />
            <line x1="10" y1="14" x2="21" y2="3" />
          </svg>
        </a>

        {/* Active Filters Banner */}
        {(soloSubmitted || groupSubmitted) && (
          <div className="active-filters-banner">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3" />
            </svg>
            <span>
              Showing results filtered by{' '}
              {soloSubmitted && 'solo'}
              {soloSubmitted && groupSubmitted && ' & '}
              {groupSubmitted && 'group'}
              {' '}preferences
            </span>
          </div>
        )}

        {/* Summary Stats */}
        <div className="results-summary">
          <div className="summary-stat">
            <span className="summary-number">{buildingCount}</span>
            <span className="summary-label">Buildings</span>
          </div>
          <div className="summary-stat">
            <span className="summary-number">{totalFree}</span>
            <span className="summary-label">Available Spots</span>
          </div>
          <div className="summary-stat">
            <span className="summary-number solo-color">{soloFreeTotal}</span>
            <span className="summary-label">Solo Spots</span>
          </div>
          <div className="summary-stat">
            <span className="summary-number group-color">{groupFreeTotal}</span>
            <span className="summary-label">Group Spots</span>
          </div>
        </div>

        {/* Sort Controls */}
        <div className="sort-controls">
          <label className="sort-label">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="4" y1="6" x2="14" y2="6" />
              <line x1="4" y1="12" x2="18" y2="12" />
              <line x1="4" y1="18" x2="10" y2="18" />
            </svg>
            Sort by
          </label>
          <div className="sort-options">
            {SORT_OPTIONS.map((opt) => (
              <button
                key={opt.value}
                className={`sort-option ${sortBy === opt.value ? 'active' : ''}`}
                onClick={() => setSortBy(opt.value)}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {/* Results List */}
        {sortedSpaces.length > 0 ? (
          <div className="spaces-grid">
            {sortedSpaces.map((space) => (
              <div key={space.id} className={`space-card ${space.type === 'solo' ? 'space-card-solo' : 'space-card-group'}`}>
                <Link to={`/building/${space.buildingId}`} className="space-card-link-area">
                  <div className="space-card-header">
                    <h3 className="space-name">{space.name}</h3>
                    <span className={`free-badge ${space.freeSpots > 5 ? 'badge-green' : space.freeSpots > 2 ? 'badge-yellow' : 'badge-red'}`}>
                      {space.freeSpots} free
                    </span>
                  </div>
                  <div className="space-building-name">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                      <circle cx="12" cy="10" r="3" />
                    </svg>
                    {space.buildingName}
                  </div>
                  <div className="space-card-meta">
                    {renderBusynessBadge(space.busyness)}
                    {renderAccessBadge(space.accessType)}
                    <span className="space-hours-tag">
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <circle cx="12" cy="12" r="10" />
                        <polyline points="12 6 12 12 16 14" />
                      </svg>
                      {space.hours}
                    </span>
                  </div>
                  <div className="space-tags">
                    <span className={`space-tag ${space.type === 'solo' ? 'solo-type-tag' : 'group-type-tag'}`}>
                      {space.type === 'solo' ? 'Solo' : 'Group'}
                    </span>
                    <span className="space-tag">{space.spaceType}</span>
                    {space.type === 'solo' && <span className="space-tag">{space.noiseLevel}</span>}
                    {space.type === 'group' && <span className="space-tag">Capacity: {space.capacity}</span>}
                    {space.plugPoints && renderTag('Plug Points', <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" /></svg>)}
                    {space.naturalLight && renderTag('Natural Light', <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="5" /><line x1="12" y1="1" x2="12" y2="3" /><line x1="12" y1="21" x2="12" y2="23" /></svg>)}
                    {space.monitorAvailable && renderTag('Monitor', <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="3" width="20" height="14" rx="2" ry="2" /><line x1="8" y1="21" x2="16" y2="21" /><line x1="12" y1="17" x2="12" y2="21" /></svg>)}
                    {space.whiteChalkBoard && renderTag('Board', <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M2 3h20v14H2z" /><line x1="8" y1="21" x2="16" y2="21" /><line x1="12" y1="17" x2="12" y2="21" /></svg>)}
                    {space.foodNearby && renderTag('Food', <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M18 8h1a4 4 0 0 1 0 8h-1" /><path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z" /></svg>)}
                    {space.accessibleSeating && renderTag('Accessible', <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><circle cx="12" cy="7" r="1.5" fill="currentColor" stroke="none" /><path d="M9 12h6" /><path d="M12 12v5" /><path d="M9 17l3-5 3 5" /></svg>)}
                  </div>
                </Link>
              </div>
            ))}
          </div>
        ) : (
          <div className="no-results">
            <div className="no-results-icon">
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="11" cy="11" r="8" />
                <line x1="21" y1="21" x2="16.65" y2="16.65" />
                <line x1="8" y1="11" x2="14" y2="11" />
              </svg>
            </div>
            <h3>No matching spaces found</h3>
            <p>Try adjusting your filters or checking a different date/time to see more results.</p>
            <Link to="/" className="no-results-link">Back to Map</Link>
          </div>
        )}
      </main>
    </div>
  )
}

export default AllResultsPage
