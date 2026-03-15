import { useParams, Link } from 'react-router-dom'
import buildings from '../data/buildings'

const UOFT_LIBRARIES_URL = 'https://onesearch.library.utoronto.ca/study-spaces'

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
            </a>
            <a
              href={UOFT_LIBRARIES_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="uoft-libraries-link"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                <polyline points="15 3 21 3 21 9" />
                <line x1="10" y1="14" x2="21" y2="3" />
              </svg>
              View all UofT Libraries study spaces
            </a>
          </div>
        </div>

        {/* Solo Study Spaces */}
        {building.soloSpaces.length > 0 && (
          <section className="spaces-section">
            <h2 className="section-title solo-section-title">
              <span className="section-icon solo-section-icon">👤</span>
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
                    {space.outlets === 'Required' && <span className="space-tag">🔌 Outlets</span>}
                    {space.accessibility && <span className="space-tag">♿ Accessible</span>}
                  </div>
                  <div className="space-times">
                    <span className="time-label">Available:</span>
                    {space.timeOfDay.map((t) => (
                      <span key={t} className="time-chip">{t}</span>
                    ))}
                  </div>
                  <a
                    href={building.bookingUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="book-btn-inline"
                  >
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                      <line x1="16" y1="2" x2="16" y2="6" />
                      <line x1="8" y1="2" x2="8" y2="6" />
                      <line x1="3" y1="10" x2="21" y2="10" />
                    </svg>
                    Book via UofT Libraries
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                      <polyline points="15 3 21 3 21 9" />
                      <line x1="10" y1="14" x2="21" y2="3" />
                    </svg>
                  </a>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Group Study Spaces */}
        {building.groupSpaces.length > 0 && (
          <section className="spaces-section">
            <h2 className="section-title group-section-title">
              <span className="section-icon group-section-icon">👥</span>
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
                    {space.whiteboard === 'Required' && <span className="space-tag">📝 Whiteboard</span>}
                    {space.projector === 'Required' && <span className="space-tag">📽️ Projector</span>}
                    {space.accessibility && <span className="space-tag">♿ Accessible</span>}
                  </div>
                  <div className="space-times">
                    <span className="time-label">Available:</span>
                    {space.timeOfDay.map((t) => (
                      <span key={t} className="time-chip">{t}</span>
                    ))}
                  </div>
                  <a
                    href={building.bookingUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="book-btn-inline"
                  >
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                      <line x1="16" y1="2" x2="16" y2="6" />
                      <line x1="8" y1="2" x2="8" y2="6" />
                      <line x1="3" y1="10" x2="21" y2="10" />
                    </svg>
                    Book via UofT Libraries
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                      <polyline points="15 3 21 3 21 9" />
                      <line x1="10" y1="14" x2="21" y2="3" />
                    </svg>
                  </a>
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
