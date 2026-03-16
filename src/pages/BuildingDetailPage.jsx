import { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import buildings from '../data/buildings'


function BuildingDetailPage({ soloFilters, groupFilters }) {
  const { buildingId } = useParams()
  const building = buildings.find((b) => b.id === buildingId)
  const [shareToast, setShareToast] = useState(false)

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

  // Share handler
  const handleShare = async () => {
    const shareUrl = window.location.href
    const shareData = {
      title: `${building.name} — UofT Study Finder`,
      text: `Check out study spaces at ${building.name}!`,
      url: shareUrl,
    }

    try {
      if (navigator.share) {
        await navigator.share(shareData)
      } else {
        await navigator.clipboard.writeText(shareUrl)
        setShareToast(true)
        setTimeout(() => setShareToast(false), 2500)
      }
    } catch {
      // User cancelled share or clipboard failed — do nothing
    }
  }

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

  // Tag renderer for attribute pills
  const renderTag = (label, icon) => (
    <span className="space-tag">
      {icon}
      {label}
    </span>
  )

  // Helper to render boolean attribute tags for solo spaces
  const renderSoloTags = (space) => (
    <div className="space-tags">
      <span className="space-tag solo-type-tag">{space.spaceType}</span>
      <span className="space-tag">{space.noiseLevel}</span>
      {space.plugPoints && renderTag('Plug Points', <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" /></svg>)}
      {space.naturalLight && renderTag('Natural Light', <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="5" /><line x1="12" y1="1" x2="12" y2="3" /><line x1="12" y1="21" x2="12" y2="23" /></svg>)}
      {space.dimmableLighting && renderTag('Dimmable', <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M9 18h6" /><path d="M10 22h4" /><path d="M12 2a7 7 0 0 0-4 12.7V17h8v-2.3A7 7 0 0 0 12 2z" /></svg>)}
      {space.monitorAvailable && renderTag('Monitor', <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="3" width="20" height="14" rx="2" ry="2" /><line x1="8" y1="21" x2="16" y2="21" /><line x1="12" y1="17" x2="12" y2="21" /></svg>)}
      {space.whiteChalkBoard && renderTag('Board', <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M2 3h20v14H2z" /><line x1="8" y1="21" x2="16" y2="21" /><line x1="12" y1="17" x2="12" y2="21" /></svg>)}
      {space.printersNearby && renderTag('Printer', <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="6 9 6 2 18 2 18 9" /><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" /><rect x="6" y="14" width="12" height="8" /></svg>)}
      {space.foodNearby && renderTag('Food', <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M18 8h1a4 4 0 0 1 0 8h-1" /><path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z" /></svg>)}
      {space.accessibleSeating && renderTag('Accessible', <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><circle cx="12" cy="7" r="1.5" fill="currentColor" stroke="none" /><path d="M9 12h6" /><path d="M12 12v5" /><path d="M9 17l3-5 3 5" /></svg>)}
    </div>
  )

  // Helper to render boolean attribute tags for group spaces
  const renderGroupTags = (space) => (
    <div className="space-tags">
      <span className="space-tag group-type-tag">{space.spaceType}</span>
      <span className="space-tag">Capacity: {space.capacity}</span>
      {space.plugPoints && renderTag('Plug Points', <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" /></svg>)}
      {space.naturalLight && renderTag('Natural Light', <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="5" /><line x1="12" y1="1" x2="12" y2="3" /><line x1="12" y1="21" x2="12" y2="23" /></svg>)}
      {space.dimmableLighting && renderTag('Dimmable', <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M9 18h6" /><path d="M10 22h4" /><path d="M12 2a7 7 0 0 0-4 12.7V17h8v-2.3A7 7 0 0 0 12 2z" /></svg>)}
      {space.monitorAvailable && renderTag('Monitor', <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="3" width="20" height="14" rx="2" ry="2" /><line x1="8" y1="21" x2="16" y2="21" /><line x1="12" y1="17" x2="12" y2="21" /></svg>)}
      {space.whiteChalkBoard && renderTag('Board', <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M2 3h20v14H2z" /><line x1="8" y1="21" x2="16" y2="21" /><line x1="12" y1="17" x2="12" y2="21" /></svg>)}
      {space.printersNearby && renderTag('Printer', <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="6 9 6 2 18 2 18 9" /><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" /><rect x="6" y="14" width="12" height="8" /></svg>)}
      {space.foodNearby && renderTag('Food', <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M18 8h1a4 4 0 0 1 0 8h-1" /><path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z" /></svg>)}
      {space.accessibleSeating && renderTag('Accessible', <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><circle cx="12" cy="7" r="1.5" fill="currentColor" stroke="none" /><path d="M9 12h6" /><path d="M12 12v5" /><path d="M9 17l3-5 3 5" /></svg>)}
    </div>
  )

  const totalSoloFree = building.soloSpaces.reduce((s, sp) => s + sp.freeSpots, 0)
  const totalGroupFree = building.groupSpaces.reduce((s, sp) => s + sp.freeSpots, 0)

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
        <div className="header-right">
          <button className="share-btn" onClick={handleShare}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="18" cy="5" r="3" />
              <circle cx="6" cy="12" r="3" />
              <circle cx="18" cy="19" r="3" />
              <line x1="8.59" y1="13.51" x2="15.42" y2="17.49" />
              <line x1="15.41" y1="6.51" x2="8.59" y2="10.49" />
            </svg>
            Share
          </button>
        </div>
      </header>

      {/* Share Toast */}
      {shareToast && (
        <div className="share-toast">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="20 6 9 17 4 12" />
          </svg>
          Link copied to clipboard — share it with friends!
        </div>
      )}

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

          {/* Quick availability summary */}
          <div className="building-availability-row">
            {building.soloSpaces.length > 0 && (
              <span className="avail-chip avail-solo">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" /></svg>
                {totalSoloFree} solo spots
              </span>
            )}
            {building.groupSpaces.length > 0 && (
              <span className="avail-chip avail-group">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" /></svg>
                {totalGroupFree} group spots
              </span>
            )}
          </div>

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
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                  <circle cx="12" cy="7" r="4" />
                </svg>
              </span>
              Solo Study Spaces
              <span className="section-count">
                {totalSoloFree} spots available
              </span>
            </h2>
            <div className="spaces-grid">
              {building.soloSpaces.map((space) => (
                <div key={space.id} className="space-card space-card-solo">
                  <div className="space-card-header">
                    <h3 className="space-name">{space.name}</h3>
                    <span className={`free-badge ${space.freeSpots > 5 ? 'badge-green' : space.freeSpots > 2 ? 'badge-yellow' : 'badge-red'}`}>
                      {space.freeSpots} free
                    </span>
                  </div>
                  <div className="space-card-meta">
                    {renderBusynessBadge(space.busyness)}
                    {renderAccessBadge(space.accessType)}
                  </div>
                  {renderSoloTags(space)}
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
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                  <circle cx="9" cy="7" r="4" />
                  <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                  <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                </svg>
              </span>
              Group Study Spaces
              <span className="section-count">
                {totalGroupFree} spots available
              </span>
            </h2>
            <div className="spaces-grid">
              {building.groupSpaces.map((space) => (
                <div key={space.id} className="space-card space-card-group">
                  <div className="space-card-header">
                    <h3 className="space-name">{space.name}</h3>
                    <span className={`free-badge ${space.freeSpots > 5 ? 'badge-green' : space.freeSpots > 2 ? 'badge-yellow' : 'badge-red'}`}>
                      {space.freeSpots} free
                    </span>
                  </div>
                  <div className="space-card-meta">
                    {renderBusynessBadge(space.busyness)}
                    {renderAccessBadge(space.accessType)}
                  </div>
                  {renderGroupTags(space)}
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
