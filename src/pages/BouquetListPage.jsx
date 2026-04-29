import { useState, useEffect } from 'react'
import { useSearchParams, useNavigate } from 'react-router-dom'
import { SlidersHorizontal, X, Heart, Star } from 'lucide-react'
import { bouquets, brands, filterOptions } from '../data/mockData'
import BouquetCard from '../components/BouquetCard'
import FilterPanel from '../components/FilterPanel'
import { useApp } from '../context/AppContext'

const INITIAL_FILTERS = {
  search: '',
  region: '',
  flowerType: '',
  useType: '',
  style: '',
  color: '',
  purpose: '',
  priceRange: null,
}

export default function BouquetListPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const navigate = useNavigate()
  const { favorites, isFavorite } = useApp()

  const [filters, setFilters] = useState({
    ...INITIAL_FILTERS,
    search: searchParams.get('search') || '',
    style: searchParams.get('style') || '',
  })
  const [sortBy, setSortBy] = useState('newest')
  const [showFilter, setShowFilter] = useState(false)

  const tab = searchParams.get('tab') || 'all'

  useEffect(() => {
    const search = searchParams.get('search') || ''
    const style = searchParams.get('style') || ''
    setFilters((prev) => ({ ...prev, search, style }))
  }, [searchParams])

  const applyFilters = (list) =>
    list.filter((b) => {
      if (filters.search) {
        const q = filters.search.toLowerCase()
        if (!b.name.toLowerCase().includes(q) && !b.brandName.toLowerCase().includes(q)) return false
      }
      if (filters.region && b.region !== filters.region) return false
      if (filters.flowerType && b.flowerType !== filters.flowerType) return false
      if (filters.useType && !b.useType.includes(filters.useType)) return false
      if (filters.style && b.style !== filters.style) return false
      if (filters.color && !b.colors.includes(filters.color)) return false
      if (filters.purpose && !b.purpose.includes(filters.purpose)) return false
      if (filters.priceRange !== null) {
        const range = filterOptions.priceRanges[filters.priceRange]
        if (b.price < range.min || b.price > range.max) return false
      }
      return true
    })

  const applySorting = (list) =>
    [...list].sort((a, b) => {
      if (sortBy === 'price_asc') return a.price - b.price
      if (sortBy === 'price_desc') return b.price - a.price
      if (sortBy === 'popular') return b.likes - a.likes
      return new Date(b.createdAt) - new Date(a.createdAt)
    })

  const sourceBouquets = tab === 'favorites' ? bouquets.filter((b) => isFavorite(b.id)) : bouquets
  const result = applySorting(applyFilters(sourceBouquets))

  const activeFilterCount = Object.entries(filters).filter(([k, v]) => {
    if (k === 'search') return false
    return v !== '' && v !== null
  }).length

  const resetFilters = () => setFilters((prev) => ({ ...INITIAL_FILTERS, search: prev.search }))

  if (tab === 'brands') {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="font-display text-4xl font-light mb-2">입점 브랜드</h1>
        <p className="text-stone-500 text-sm mb-10">현재 {brands.length}개 브랜드가 입점해 있습니다.</p>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-5">
          {brands.map((brand) => (
            <button
              key={brand.id}
              onClick={() => navigate(`/brands/${brand.id}`)}
              className="text-left bg-white rounded-2xl border border-[#E8DDD0] overflow-hidden hover:shadow-lg transition-all group"
            >
              <div className="aspect-video overflow-hidden bg-stone-100">
                <img src={brand.coverImage} alt={brand.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              </div>
              <div className="p-4">
                <div className="flex items-center gap-3 mb-2">
                  <img src={brand.logo} alt={brand.name} className="w-10 h-10 rounded-full object-cover border-2 border-white shadow" />
                  <div>
                    <p className="font-medium text-sm text-[#1A1A1A]">{brand.name}</p>
                    <p className="text-xs text-stone-400">{brand.region}</p>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1">
                    <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                    <span className="text-xs font-medium text-stone-700">{brand.rating}</span>
                    <span className="text-xs text-stone-400">({brand.reviewCount})</span>
                  </div>
                  <span className="text-xs text-stone-400">{brand.productCount}개 상품</span>
                </div>
                <div className="flex flex-wrap gap-1 mt-3">
                  {brand.tags.slice(0, 3).map((t) => (
                    <span key={t} className="text-xs bg-[#FAF8F5] text-stone-500 px-2 py-0.5 rounded-full">{t}</span>
                  ))}
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Header */}
      <div className="flex items-end justify-between mb-8">
        <div>
          <h1 className="font-display text-4xl font-light text-[#1A1A1A]">
            {tab === 'favorites' ? '찜한 부케' : '전체 부케'}
          </h1>
          <p className="text-stone-400 text-sm mt-1">{result.length}개의 부케</p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => setSearchParams(tab === 'favorites' ? {} : { tab: 'favorites' })}
            className={`flex items-center gap-2 px-4 py-2 rounded-full border text-sm transition-all ${
              tab === 'favorites'
                ? 'bg-[#7B2D3E] text-white border-[#7B2D3E]'
                : 'border-[#E8DDD0] text-stone-600 hover:border-[#7B2D3E] hover:text-[#7B2D3E]'
            }`}
          >
            <Heart className={`w-4 h-4 ${tab === 'favorites' ? 'fill-white' : ''}`} />
            찜 {favorites.length > 0 && `(${favorites.length})`}
          </button>
        </div>
      </div>

      {/* Search */}
      {filters.search && (
        <div className="flex items-center gap-2 mb-6 text-sm text-stone-600">
          <span>검색어:</span>
          <span className="bg-[#2D4A3E] text-white px-3 py-1 rounded-full flex items-center gap-1">
            {filters.search}
            <button onClick={() => setFilters((p) => ({ ...p, search: '' }))}>
              <X className="w-3 h-3" />
            </button>
          </span>
        </div>
      )}

      {/* Active filters */}
      {activeFilterCount > 0 && (
        <div className="flex flex-wrap items-center gap-2 mb-6">
          <span className="text-xs text-stone-400">필터:</span>
          {filters.region && <Tag label={filters.region} onRemove={() => setFilters((p) => ({ ...p, region: '' }))} />}
          {filters.flowerType && <Tag label={filters.flowerType} onRemove={() => setFilters((p) => ({ ...p, flowerType: '' }))} />}
          {filters.useType && <Tag label={filters.useType} onRemove={() => setFilters((p) => ({ ...p, useType: '' }))} />}
          {filters.style && <Tag label={filters.style} onRemove={() => setFilters((p) => ({ ...p, style: '' }))} />}
          {filters.color && <Tag label={filters.color} onRemove={() => setFilters((p) => ({ ...p, color: '' }))} />}
          {filters.purpose && <Tag label={filters.purpose} onRemove={() => setFilters((p) => ({ ...p, purpose: '' }))} />}
          {filters.priceRange !== null && (
            <Tag label={filterOptions.priceRanges[filters.priceRange].label} onRemove={() => setFilters((p) => ({ ...p, priceRange: null }))} />
          )}
          <button onClick={resetFilters} className="text-xs text-stone-400 hover:text-[#7B2D3E] underline">전체 초기화</button>
        </div>
      )}

      <div className="flex gap-8">
        {/* Filter sidebar (desktop) */}
        <div className="hidden lg:block w-56 flex-shrink-0">
          <FilterPanel filters={filters} onChange={setFilters} onReset={resetFilters} />
        </div>

        {/* Main content */}
        <div className="flex-1 min-w-0">
          {/* Sort + filter toggle */}
          <div className="flex items-center justify-between mb-6">
            <button
              onClick={() => setShowFilter(!showFilter)}
              className="lg:hidden flex items-center gap-2 px-4 py-2 border border-[#E8DDD0] rounded-full text-sm text-stone-600 hover:border-[#2D4A3E] hover:text-[#2D4A3E] transition-all"
            >
              <SlidersHorizontal className="w-4 h-4" />
              필터 {activeFilterCount > 0 && `(${activeFilterCount})`}
            </button>
            <div className="flex-1 lg:flex-none flex justify-end">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="text-sm border border-[#E8DDD0] rounded-full px-4 py-2 bg-white text-stone-600 outline-none cursor-pointer hover:border-[#2D4A3E] transition-colors"
              >
                <option value="newest">최신순</option>
                <option value="popular">인기순</option>
                <option value="price_asc">가격 낮은 순</option>
                <option value="price_desc">가격 높은 순</option>
              </select>
            </div>
          </div>

          {/* Mobile filter drawer */}
          {showFilter && (
            <div className="lg:hidden mb-6">
              <FilterPanel filters={filters} onChange={setFilters} onReset={resetFilters} onClose={() => setShowFilter(false)} />
            </div>
          )}

          {result.length === 0 ? (
            <div className="text-center py-24 text-stone-400">
              <p className="text-5xl mb-4">🌸</p>
              <p className="font-medium text-stone-600 mb-1">
                {tab === 'favorites' ? '찜한 부케가 없어요' : '검색 결과가 없어요'}
              </p>
              <p className="text-sm">
                {tab === 'favorites' ? '마음에 드는 부케에 하트를 눌러보세요' : '다른 조건으로 다시 검색해보세요'}
              </p>
              {tab === 'favorites' && (
                <button onClick={() => setSearchParams({})} className="mt-6 text-sm text-[#2D4A3E] hover:underline">
                  전체 부케 보기
                </button>
              )}
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-5">
              {result.map((b) => (
                <BouquetCard key={b.id} bouquet={b} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

function Tag({ label, onRemove }) {
  return (
    <span className="flex items-center gap-1 bg-[#FAF8F5] border border-[#E8DDD0] text-xs text-stone-600 px-3 py-1 rounded-full">
      {label}
      <button onClick={onRemove} className="hover:text-[#7B2D3E]">
        <X className="w-3 h-3" />
      </button>
    </span>
  )
}
