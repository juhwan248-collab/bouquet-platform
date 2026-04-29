import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Search, Heart, Menu, X } from 'lucide-react'
import { useApp } from '../context/AppContext'

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const { favorites } = useApp()
  const navigate = useNavigate()

  const handleSearch = (e) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      navigate(`/bouquets?search=${encodeURIComponent(searchQuery)}`)
      setSearchQuery('')
      setIsMenuOpen(false)
    }
  }

  return (
    <header className="bg-white border-b border-[#E8DDD0] sticky top-0 z-50">
      <div className="bg-[#2D4A3E] text-white text-center py-2 text-xs tracking-widest font-light">
        BOUQUÉ — 웨딩부케 전문 플랫폼
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link
            to="/"
            className="font-display text-2xl font-light tracking-[0.2em] text-[#1A1A1A] hover:text-[#2D4A3E] transition-colors"
          >
            BOUQUÉ
          </Link>

          <nav className="hidden md:flex items-center space-x-8">
            <Link to="/bouquets" className="text-sm text-stone-600 hover:text-[#2D4A3E] tracking-wide transition-colors">
              부케 찾기
            </Link>
            <Link to="/bouquets?tab=brands" className="text-sm text-stone-600 hover:text-[#2D4A3E] tracking-wide transition-colors">
              브랜드
            </Link>
            <Link to="/vendor" className="text-sm text-stone-600 hover:text-[#2D4A3E] tracking-wide transition-colors">
              업체 입점
            </Link>
          </nav>

          <div className="flex items-center space-x-3">
            <form onSubmit={handleSearch} className="hidden sm:flex items-center bg-[#FAF8F5] border border-[#E8DDD0] rounded-full px-4 py-2 w-52">
              <input
                type="text"
                placeholder="부케, 브랜드 검색..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="bg-transparent text-sm outline-none flex-1 text-stone-700 placeholder-stone-400"
              />
              <button type="submit" className="ml-2">
                <Search className="w-4 h-4 text-stone-400 hover:text-[#2D4A3E] transition-colors" />
              </button>
            </form>

            <Link to="/bouquets?tab=favorites" className="relative p-2 group">
              <Heart className="w-5 h-5 text-stone-500 group-hover:text-[#7B2D3E] transition-colors" />
              {favorites.length > 0 && (
                <span className="absolute -top-0.5 -right-0.5 bg-[#7B2D3E] text-white text-xs rounded-full w-4 h-4 flex items-center justify-center leading-none">
                  {favorites.length > 9 ? '9+' : favorites.length}
                </span>
              )}
            </Link>

            <Link to="/admin" className="hidden md:block text-xs text-stone-400 hover:text-stone-600 transition-colors px-2 py-1 border border-stone-200 rounded">
              관리자
            </Link>

            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-2 text-stone-600"
            >
              {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {isMenuOpen && (
        <div className="md:hidden border-t border-[#E8DDD0] bg-white px-4 py-4 space-y-3">
          <form onSubmit={handleSearch} className="flex items-center bg-[#FAF8F5] border border-[#E8DDD0] rounded-full px-4 py-2">
            <input
              type="text"
              placeholder="부케, 브랜드 검색..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="bg-transparent text-sm outline-none flex-1"
            />
            <button type="submit">
              <Search className="w-4 h-4 text-stone-400" />
            </button>
          </form>
          <Link to="/bouquets" className="block text-sm py-2 text-stone-700 border-b border-stone-100" onClick={() => setIsMenuOpen(false)}>부케 찾기</Link>
          <Link to="/bouquets?tab=brands" className="block text-sm py-2 text-stone-700 border-b border-stone-100" onClick={() => setIsMenuOpen(false)}>브랜드</Link>
          <Link to="/vendor" className="block text-sm py-2 text-stone-700 border-b border-stone-100" onClick={() => setIsMenuOpen(false)}>업체 입점</Link>
          <Link to="/admin" className="block text-sm py-2 text-stone-400" onClick={() => setIsMenuOpen(false)}>관리자</Link>
        </div>
      )}
    </header>
  )
}
