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
              <span className="filter-label-icon">👥</span>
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
              <span className="filter-label-icon">📝</span>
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
              <span className="filter-label-icon">📽️</span>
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
              <span className="filter-label-icon">🔊</span>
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
              <span className="filter-label-icon">📅</span>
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
              <span className="filter-label-icon">🏛️</span>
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
              <span className="filter-label-icon">🕐</span>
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
                <span className="filter-label-icon">♿</span>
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
