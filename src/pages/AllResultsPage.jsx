import { Link } from 'react-router-dom'
import buildings from '../data/buildings'
import { filterSoloSpaces, filterGroupSpaces } from '../data/buildings'

const UOFT_LIBRARIES_URL = 'https://onesearch.library.utoronto.ca/study-spaces'

function AllResultsPage({ soloFilters, groupFilters, soloSubmitted, groupSubmitted }) {
  // Gather all matching results across buildings
  const results = []

  buildings.forEach((building) => {
    // If solo filters are applied, find matching solo spaces
    if (soloSubmitted && soloFilters) {
      const matchingSolo = filterSoloSpaces(building, soloFilters)
      matchingSolo.forEach((space) => {
        results.push({
          ...space,
          buildingId: building.id,
          buildingName: building.name,
          buildingAddress: building.address,
          buildingBookingUrl: building.bookingUrl,
          type: 'solo',
        })
      })
    } else {
      building.soloSpaces.forEach((space) => {
        results.push({
          ...space,
          buildingId: building.id,
          buildingName: building.name,
          buildingAddress: building.address,
          buildingBookingUrl: building.bookingUrl,
          type: 'solo',
        })
      })
    }

    // If group filters are applied, find matching group spaces
    if (groupSubmitted && groupFilters) {
      const matchingGroup = filterGroupSpaces(building, groupFilters)
      matchingGroup.forEach((space) => {
        results.push({
          ...space,
          buildingId: building.id,
          buildingName: building.name,
          buildingAddress: building.address,
          buildingBookingUrl: building.bookingUrl,
          type: 'group',
        })
      })
    } else {
      building.groupSpaces.forEach((space) => {
        results.push({
          ...space,
          buildingId: building.id,
          buildingName: building.name,
          buildingAddress: building.address,
          buildingBookingUrl: building.bookingUrl,
          type: 'group',
        })
      })
    }
  })

  const soloResults = results.filter((r) => r.type === 'solo')
  const groupResults = results.filter((r) => r.type === 'group')
  const totalFreeSpots = results.reduce((sum, r) => sum + r.freeSpots, 0)

  return (
    <div className="filter-page">
      {/* Header */}
      <header className="header">
        <div className="header-left">
          <Link to="/" className="back-link">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="15 18 9 12 15 6" />
            </svg>
            Back to Map
          </Link>
          <h1 className="page-title">All Available Study Spaces</h1>
        </div>
      </header>

      <main className="building-detail-content">
        {/* Summary */}
        <div className="results-summary">
          <div className="summary-stat">
            <span className="summary-number">{results.length}</span>
            <span className="summary-label">Total Spaces</span>
          </div>
          <div className="summary-stat">
            <span className="summary-number">{totalFreeSpots}</span>
            <span className="summary-label">Free Spots</span>
          </div>
          <div className="summary-stat">
            <span className="summary-number solo-color">{soloResults.length}</span>
            <span className="summary-label">Solo Spaces</span>
          </div>
          <div className="summary-stat">
            <span className="summary-number group-color">{groupResults.length}</span>
            <span className="summary-label">Group Spaces</span>
          </div>
        </div>

        {(soloSubmitted || groupSubmitted) && (
          <div className="active-filters-banner">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3" />
            </svg>
            <span>
              Showing filtered results
              {soloSubmitted && ' for solo preferences'}
              {soloSubmitted && groupSubmitted && ' and'}
              {groupSubmitted && ' for group preferences'}
            </span>
          </div>
        )}

        {/* UofT Libraries Link */}
        <a
          href={UOFT_LIBRARIES_URL}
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
          <span>Book study spaces directly on the <strong>UofT Libraries</strong> website</span>
          <svg className="banner-external-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
            <polyline points="15 3 21 3 21 9" />
            <line x1="10" y1="14" x2="21" y2="3" />
          </svg>
        </a>

        {/* Solo Results */}
        {soloResults.length > 0 && (
          <section className="spaces-section">
            <h2 className="section-title solo-section-title">
              <span className="section-icon solo-section-icon">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                  <circle cx="12" cy="7" r="4" />
                </svg>
              </span>
              Solo Study Spaces
              <span className="section-count">
                {soloResults.reduce((s, r) => s + r.freeSpots, 0)} spots available
              </span>
            </h2>
            <div className="spaces-grid">
              {soloResults.map((space) => (
                <div key={space.id} className="space-card">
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
                    <div className="space-tags">
                      <span className="space-tag">{space.noiseLevel}</span>
                      <span className="space-tag">{space.seatingType}</span>
                      <span className="space-tag">{space.lighting}</span>
                      {space.accessibility && (
                        <span className="space-tag">
                          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                            <circle cx="12" cy="12" r="10" />
                            <circle cx="12" cy="7" r="1.5" fill="currentColor" stroke="none" />
                            <path d="M9 12h6" />
                            <path d="M12 12v5" />
                            <path d="M9 17l3-5 3 5" />
                          </svg>
                          Accessible
                        </span>
                      )}
                    </div>
                    <div className="space-times">
                      <span className="time-label">Available:</span>
                      {space.timeOfDay.map((t) => (
                        <span key={t} className="time-chip">{t}</span>
                      ))}
                    </div>
                  </Link>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Group Results */}
        {groupResults.length > 0 && (
          <section className="spaces-section">
            <h2 className="section-title group-section-title">
              <span className="section-icon group-section-icon">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                  <circle cx="9" cy="7" r="4" />
                  <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                  <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                </svg>
              </span>
              Group Study Spaces
              <span className="section-count">
                {groupResults.reduce((s, r) => s + r.freeSpots, 0)} spots available
              </span>
            </h2>
            <div className="spaces-grid">
              {groupResults.map((space) => (
                <div key={space.id} className="space-card">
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
                    <div className="space-tags">
                      <span className="space-tag">{space.groupSize}</span>
                      <span className="space-tag">{space.noiseLevel}</span>
                      <span className="space-tag">{space.booking}</span>
                      {space.whiteboard === 'Required' && (
                        <span className="space-tag">
                          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M2 3h20v14H2z" />
                            <line x1="8" y1="21" x2="16" y2="21" />
                            <line x1="12" y1="17" x2="12" y2="21" />
                          </svg>
                          Whiteboard
                        </span>
                      )}
                      {space.projector === 'Required' && (
                        <span className="space-tag">
                          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                            <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
                            <line x1="8" y1="21" x2="16" y2="21" />
                            <line x1="12" y1="17" x2="12" y2="21" />
                          </svg>
                          Projector
                        </span>
                      )}
                      {space.accessibility && (
                        <span className="space-tag">
                          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                            <circle cx="12" cy="12" r="10" />
                            <circle cx="12" cy="7" r="1.5" fill="currentColor" stroke="none" />
                            <path d="M9 12h6" />
                            <path d="M12 12v5" />
                            <path d="M9 17l3-5 3 5" />
                          </svg>
                          Accessible
                        </span>
                      )}
                    </div>
                    <div className="space-times">
                      <span className="time-label">Available:</span>
                      {space.timeOfDay.map((t) => (
                        <span key={t} className="time-chip">{t}</span>
                      ))}
                    </div>
                  </Link>
                </div>
              ))}
            </div>
          </section>
        )}

        {results.length === 0 && (
          <div className="no-results">
            <div className="no-results-icon">
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="11" cy="11" r="8" />
                <line x1="21" y1="21" x2="16.65" y2="16.65" />
              </svg>
            </div>
            <h3>No matching study spaces found</h3>
            <p>Try adjusting your filter preferences to see more results.</p>
            <Link to="/" className="no-results-link">Back to Map</Link>
          </div>
        )}
      </main>
    </div>
  )
}

export default AllResultsPage
