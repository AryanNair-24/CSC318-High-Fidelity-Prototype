import { useState, useCallback, useEffect } from 'react'
import { Routes, Route } from 'react-router-dom'
import { AuthProvider, useAuth } from './context/AuthContext'
import { ThemeProvider } from './context/ThemeContext'
import HomePage from './pages/HomePage'
import SoloStudyPage from './pages/SoloStudyPage'
import GroupStudyPage from './pages/GroupStudyPage'
import BuildingDetailPage from './pages/BuildingDetailPage'
import AllResultsPage from './pages/AllResultsPage'
import './App.css'

function AppContent() {
  const { user, initialLoad, saveFilters, getSavedFilters } = useAuth()
  const [soloSubmitted, setSoloSubmitted] = useState(false)
  const [groupSubmitted, setGroupSubmitted] = useState(false)
  const [soloFilters, setSoloFilters] = useState(null)
  const [groupFilters, setGroupFilters] = useState(null)

  // When AuthContext finishes loading and a user is auto-logged-in, restore their saved filters
  useEffect(() => {
    if (!initialLoad && user) {
      const { soloFilters: savedSolo, groupFilters: savedGroup } = getSavedFilters()
      if (savedSolo) {
        setSoloFilters(savedSolo)
        setSoloSubmitted(true)
      }
      if (savedGroup) {
        setGroupFilters(savedGroup)
        setGroupSubmitted(true)
      }
    }
  }, [initialLoad, user])

  const handleSoloSubmit = (filters) => {
    setSoloFilters(filters)
    setSoloSubmitted(true)
    if (user) {
      saveFilters(filters, undefined)
    }
  }

  const handleGroupSubmit = (filters) => {
    setGroupFilters(filters)
    setGroupSubmitted(true)
    if (user) {
      saveFilters(undefined, filters)
    }
  }

  // Called when a user logs in via the modal — load their saved filters
  const handleLoginSuccess = useCallback((savedSolo, savedGroup) => {
    if (savedSolo) {
      setSoloFilters(savedSolo)
      setSoloSubmitted(true)
    }
    if (savedGroup) {
      setGroupFilters(savedGroup)
      setGroupSubmitted(true)
    }
  }, [])

  // Called when a user logs out — clear filters
  const handleLogout = useCallback(() => {
    setSoloFilters(null)
    setGroupFilters(null)
    setSoloSubmitted(false)
    setGroupSubmitted(false)
  }, [])

  return (
    <div className="app">
      <Routes>
        <Route
          path="/"
          element={
            <HomePage
              soloSubmitted={soloSubmitted}
              groupSubmitted={groupSubmitted}
              soloFilters={soloFilters}
              groupFilters={groupFilters}
              onLoginSuccess={handleLoginSuccess}
              onLogout={handleLogout}
            />
          }
        />
        <Route
          path="/solo-study"
          element={<SoloStudyPage onSubmit={handleSoloSubmit} existingFilters={soloFilters} />}
        />
        <Route
          path="/group-study"
          element={<GroupStudyPage onSubmit={handleGroupSubmit} existingFilters={groupFilters} />}
        />
        <Route
          path="/building/:buildingId"
          element={<BuildingDetailPage soloFilters={soloFilters} groupFilters={groupFilters} />}
        />
        <Route
          path="/results"
          element={
            <AllResultsPage
              soloFilters={soloFilters}
              groupFilters={groupFilters}
              soloSubmitted={soloSubmitted}
              groupSubmitted={groupSubmitted}
            />
          }
        />
      </Routes>
    </div>
  )
}

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <AppContent />
      </AuthProvider>
    </ThemeProvider>
  )
}

export default App
