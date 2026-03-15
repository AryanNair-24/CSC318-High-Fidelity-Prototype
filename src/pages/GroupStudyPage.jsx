import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'

function GroupStudyPage({ onSubmit, existingFilters }) {
  const navigate = useNavigate()

  const [groupSize, setGroupSize] = useState(existingFilters?.groupSize || '')
  const [whiteboard, setWhiteboard] = useState(existingFilters?.whiteboard || '')
  const [projector, setProjector] = useState(existingFilters?.projector || '')
  const [noiseLevel, setNoiseLevel] = useState(existingFilters?.noiseLevel || '')
  const [booking, setBooking] = useState(existingFilters?.booking || '')
  const [building, setBuilding] = useState(existingFilters?.building || '')
  const [accessibility, setAccessibility] = useState(existingFilters?.accessibility || false)
  const [timeOfDay, setTimeOfDay] = useState(existingFilters?.timeOfDay || '')

  const handleSubmit = (e) => {
    e.preventDefault()
    onSubmit({
      groupSize,
      whiteboard,
      projector,
      noiseLevel,
      booking,
      building,
      accessibility,
      timeOfDay,
    })
    navigate('/')
  }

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
          <h1 className="page-title">Group Study Preferences</h1>
        </div>
      </header>

      {/* Filters Form */}
      <main className="filter-content">
        <form onSubmit={handleSubmit} className="filter-form">
          <p className="filter-subtitle">
            Set up the perfect collaborative study environment for your group.
            Select the preferences that match your needs.
          </p>

          {/* Group Size */}
          <div className="filter-group">
            <label className="filter-label">
              <span className="filter-label-icon">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                  <circle cx="9" cy="7" r="4" />
                  <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                  <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                </svg>
              </span>
              Group Size
            </label>
            <div className="radio-group">
              {['2-3 people', '4-6 people', '7-10 people', '10+ people'].map(
                (opt) => (
                  <label
                    key={opt}
                    className={`radio-option ${groupSize === opt ? 'selected' : ''}`}
                  >
                    <input
                      type="radio"
                      name="groupSize"
                      value={opt}
                      checked={groupSize === opt}
                      onChange={(e) => setGroupSize(e.target.value)}
                    />
                    <span className="radio-label">{opt}</span>
                  </label>
                )
              )}
            </div>
          </div>

          {/* Whiteboard */}
          <div className="filter-group">
            <label className="filter-label">
              <span className="filter-label-icon">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M2 3h20v14H2z" />
                  <line x1="8" y1="21" x2="16" y2="21" />
                  <line x1="12" y1="17" x2="12" y2="21" />
                </svg>
              </span>
              Whiteboard Availability
            </label>
            <div className="radio-group">
              {['Required', 'Preferred', 'Not Important'].map((opt) => (
                <label
                  key={opt}
                  className={`radio-option ${whiteboard === opt ? 'selected' : ''}`}
                >
                  <input
                    type="radio"
                    name="whiteboard"
                    value={opt}
                    checked={whiteboard === opt}
                    onChange={(e) => setWhiteboard(e.target.value)}
                  />
                  <span className="radio-label">{opt}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Projector / Screen */}
          <div className="filter-group">
            <label className="filter-label">
              <span className="filter-label-icon">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
                  <line x1="8" y1="21" x2="16" y2="21" />
                  <line x1="12" y1="17" x2="12" y2="21" />
                </svg>
              </span>
              Projector / Display Screen
            </label>
            <div className="radio-group">
              {['Required', 'Preferred', 'Not Important'].map((opt) => (
                <label
                  key={opt}
                  className={`radio-option ${projector === opt ? 'selected' : ''}`}
                >
                  <input
                    type="radio"
                    name="projector"
                    value={opt}
                    checked={projector === opt}
                    onChange={(e) => setProjector(e.target.value)}
                  />
                  <span className="radio-label">{opt}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Noise Level */}
          <div className="filter-group">
            <label className="filter-label">
              <span className="filter-label-icon">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
                  <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
                  <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
                </svg>
              </span>
              Noise Tolerance
            </label>
            <div className="radio-group">
              {['Quiet Discussion', 'Normal Conversation', 'Loud / Presentations', 'No Preference'].map(
                (opt) => (
                  <label
                    key={opt}
                    className={`radio-option ${noiseLevel === opt ? 'selected' : ''}`}
                  >
                    <input
                      type="radio"
                      name="noiseLevel"
                      value={opt}
                      checked={noiseLevel === opt}
                      onChange={(e) => setNoiseLevel(e.target.value)}
                    />
                    <span className="radio-label">{opt}</span>
                  </label>
                )
              )}
            </div>
          </div>

          {/* Booking Required */}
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
              Room Booking
            </label>
            <div className="radio-group">
              {['Bookable Room', 'Drop-in / Open Space', 'No Preference'].map(
                (opt) => (
                  <label
                    key={opt}
                    className={`radio-option ${booking === opt ? 'selected' : ''}`}
                  >
                    <input
                      type="radio"
                      name="booking"
                      value={opt}
                      checked={booking === opt}
                      onChange={(e) => setBooking(e.target.value)}
                    />
                    <span className="radio-label">{opt}</span>
                  </label>
                )
              )}
            </div>
          </div>

          {/* Preferred Building */}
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
              Preferred Building
            </label>
            <div className="select-wrapper">
              <select
                className="filter-select"
                value={building}
                onChange={(e) => setBuilding(e.target.value)}
              >
                <option value="">Any Building</option>
                <option value="robarts">Robarts Library</option>
                <option value="gerstein">Gerstein Science Information Centre</option>
                <option value="bahen">Bahen Centre for Information Technology</option>
                <option value="myhal">Myhal Centre</option>
                <option value="sidney-smith">Sidney Smith Hall</option>
                <option value="hart-house">Hart House</option>
                <option value="graham">Graham Library</option>
                <option value="kelly">Kelly Library</option>
                <option value="ej-pratt">E.J. Pratt Library</option>
              </select>
              <svg
                className="select-arrow"
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <polyline points="6 9 12 15 18 9" />
              </svg>
            </div>
          </div>

          {/* Time of Day */}
          <div className="filter-group">
            <label className="filter-label">
              <span className="filter-label-icon">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10" />
                  <polyline points="12 6 12 12 16 14" />
                </svg>
              </span>
              Preferred Time of Day
            </label>
            <div className="radio-group">
              {['Morning', 'Afternoon', 'Evening', 'Late Night'].map((opt) => (
                <label
                  key={opt}
                  className={`radio-option ${timeOfDay === opt ? 'selected' : ''}`}
                >
                  <input
                    type="radio"
                    name="timeOfDay"
                    value={opt}
                    checked={timeOfDay === opt}
                    onChange={(e) => setTimeOfDay(e.target.value)}
                  />
                  <span className="radio-label">{opt}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Accessibility */}
          <div className="filter-group">
            <label className="checkbox-option">
              <input
                type="checkbox"
                checked={accessibility}
                onChange={(e) => setAccessibility(e.target.checked)}
              />
              <span className="checkbox-custom">
                {accessibility && (
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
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
                Wheelchair accessible space required
              </span>
            </label>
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

export default GroupStudyPage
