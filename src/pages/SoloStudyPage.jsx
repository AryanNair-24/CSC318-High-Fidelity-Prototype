import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'

const NOISE_LEVELS = ['Silent', 'Quiet', 'Normal']

function SoloStudyPage({ onSubmit, existingFilters }) {
  const navigate = useNavigate()

  const [date, setDate] = useState(existingFilters?.date || '')
  const [time, setTime] = useState(existingFilters?.time || '')
  const [spaceType, setSpaceType] = useState(existingFilters?.spaceType || '')
  const [accessibleSeating, setAccessibleSeating] = useState(existingFilters?.accessibleSeating || false)
  const [monitorAvailable, setMonitorAvailable] = useState(existingFilters?.monitorAvailable || false)
  const [whiteChalkBoard, setWhiteChalkBoard] = useState(existingFilters?.whiteChalkBoard || false)
  const [printersNearby, setPrintersNearby] = useState(existingFilters?.printersNearby || false)
  const [dimmableLighting, setDimmableLighting] = useState(existingFilters?.dimmableLighting || false)
  const [naturalLight, setNaturalLight] = useState(existingFilters?.naturalLight || false)
  const [foodNearby, setFoodNearby] = useState(existingFilters?.foodNearby || false)
  const [plugPoints, setPlugPoints] = useState(existingFilters?.plugPoints || false)
  const [noiseLevel, setNoiseLevel] = useState(existingFilters?.noiseLevel || '')

  const handleSubmit = (e) => {
    e.preventDefault()
    onSubmit({
      date,
      time,
      spaceType,
      accessibleSeating,
      monitorAvailable,
      whiteChalkBoard,
      printersNearby,
      dimmableLighting,
      naturalLight,
      foodNearby,
      plugPoints,
      noiseLevel,
    })
    navigate('/')
  }

  const noiseLevelIdx = noiseLevel ? NOISE_LEVELS.indexOf(noiseLevel) : -1

  // Get today's date in YYYY-MM-DD format for min attribute
  const today = new Date().toISOString().split('T')[0]

  return (
    <div className="filter-page">
      {/* Header */}
      <header className="header">
        <div className="header-left">
          <Link to="/" className="back-link">
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <polyline points="15 18 9 12 15 6" />
            </svg>
            Back
          </Link>
          <h1 className="page-title">Solo Study Preferences</h1>
        </div>
      </header>

      {/* Filters Form */}
      <main className="filter-content">
        <form onSubmit={handleSubmit} className="filter-form">
          <p className="filter-subtitle">
            Customize your ideal solo study environment. Select the preferences
            that matter most to you.
          </p>

          {/* Date & Time */}
          <div className="filter-group">
            <label className="filter-label">
              <span className="filter-label-icon">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                  <line x1="16" y1="2" x2="16" y2="6" />
                  <line x1="8" y1="2" x2="8" y2="6" />
                  <line x1="3" y1="10" x2="21" y2="10" />
                </svg>
              </span>
              When do you plan to study?
            </label>
            <div className="datetime-row">
              <div className="datetime-field">
                <label className="datetime-sublabel">Date</label>
                <input
                  type="date"
                  className="filter-input"
                  value={date}
                  min={today}
                  onChange={(e) => setDate(e.target.value)}
                />
              </div>
              <div className="datetime-field">
                <label className="datetime-sublabel">Time</label>
                <input
                  type="time"
                  className="filter-input"
                  value={time}
                  onChange={(e) => setTime(e.target.value)}
                />
              </div>
              {(date || time) && (
                <button
                  type="button"
                  className="datetime-clear-btn"
                  onClick={() => { setDate(''); setTime('') }}
                >
                  Clear
                </button>
              )}
            </div>
            <p className="filter-hint">Only shows spaces open at the selected date and time.</p>
          </div>

          {/* Space Type */}
          <div className="filter-group">
            <label className="filter-label">
              <span className="filter-label-icon">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="4" y="2" width="16" height="20" rx="2" />
                  <path d="M9 22v-4h6v4" />
                  <path d="M8 6h.01" />
                  <path d="M16 6h.01" />
                  <path d="M12 6h.01" />
                  <path d="M12 10h.01" />
                  <path d="M12 14h.01" />
                  <path d="M16 10h.01" />
                  <path d="M16 14h.01" />
                  <path d="M8 10h.01" />
                  <path d="M8 14h.01" />
                </svg>
              </span>
              Space Type
            </label>
            <div className="radio-group">
              {['Room', 'Open Study Space', 'Either Works'].map((opt) => (
                <label
                  key={opt}
                  className={`radio-option ${spaceType === opt ? 'selected' : ''}`}
                  onClick={(e) => { e.preventDefault(); setSpaceType(spaceType === opt ? '' : opt) }}
                >
                  <input
                    type="radio"
                    name="spaceType"
                    value={opt}
                    checked={spaceType === opt}
                    onChange={() => {}}
                  />
                  <span className="radio-label">{opt}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Accessible Seating */}
          <div className="filter-group">
            <label className="checkbox-option">
              <input
                type="checkbox"
                checked={accessibleSeating}
                onChange={(e) => setAccessibleSeating(e.target.checked)}
              />
              <span className="checkbox-custom">
                {accessibleSeating && (
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                )}
              </span>
              <span className="checkbox-label">
                <span className="filter-label-icon">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="10" />
                    <circle cx="12" cy="7" r="1.5" fill="currentColor" stroke="none" />
                    <path d="M9 12h6" />
                    <path d="M12 12v5" />
                    <path d="M9 17l3-5 3 5" />
                  </svg>
                </span>
                Accessible seating
              </span>
            </label>
          </div>

          {/* Monitor Available */}
          <div className="filter-group">
            <label className="checkbox-option">
              <input
                type="checkbox"
                checked={monitorAvailable}
                onChange={(e) => setMonitorAvailable(e.target.checked)}
              />
              <span className="checkbox-custom">
                {monitorAvailable && (
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                )}
              </span>
              <span className="checkbox-label">
                <span className="filter-label-icon">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
                    <line x1="8" y1="21" x2="16" y2="21" />
                    <line x1="12" y1="17" x2="12" y2="21" />
                  </svg>
                </span>
                Monitor available
              </span>
            </label>
          </div>

          {/* White/Chalk Board */}
          <div className="filter-group">
            <label className="checkbox-option">
              <input
                type="checkbox"
                checked={whiteChalkBoard}
                onChange={(e) => setWhiteChalkBoard(e.target.checked)}
              />
              <span className="checkbox-custom">
                {whiteChalkBoard && (
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                )}
              </span>
              <span className="checkbox-label">
                <span className="filter-label-icon">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M2 3h20v14H2z" />
                    <line x1="8" y1="21" x2="16" y2="21" />
                    <line x1="12" y1="17" x2="12" y2="21" />
                  </svg>
                </span>
                White/chalk board
              </span>
            </label>
          </div>

          {/* Printers Nearby */}
          <div className="filter-group">
            <label className="checkbox-option">
              <input
                type="checkbox"
                checked={printersNearby}
                onChange={(e) => setPrintersNearby(e.target.checked)}
              />
              <span className="checkbox-custom">
                {printersNearby && (
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                )}
              </span>
              <span className="checkbox-label">
                <span className="filter-label-icon">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="6 9 6 2 18 2 18 9" />
                    <path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" />
                    <rect x="6" y="14" width="12" height="8" />
                  </svg>
                </span>
                Printers nearby
              </span>
            </label>
          </div>

          {/* Dimmable Lighting */}
          <div className="filter-group">
            <label className="checkbox-option">
              <input
                type="checkbox"
                checked={dimmableLighting}
                onChange={(e) => setDimmableLighting(e.target.checked)}
              />
              <span className="checkbox-custom">
                {dimmableLighting && (
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                )}
              </span>
              <span className="checkbox-label">
                <span className="filter-label-icon">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M9 18h6" />
                    <path d="M10 22h4" />
                    <path d="M12 2a7 7 0 0 0-4 12.7V17h8v-2.3A7 7 0 0 0 12 2z" />
                  </svg>
                </span>
                Dimmable lighting
              </span>
            </label>
          </div>

          {/* Natural Light */}
          <div className="filter-group">
            <label className="checkbox-option">
              <input
                type="checkbox"
                checked={naturalLight}
                onChange={(e) => setNaturalLight(e.target.checked)}
              />
              <span className="checkbox-custom">
                {naturalLight && (
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                )}
              </span>
              <span className="checkbox-label">
                <span className="filter-label-icon">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="5" />
                    <line x1="12" y1="1" x2="12" y2="3" />
                    <line x1="12" y1="21" x2="12" y2="23" />
                    <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
                    <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
                    <line x1="1" y1="12" x2="3" y2="12" />
                    <line x1="21" y1="12" x2="23" y2="12" />
                    <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
                    <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
                  </svg>
                </span>
                Natural light
              </span>
            </label>
          </div>

          {/* Food Available Nearby */}
          <div className="filter-group">
            <label className="checkbox-option">
              <input
                type="checkbox"
                checked={foodNearby}
                onChange={(e) => setFoodNearby(e.target.checked)}
              />
              <span className="checkbox-custom">
                {foodNearby && (
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                )}
              </span>
              <span className="checkbox-label">
                <span className="filter-label-icon">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M18 8h1a4 4 0 0 1 0 8h-1" />
                    <path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z" />
                    <line x1="6" y1="1" x2="6" y2="4" />
                    <line x1="10" y1="1" x2="10" y2="4" />
                    <line x1="14" y1="1" x2="14" y2="4" />
                  </svg>
                </span>
                Food available nearby
              </span>
            </label>
          </div>

          {/* Plug Points Available */}
          <div className="filter-group">
            <label className="checkbox-option">
              <input
                type="checkbox"
                checked={plugPoints}
                onChange={(e) => setPlugPoints(e.target.checked)}
              />
              <span className="checkbox-custom">
                {plugPoints && (
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                )}
              </span>
              <span className="checkbox-label">
                <span className="filter-label-icon">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
                  </svg>
                </span>
                Plug points available
              </span>
            </label>
          </div>

          {/* Noise Level Slider */}
          <div className="filter-group">
            <label className="filter-label">
              <span className="filter-label-icon">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
                  <line x1="23" y1="9" x2="17" y2="15" />
                  <line x1="17" y1="9" x2="23" y2="15" />
                </svg>
              </span>
              Noise Level
              {noiseLevel && (
                <button
                  type="button"
                  className="slider-reset-btn"
                  onClick={() => setNoiseLevel('')}
                >
                  Reset
                </button>
              )}
            </label>
            <div className="noise-slider-container">
              <input
                type="range"
                min="0"
                max="2"
                step="1"
                value={noiseLevelIdx >= 0 ? noiseLevelIdx : 0}
                className={`noise-slider ${noiseLevel ? 'active' : 'inactive'}`}
                onChange={(e) => setNoiseLevel(NOISE_LEVELS[parseInt(e.target.value)])}
              />
              <div className="noise-slider-labels">
                {NOISE_LEVELS.map((level) => (
                  <span
                    key={level}
                    className={`noise-slider-label ${noiseLevel === level ? 'active-label' : ''}`}
                    onClick={() => setNoiseLevel(noiseLevel === level ? '' : level)}
                  >
                    {level}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Submit Button */}
          <button type="submit" className="submit-btn">
            Submit Preferences
          </button>
        </form>
      </main>
    </div>
  )
}

export default SoloStudyPage
