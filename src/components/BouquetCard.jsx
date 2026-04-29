import { Heart } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext'

export default function BouquetCard({ bouquet }) {
  const { toggleFavorite, isFavorite } = useApp()
  const navigate = useNavigate()
  const liked = isFavorite(bouquet.id)

  const handleLike = (e) => {
    e.stopPropagation()
    toggleFavorite(bouquet.id)
  }

  return (
    <div
      className="group cursor-pointer"
      onClick={() => navigate(`/bouquets/${bouquet.id}`)}
    >
      <div className="relative overflow-hidden rounded-xl aspect-square bg-stone-100">
        <img
          src={bouquet.images[0]}
          alt={bouquet.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
        <button
          onClick={handleLike}
          className="absolute top-3 right-3 p-2 rounded-full bg-white/80 backdrop-blur-sm hover:bg-white transition-all shadow-sm"
        >
          <Heart
            className={`w-4 h-4 transition-colors ${liked ? 'fill-[#7B2D3E] text-[#7B2D3E]' : 'text-stone-400 hover:text-[#7B2D3E]'}`}
          />
        </button>
        {bouquet.originalPrice && (
          <div className="absolute top-3 left-3 bg-[#7B2D3E] text-white text-xs px-2 py-1 rounded-full font-medium">
            SALE
          </div>
        )}
        {bouquet.useType.includes('대여') && bouquet.useType.length === 1 && (
          <div className="absolute bottom-3 left-3 bg-[#2D4A3E] text-white text-xs px-2 py-1 rounded-full">
            대여
          </div>
        )}
      </div>

      <div className="mt-3 space-y-1 px-1">
        <p className="text-xs text-stone-500 tracking-wide">{bouquet.brandName}</p>
        <p className="text-sm font-medium text-[#1A1A1A] line-clamp-2 leading-snug">{bouquet.name}</p>
        <div className="flex items-center gap-2">
          <p className="text-sm font-semibold text-[#1A1A1A]">
            {bouquet.useType.includes('대여') && bouquet.useType.length === 1
              ? `₩${bouquet.price.toLocaleString()} / 1일`
              : `₩${bouquet.price.toLocaleString()}`}
          </p>
          {bouquet.originalPrice && (
            <p className="text-xs text-stone-400 line-through">₩{bouquet.originalPrice.toLocaleString()}</p>
          )}
        </div>
        <div className="flex flex-wrap gap-1 mt-2">
          <span className="text-xs text-stone-500 bg-stone-100 px-2 py-0.5 rounded-full">{bouquet.region.replace('서울 ', '')}</span>
          <span className="text-xs text-stone-500 bg-stone-100 px-2 py-0.5 rounded-full">{bouquet.flowerType}</span>
          <span className="text-xs text-stone-500 bg-stone-100 px-2 py-0.5 rounded-full">{bouquet.style}</span>
        </div>
      </div>
    </div>
  )
}
