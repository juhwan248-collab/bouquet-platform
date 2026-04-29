import { useParams, useNavigate } from 'react-router-dom'
import { Star, MapPin, Package, ChevronLeft, Mail } from 'lucide-react'
import { brands, bouquets } from '../data/mockData'
import BouquetCard from '../components/BouquetCard'

export default function BrandDetailPage() {
  const { id } = useParams()
  const navigate = useNavigate()

  const brand = brands.find((b) => b.id === parseInt(id))
  const brandBouquets = bouquets.filter((b) => b.brandId === parseInt(id))

  if (!brand) {
    return (
      <div className="text-center py-32 text-stone-400">
        <p className="text-2xl mb-4">🌸</p>
        <p>브랜드를 찾을 수 없습니다.</p>
        <button onClick={() => navigate('/bouquets?tab=brands')} className="mt-4 text-[#2D4A3E] hover:underline text-sm">
          브랜드 목록으로
        </button>
      </div>
    )
  }

  return (
    <div className="bg-[#FAF8F5] min-h-screen">
      {/* Cover */}
      <div className="relative h-64 md:h-80 bg-stone-200 overflow-hidden">
        <img src={brand.coverImage} alt={brand.name} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black/30" />
        <button
          onClick={() => navigate(-1)}
          className="absolute top-6 left-6 flex items-center gap-1 text-white/80 hover:text-white transition-colors text-sm"
        >
          <ChevronLeft className="w-4 h-4" /> 돌아가기
        </button>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Brand header */}
        <div className="bg-white rounded-2xl border border-[#E8DDD0] p-6 -mt-12 relative z-10 mb-10">
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5">
            <img
              src={brand.logo}
              alt={brand.name}
              className="w-20 h-20 rounded-full object-cover border-4 border-white shadow-lg"
            />
            <div className="flex-1">
              <div className="flex flex-wrap items-center gap-3 mb-1">
                <h1 className="font-display text-3xl font-light text-[#1A1A1A]">{brand.name}</h1>
                <span className="text-sm text-stone-400 font-light">{brand.nameEn}</span>
                <span className="text-xs bg-[#2D4A3E] text-white px-2 py-1 rounded-full">인증 업체</span>
              </div>
              <div className="flex flex-wrap items-center gap-4 text-sm text-stone-500 mb-3">
                <span className="flex items-center gap-1"><MapPin className="w-4 h-4" />{brand.region}</span>
                <span className="flex items-center gap-1"><Package className="w-4 h-4" />{brandBouquets.length}개 상품</span>
                <span className="flex items-center gap-1"><Star className="w-4 h-4 fill-amber-400 text-amber-400" />{brand.rating} ({brand.reviewCount}개 리뷰)</span>
              </div>
              <p className="text-sm text-stone-600 leading-relaxed">{brand.description}</p>
              <div className="flex flex-wrap gap-2 mt-3">
                {brand.tags.map((t) => (
                  <span key={t} className="text-xs bg-[#FAF8F5] border border-[#E8DDD0] text-stone-600 px-3 py-1 rounded-full">{t}</span>
                ))}
              </div>
            </div>
            <a
              href={`mailto:${brand.email}`}
              className="flex-shrink-0 flex items-center gap-2 border border-[#2D4A3E] text-[#2D4A3E] px-5 py-3 rounded-full text-sm hover:bg-[#2D4A3E] hover:text-white transition-colors"
            >
              <Mail className="w-4 h-4" /> 문의하기
            </a>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 mb-12">
          {[
            { label: '설립연도', value: `${brand.established}년` },
            { label: '평균 평점', value: `★ ${brand.rating}` },
            { label: '총 리뷰', value: `${brand.reviewCount}개` },
          ].map((s) => (
            <div key={s.label} className="bg-white rounded-2xl border border-[#E8DDD0] p-5 text-center">
              <p className="font-display text-2xl font-light text-[#2D4A3E] mb-1">{s.value}</p>
              <p className="text-xs text-stone-400">{s.label}</p>
            </div>
          ))}
        </div>

        {/* Products */}
        <div className="mb-20">
          <h2 className="font-display text-2xl font-light text-[#1A1A1A] mb-8">
            {brand.name}의 부케 컬렉션
          </h2>
          {brandBouquets.length === 0 ? (
            <div className="text-center py-16 text-stone-400">
              <p>등록된 상품이 없습니다.</p>
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">
              {brandBouquets.map((b) => (
                <BouquetCard key={b.id} bouquet={b} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
