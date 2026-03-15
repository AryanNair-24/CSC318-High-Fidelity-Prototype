import { createContext, useContext, useState, useEffect } from 'react'

const AuthContext = createContext(null)

// Helper to get users from localStorage
function getStoredUsers() {
  try {
    const users = localStorage.getItem('uoft_study_users')
    return users ? JSON.parse(users) : {}
  } catch {
    return {}
  }
}

// Helper to save users to localStorage
function saveStoredUsers(users) {
  localStorage.setItem('uoft_study_users', JSON.stringify(users))
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [initialLoad, setInitialLoad] = useState(true)

  // On mount, check if a user was previously logged in (auto-login)
  useEffect(() => {
    const lastUser = localStorage.getItem('uoft_study_current_user')
    if (lastUser) {
      const users = getStoredUsers()
      if (users[lastUser]) {
        setUser({ username: lastUser })
      }
    }
    setInitialLoad(false)
  }, [])

  // Get saved filters for the currently logged-in user
  const getSavedFilters = () => {
    if (!user) return { soloFilters: null, groupFilters: null }
    const users = getStoredUsers()
    const userData = users[user.username]
    if (!userData) return { soloFilters: null, groupFilters: null }
    return {
      soloFilters: userData.soloFilters || null,
      groupFilters: userData.groupFilters || null,
    }
  }

  // Sign up: create a new user
  const signup = (username, password) => {
    const users = getStoredUsers()
    if (users[username]) {
      return { success: false, error: 'Username already exists. Please choose another or log in.' }
    }
    users[username] = {
      password,
      soloFilters: null,
      groupFilters: null,
    }
    saveStoredUsers(users)
    setUser({ username })
    localStorage.setItem('uoft_study_current_user', username)
    return { success: true, savedSoloFilters: null, savedGroupFilters: null }
  }

  // Log in: validate credentials and return saved filters
  const login = (username, password) => {
    const users = getStoredUsers()
    if (!users[username]) {
      return { success: false, error: 'Account not found. Please sign up first.' }
    }
    if (users[username].password !== password) {
      return { success: false, error: 'Incorrect password. Please try again.' }
    }
    setUser({ username })
    localStorage.setItem('uoft_study_current_user', username)
    return {
      success: true,
      savedSoloFilters: users[username].soloFilters || null,
      savedGroupFilters: users[username].groupFilters || null,
    }
  }

  // Log out
  const logout = () => {
    setUser(null)
    localStorage.removeItem('uoft_study_current_user')
  }

  // Save filters to the user's profile in localStorage
  const saveFilters = (soloFilters, groupFilters) => {
    if (!user) return
    const users = getStoredUsers()
    if (users[user.username]) {
      if (soloFilters !== undefined) users[user.username].soloFilters = soloFilters
      if (groupFilters !== undefined) users[user.username].groupFilters = groupFilters
      saveStoredUsers(users)
    }
  }

  return (
    <AuthContext.Provider value={{ user, initialLoad, signup, login, logout, saveFilters, getSavedFilters }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
