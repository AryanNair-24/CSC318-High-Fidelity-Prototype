import { useParams, Link } from 'react-router-dom'
import buildings from '../data/buildings'


function BuildingDetailPage({ soloFilters, groupFilters }) {
  const { buildingId } = useParams()
  const building = buildings.find((b) => b.id === buildingId)

  if (!building) {
    return (
      <div className="filter-page">
        <header className="header">
          <div className="header-left">
            <Link to="/" className="back-link">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="15 18 9 12 15 6" />
              </svg>
              Back
            </Link>
            <h1 className="page-title">Building Not Found</h1>
          </div>
        </header>
        <main className="filter-content">
          <p>The building you are looking for does not exist.</p>
        </main>
      </div>
    )
  }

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
          <h1 className="page-title">{building.name}</h1>
        </div>
      </header>

      <main className="building-detail-content">
        {/* Building Info */}
        <div className="building-info-card">
          <div className="building-meta">
            <div className="meta-item">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                <circle cx="12" cy="10" r="3" />
              </svg>
              <span>{building.address}</span>
            </div>
            <div className="meta-item">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10" />
                <polyline points="12 6 12 12 16 14" />
              </svg>
              <span>{building.hours}</span>
            </div>
          </div>
          <p className="building-description">{building.description}</p>

          {/* Book a Space CTA */}
          <div className="booking-cta">
            <a
              href={building.bookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="book-space-btn"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                <line x1="16" y1="2" x2="16" y2="6" />
                <line x1="8" y1="2" x2="8" y2="6" />
                <line x1="3" y1="10" x2="21" y2="10" />
              </svg>
              Book a Space at {building.name}
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                <polyline points="15 3 21 3 21 9" />
                <line x1="10" y1="14" x2="21" y2="3" />
              </svg>
            </a>
          </div>
        </div>

        {/* Solo Study Spaces */}
        {building.soloSpaces.length > 0 && (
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
                {building.soloSpaces.reduce((s, sp) => s + sp.freeSpots, 0)} spots available
              </span>
            </h2>
            <div className="spaces-grid">
              {building.soloSpaces.map((space) => (
                <div key={space.id} className="space-card">
                  <div className="space-card-header">
                    <h3 className="space-name">{space.name}</h3>
                    <span className={`free-badge ${space.freeSpots > 5 ? 'badge-green' : space.freeSpots > 2 ? 'badge-yellow' : 'badge-red'}`}>
                      {space.freeSpots} free
                    </span>
                  </div>
                  <div className="space-tags">
                    <span className="space-tag">{space.noiseLevel}</span>
                    <span className="space-tag">{space.seatingType}</span>
                    <span className="space-tag">{space.lighting}</span>
                    {space.outlets === 'Required' && (
                      <span className="space-tag">
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                          <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
                        </svg>
                        Outlets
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
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Group Study Spaces */}
        {building.groupSpaces.length > 0 && (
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
                {building.groupSpaces.reduce((s, sp) => s + sp.freeSpots, 0)} spots available
              </span>
            </h2>
            <div className="spaces-grid">
              {building.groupSpaces.map((space) => (
                <div key={space.id} className="space-card">
                  <div className="space-card-header">
                    <h3 className="space-name">{space.name}</h3>
                    <span className={`free-badge ${space.freeSpots > 5 ? 'badge-green' : space.freeSpots > 2 ? 'badge-yellow' : 'badge-red'}`}>
                      {space.freeSpots} free
                    </span>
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
                </div>
              ))}
            </div>
          </section>
        )}
      </main>
    </div>
  )
}

export default BuildingDetailPage
