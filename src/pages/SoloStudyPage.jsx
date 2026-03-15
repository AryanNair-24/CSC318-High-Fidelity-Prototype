import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'

function SoloStudyPage({ onSubmit, existingFilters }) {
  const navigate = useNavigate()

  const [noiseLevel, setNoiseLevel] = useState(existingFilters?.noiseLevel || '')
  const [outlets, setOutlets] = useState(existingFilters?.outlets || '')
  const [lighting, setLighting] = useState(existingFilters?.lighting || '')
  const [seatingType, setSeatingType] = useState(existingFilters?.seatingType || '')
  const [building, setBuilding] = useState(existingFilters?.building || '')
  const [accessibility, setAccessibility] = useState(existingFilters?.accessibility || false)
  const [timeOfDay, setTimeOfDay] = useState(existingFilters?.timeOfDay || '')

  const handleSubmit = (e) => {
    e.preventDefault()
    onSubmit({
      noiseLevel,
      outlets,
      lighting,
      seatingType,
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

          {/* Noise Level */}
          <div className="filter-group">
            <label className="filter-label">
              <span className="filter-label-icon">🔇</span>
              Noise Level
            </label>
            <div className="radio-group">
              {['Silent', 'Quiet', 'Moderate', 'No Preference'].map((opt) => (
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
              ))}
            </div>
          </div>

          {/* Outlet Availability */}
          <div className="filter-group">
            <label className="filter-label">
              <span className="filter-label-icon">🔌</span>
              Outlet Availability
            </label>
            <div className="radio-group">
              {['Required', 'Preferred', 'Not Important'].map((opt) => (
                <label
                  key={opt}
                  className={`radio-option ${outlets === opt ? 'selected' : ''}`}
                >
                  <input
                    type="radio"
                    name="outlets"
                    value={opt}
                    checked={outlets === opt}
                    onChange={(e) => setOutlets(e.target.value)}
                  />
                  <span className="radio-label">{opt}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Lighting */}
          <div className="filter-group">
            <label className="filter-label">
              <span className="filter-label-icon">💡</span>
              Lighting Preference
            </label>
            <div className="radio-group">
              {['Natural Light', 'Well-lit Indoors', 'Dim / Cozy', 'No Preference'].map(
                (opt) => (
                  <label
                    key={opt}
                    className={`radio-option ${lighting === opt ? 'selected' : ''}`}
                  >
                    <input
                      type="radio"
                      name="lighting"
                      value={opt}
                      checked={lighting === opt}
                      onChange={(e) => setLighting(e.target.value)}
                    />
                    <span className="radio-label">{opt}</span>
                  </label>
                )
              )}
            </div>
          </div>

          {/* Seating Type */}
          <div className="filter-group">
            <label className="filter-label">
              <span className="filter-label-icon">🪑</span>
              Seating Type
            </label>
            <div className="radio-group">
              {['Desk & Chair', 'Couch / Lounge', 'Standing Desk', 'No Preference'].map(
                (opt) => (
                  <label
                    key={opt}
                    className={`radio-option ${seatingType === opt ? 'selected' : ''}`}
                  >
                    <input
                      type="radio"
                      name="seatingType"
                      value={opt}
                      checked={seatingType === opt}
                      onChange={(e) => setSeatingType(e.target.value)}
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

export default SoloStudyPage
