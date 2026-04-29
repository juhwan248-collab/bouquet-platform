import { Routes, Route } from 'react-router-dom'
import { AppProvider } from './context/AppContext'
import Header from './components/Header'
import Footer from './components/Footer'
import HomePage from './pages/HomePage'
import BouquetListPage from './pages/BouquetListPage'
import BouquetDetailPage from './pages/BouquetDetailPage'
import BrandDetailPage from './pages/BrandDetailPage'
import VendorPage from './pages/VendorPage'
import AdminPage from './pages/AdminPage'

export default function App() {
  return (
    <AppProvider>
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/bouquets" element={<BouquetListPage />} />
            <Route path="/bouquets/:id" element={<BouquetDetailPage />} />
            <Route path="/brands/:id" element={<BrandDetailPage />} />
            <Route path="/vendor" element={<VendorPage />} />
            <Route path="/admin" element={<AdminPage />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </AppProvider>
  )
}
