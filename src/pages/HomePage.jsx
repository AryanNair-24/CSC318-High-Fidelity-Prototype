import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useTheme } from '../context/ThemeContext'
import AuthModal from '../components/AuthModal'
import CampusMap from '../components/CampusMap'
import buildings from '../data/buildings'
import {
  getTotalFreeSoloSpots,
  getTotalFreeGroupSpots,
  getFilteredFreeSoloSpots,
  getFilteredFreeGroupSpots,
} from '../data/buildings'

function HomePage({ soloSubmitted, groupSubmitted, soloFilters, groupFilters, onLoginSuccess, onLogout }) {
  const { user, logout } = useAuth()
  const { theme, toggleTheme } = useTheme()
  const [showAuthModal, setShowAuthModal] = useState(false)

  const getFreeSpotsForBuilding = (building) => {
    const soloFree = soloSubmitted && soloFilters
      ? getFilteredFreeSoloSpots(building, soloFilters)
      : getTotalFreeSoloSpots(building)

    const groupFree = groupSubmitted && groupFilters
      ? getFilteredFreeGroupSpots(building, groupFilters)
      : getTotalFreeGroupSpots(building)

    return { soloFree, groupFree }
  }

  const handleLogout = () => {
    logout()
    onLogout()
  }

  return (
    <div className="home-page">
      {/* Auth Modal */}
      <AuthModal
        isOpen={showAuthModal}
        onClose={() => setShowAuthModal(false)}
        onLoginSuccess={onLoginSuccess}
      />

      {/* Header */}
      <header className="header">
        <div className="header-left">
          <h1 className="logo">
            <span className="logo-icon">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                <circle cx="12" cy="10" r="3" />
              </svg>
            </span>
            Study-O
          </h1>
        </div>
        <div className="header-right">
          <button
            className="theme-toggle-btn"
            onClick={toggleTheme}
            title={theme === 'light' ? 'Switch to Dark Mode' : 'Switch to Light Mode'}
          >
            {theme === 'light' ? (
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
              </svg>
            ) : (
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
            )}
          </button>
          {user ? (
            <div className="user-area">
              <div className="user-info">
                <div className="user-avatar">
                  {user.username.charAt(0).toUpperCase()}
                </div>
                <span className="user-name">{user.username}</span>
              </div>
              <button className="logout-btn" onClick={handleLogout}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                  <polyline points="16 17 21 12 16 7" />
                  <line x1="21" y1="12" x2="9" y2="12" />
                </svg>
                Log Out
              </button>
            </div>
          ) : (
            <button className="login-btn" onClick={() => setShowAuthModal(true)}>
              <svg
                className="login-icon"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                <circle cx="12" cy="7" r="4" />
              </svg>
              Log In / Sign Up
            </button>
          )}
        </div>
      </header>

      {/* Main Content */}
      <main className="main-content">
        {/* Saved Filters Banner (logged-in user) */}
        {user && (soloSubmitted || groupSubmitted) && (
          <div className="saved-filters-banner">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />
            </svg>
            <span>
              Your saved preferences have been loaded
              {soloSubmitted && ' (Solo'}
              {soloSubmitted && groupSubmitted && ' & '}
              {groupSubmitted && (soloSubmitted ? 'Group)' : '(Group)')}
              {soloSubmitted && !groupSubmitted && ')'}
            </span>
          </div>
        )}

        {/* Map Updated Banner (not logged in only) */}
        {!user && (soloSubmitted || groupSubmitted) && (
          <div className="map-updated-banner">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3" />
            </svg>
            <span>
              Map updated to show
              {soloSubmitted && ' solo'}
              {soloSubmitted && groupSubmitted && ' &'}
              {groupSubmitted && ' group'}
              {' '}study spaces matching your preferences.
              {!user && (
                <>
                  {' '}<button className="banner-login-link" onClick={() => setShowAuthModal(true)}>Log in / Sign up</button> to save your preferences.
                </>
              )}
            </span>
          </div>
        )}

        {/* Map Legend */}
        <div className="map-legend">
          <div className="legend-item">
            <span className="legend-dot solo-dot"></span>
            <span>Solo Study Space</span>
          </div>
          <div className="legend-item">
            <span className="legend-dot group-dot"></span>
            <span>Group Study Space</span>
          </div>
          <div className="legend-hint">
            Numbers indicate available free spots. Click a marker for details.
          </div>
        </div>

        {/* Interactive Map */}
        <CampusMap
          buildings={buildings}
          getFreeSpotsForBuilding={getFreeSpotsForBuilding}
        />

        {/* View All Results Button */}
        <Link to="/results" className="view-all-btn">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="8" y1="6" x2="21" y2="6" />
            <line x1="8" y1="12" x2="21" y2="12" />
            <line x1="8" y1="18" x2="21" y2="18" />
            <line x1="3" y1="6" x2="3.01" y2="6" />
            <line x1="3" y1="12" x2="3.01" y2="12" />
            <line x1="3" y1="18" x2="3.01" y2="18" />
          </svg>
          View All Results
        </Link>

        {/* Study Space Options */}
        <div className="options-container">
          <Link to="/solo-study" className="option-card solo-card">
            <div className="option-icon-wrapper solo-icon-bg">
              <svg
                className="option-icon"
                width="32"
                height="32"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                <circle cx="12" cy="7" r="4" />
              </svg>
            </div>
            <div className="option-text">
              <h2>{soloSubmitted ? 'Edit' : 'Choose'} a Solo Study Space</h2>
              <p>Find the perfect quiet spot for focused studying</p>
            </div>
            <svg
              className="option-arrow"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </Link>

          <Link to="/group-study" className="option-card group-card">
            <div className="option-icon-wrapper group-icon-bg">
              <svg
                className="option-icon"
                width="32"
                height="32"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                <circle cx="9" cy="7" r="4" />
                <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                <path d="M16 3.13a4 4 0 0 1 0 7.75" />
              </svg>
            </div>
            <div className="option-text">
              <h2>{groupSubmitted ? 'Edit' : 'Choose'} a Group Study Space</h2>
              <p>Discover collaborative spaces for your team</p>
            </div>
            <svg
              className="option-arrow"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </Link>
        </div>
      </main>
    </div>
  )
}

export default HomePage
