import { createContext, useContext, useState } from 'react'

const AppContext = createContext(null)

export function AppProvider({ children }) {
  const [favorites, setFavorites] = useState([])
  const [vendorLoggedIn, setVendorLoggedIn] = useState(false)
  const [currentVendor, setCurrentVendor] = useState(null)
  const [adminLoggedIn, setAdminLoggedIn] = useState(false)

  const toggleFavorite = (id) => {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((f) => f !== id) : [...prev, id]
    )
  }

  const isFavorite = (id) => favorites.includes(id)

  const vendorLogin = (email) => {
    setCurrentVendor({ email, name: email.split('@')[0] })
    setVendorLoggedIn(true)
  }

  const vendorLogout = () => {
    setCurrentVendor(null)
    setVendorLoggedIn(false)
  }

  return (
    <AppContext.Provider
      value={{
        favorites,
        toggleFavorite,
        isFavorite,
        vendorLoggedIn,
        currentVendor,
        vendorLogin,
        vendorLogout,
        adminLoggedIn,
        setAdminLoggedIn,
      }}
    >
      {children}
    </AppContext.Provider>
  )
}

export const useApp = () => useContext(AppContext)
