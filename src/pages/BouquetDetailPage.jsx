import { useState } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { Heart, MapPin, Truck, Clock, ChevronLeft, Star, MessageCircle } from 'lucide-react'
import { bouquets, brands } from '../data/mockData'
import BouquetCard from '../components/BouquetCard'
import { useApp } from '../context/AppContext'

export default function BouquetDetailPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { toggleFavorite, isFavorite } = useApp()
  const [selectedImage, setSelectedImage] = useState(0)
  const [inquirySent, setInquirySent] = useState(false)

  const bouquet = bouquets.find((b) => b.id === parseInt(id))
  const brand = brands.find((b) => b.id === bouquet?.brandId)

  if (!bouquet) {
    return (
      <div className="text-center py-32 text-stone-400">
        <p className="text-2xl mb-4">🌸</p>
        <p>상품을 찾을 수 없습니다.</p>
        <button onClick={() => navigate('/bouquets')} className="mt-4 text-[#2D4A3E] hover:underline text-sm">
          목록으로 돌아가기
        </button>
      </div>
    )
  }

  const liked = isFavorite(bouquet.id)
  const related = bouquets.filter((b) => b.id !== bouquet.id && (b.brandId === bouquet.brandId || b.style === bouquet.style)).slice(0, 4)

  const Tag = ({ children, color = 'stone' }) => (
    <span className={`text-xs px-3 py-1.5 rounded-full border ${
      color === 'green' ? 'border-[#2D4A3E] text-[#2D4A3E] bg-[#2D4A3E]/5' : 'border-[#E8DDD0] text-stone-600 bg-white'
    }`}>
      {children}
    </span>
  )

  return (
    <div className="bg-[#FAF8F5] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Breadcrumb */}
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-1 text-sm text-stone-500 hover:text-[#2D4A3E] transition-colors mb-6"
        >
          <ChevronLeft className="w-4 h-4" /> 목록으로
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          {/* Images */}
          <div>
            <div className="aspect-square rounded-2xl overflow-hidden bg-stone-100 mb-3">
              <img
                src={bouquet.images[selectedImage]}
                alt={bouquet.name}
                className="w-full h-full object-cover"
              />
            </div>
            {bouquet.images.length > 1 && (
              <div className="flex gap-2">
                {bouquet.images.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setSelectedImage(i)}
                    className={`w-16 h-16 rounded-lg overflow-hidden border-2 transition-all ${
                      selectedImage === i ? 'border-[#2D4A3E]' : 'border-transparent opacity-60 hover:opacity-100'
                    }`}
                  >
                    <img src={img} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Info */}
          <div>
            <Link to={`/brands/${brand?.id}`} className="text-sm text-[#2D4A3E] hover:underline font-medium tracking-wide">
              {bouquet.brandName}
            </Link>
            <h1 className="font-display text-3xl font-light text-[#1A1A1A] mt-2 mb-4 leading-snug">
              {bouquet.name}
            </h1>

            <div className="flex items-baseline gap-3 mb-6">
              <span className="text-3xl font-semibold text-[#1A1A1A]">
                ₩{bouquet.price.toLocaleString()}
              </span>
              {bouquet.originalPrice && (
                <span className="text-lg text-stone-400 line-through">₩{bouquet.originalPrice.toLocaleString()}</span>
              )}
              {bouquet.useType.includes('대여') && bouquet.useType.length === 1 && (
                <span className="text-sm text-stone-400">/ 1일</span>
              )}
            </div>

            {/* Tags overview */}
            <div className="flex flex-wrap gap-2 mb-8">
              <Tag color="green">{bouquet.flowerType}</Tag>
              <Tag color="green">{bouquet.style}</Tag>
              {bouquet.useType.map((u) => <Tag key={u}>{u}</Tag>)}
              {bouquet.colors.map((c) => <Tag key={c}>{c}</Tag>)}
              {bouquet.purpose.map((p) => <Tag key={p}>{p}</Tag>)}
            </div>

            {/* Detail grid */}
            <div className="grid grid-cols-2 gap-4 mb-8">
              <DetailItem icon={<MapPin className="w-4 h-4" />} label="지역" value={bouquet.region} />
              <DetailItem icon={<Clock className="w-4 h-4" />} label="제작기간"
                value={bouquet.productionDays === 0 ? '즉시' : `${bouquet.productionDays}일`} />
              <DetailItem icon={<Truck className="w-4 h-4" />} label="배송방법" value={bouquet.deliveryMethod.join(', ')} />
              <DetailItem icon={<Heart className="w-4 h-4" />} label="찜" value={`${bouquet.likes + (liked ? 1 : 0)}명`} />
            </div>

            {/* Description */}
            <div className="bg-white rounded-xl p-5 mb-8 border border-[#E8DDD0]">
              <p className="text-xs font-semibold tracking-widest text-stone-400 uppercase mb-3">상품 설명</p>
              <p className="text-sm text-stone-700 leading-relaxed whitespace-pre-line">{bouquet.description}</p>
            </div>

            {/* CTA buttons */}
            <div className="flex gap-3">
              <button
                onClick={() => toggleFavorite(bouquet.id)}
                className={`flex items-center gap-2 px-5 py-4 rounded-full border transition-all ${
                  liked
                    ? 'bg-[#7B2D3E] border-[#7B2D3E] text-white'
                    : 'border-[#E8DDD0] text-stone-600 hover:border-[#7B2D3E] hover:text-[#7B2D3E]'
                }`}
              >
                <Heart className={`w-5 h-5 ${liked ? 'fill-white' : ''}`} />
                {liked ? '찜 완료' : '찜하기'}
              </button>
              <button
                onClick={() => setInquirySent(true)}
                className="flex-1 flex items-center justify-center gap-2 bg-[#2D4A3E] text-white py-4 rounded-full hover:bg-[#1E3329] transition-colors font-medium"
              >
                <MessageCircle className="w-5 h-5" />
                {inquirySent ? '문의 완료! 업체에서 연락드려요 💌' : '업체 문의하기'}
              </button>
            </div>
          </div>
        </div>

        {/* Brand card */}
        {brand && (
          <div className="bg-white rounded-2xl border border-[#E8DDD0] p-6 mb-16">
            <p className="text-xs font-semibold tracking-widest text-stone-400 uppercase mb-4">브랜드 정보</p>
            <div className="flex items-start gap-4">
              <img src={brand.logo} alt={brand.name} className="w-16 h-16 rounded-full object-cover flex-shrink-0" />
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-1">
                  <h3 className="font-medium text-[#1A1A1A]">{brand.name}</h3>
                  <span className="text-xs text-stone-400">{brand.region}</span>
                </div>
                <div className="flex items-center gap-1 mb-3">
                  <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                  <span className="text-sm font-medium">{brand.rating}</span>
                  <span className="text-sm text-stone-400">({brand.reviewCount}개 리뷰)</span>
                </div>
                <p className="text-sm text-stone-600 leading-relaxed">{brand.description}</p>
              </div>
              <Link
                to={`/brands/${brand.id}`}
                className="flex-shrink-0 text-sm text-[#2D4A3E] border border-[#2D4A3E] px-4 py-2 rounded-full hover:bg-[#2D4A3E] hover:text-white transition-colors"
              >
                브랜드 보기
              </Link>
            </div>
          </div>
        )}

        {/* Related */}
        {related.length > 0 && (
          <div>
            <h2 className="font-display text-2xl font-light mb-6">이런 부케는 어떠세요?</h2>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-5">
              {related.map((b) => <BouquetCard key={b.id} bouquet={b} />)}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

function DetailItem({ icon, label, value }) {
  return (
    <div className="bg-[#FAF8F5] rounded-xl p-4 border border-[#E8DDD0]">
      <div className="flex items-center gap-2 text-stone-400 mb-1">
        {icon}
        <span className="text-xs">{label}</span>
      </div>
      <p className="text-sm font-medium text-[#1A1A1A]">{value}</p>
    </div>
  )
}
