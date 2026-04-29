import { useNavigate } from 'react-router-dom'
import { ArrowRight, Star } from 'lucide-react'
import { bouquets, brands } from '../data/mockData'
import BouquetCard from '../components/BouquetCard'

const styles = ['라운드', '캐스케이드', '보태니컬', '클러치', '미니']
const styleIcons = ['🌸', '💐', '🌿', '🤍', '✨']

export default function HomePage() {
  const navigate = useNavigate()
  const featured = bouquets.filter((b) => b.isFeatured)

  return (
    <div>
      {/* Hero */}
      <section className="bg-gradient-to-br from-[#FAF8F5] to-[#EDE3D8] py-20 md:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs tracking-[0.3em] text-[#2D4A3E] uppercase mb-4">Wedding Bouquet Platform</p>
            <h1 className="font-display text-5xl md:text-7xl font-light leading-tight text-[#1A1A1A] mb-6">
              당신의<br />
              웨딩을<br />
              완성하는<br />
              <em className="not-italic text-[#2D4A3E]">부케</em>
            </h1>
            <p className="text-stone-500 text-base md:text-lg mb-10 leading-relaxed">
              전국 웨딩부케 업체를 한눈에 비교하고<br className="hidden md:block" />
              나만의 완벽한 부케를 찾아보세요.
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <button
                onClick={() => navigate('/bouquets')}
                className="bg-[#2D4A3E] text-white px-8 py-4 rounded-full text-sm tracking-wide hover:bg-[#1E3329] transition-colors flex items-center justify-center gap-2"
              >
                부케 찾아보기 <ArrowRight className="w-4 h-4" />
              </button>
              <button
                onClick={() => navigate('/vendor')}
                className="border border-[#2D4A3E] text-[#2D4A3E] px-8 py-4 rounded-full text-sm tracking-wide hover:bg-[#2D4A3E] hover:text-white transition-colors"
              >
                업체 입점 신청
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Style Categories */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-3xl font-light text-center text-[#1A1A1A] mb-10">
            스타일로 찾기
          </h2>
          <div className="grid grid-cols-3 sm:grid-cols-5 gap-4">
            {styles.map((style, i) => (
              <button
                key={style}
                onClick={() => navigate(`/bouquets?style=${encodeURIComponent(style)}`)}
                className="flex flex-col items-center gap-3 p-5 rounded-2xl border border-[#E8DDD0] hover:border-[#2D4A3E] hover:bg-[#FAF8F5] transition-all group"
              >
                <span className="text-3xl">{styleIcons[i]}</span>
                <span className="text-sm font-medium text-stone-700 group-hover:text-[#2D4A3E] transition-colors">{style}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Bouquets */}
      <section className="py-16 bg-[#FAF8F5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-10">
            <div>
              <p className="text-xs tracking-widest text-stone-400 uppercase mb-1">Pick</p>
              <h2 className="font-display text-3xl font-light text-[#1A1A1A]">추천 부케</h2>
            </div>
            <button
              onClick={() => navigate('/bouquets')}
              className="text-sm text-[#2D4A3E] hover:underline flex items-center gap-1"
            >
              전체 보기 <ArrowRight className="w-4 h-4" />
            </button>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">
            {featured.map((b) => (
              <BouquetCard key={b.id} bouquet={b} />
            ))}
          </div>
        </div>
      </section>

      {/* Brands */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-10">
            <div>
              <p className="text-xs tracking-widest text-stone-400 uppercase mb-1">Brand</p>
              <h2 className="font-display text-3xl font-light text-[#1A1A1A]">입점 브랜드</h2>
            </div>
            <button
              onClick={() => navigate('/bouquets?tab=brands')}
              className="text-sm text-[#2D4A3E] hover:underline flex items-center gap-1"
            >
              전체 보기 <ArrowRight className="w-4 h-4" />
            </button>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-4">
            {brands.map((brand) => (
              <button
                key={brand.id}
                onClick={() => navigate(`/brands/${brand.id}`)}
                className="flex flex-col items-center gap-2 p-4 rounded-2xl border border-[#E8DDD0] hover:border-[#2D4A3E] hover:shadow-md transition-all group"
              >
                <img
                  src={brand.logo}
                  alt={brand.name}
                  className="w-14 h-14 rounded-full object-cover"
                />
                <span className="text-xs font-medium text-stone-700 group-hover:text-[#2D4A3E] text-center">{brand.name}</span>
                <div className="flex items-center gap-1">
                  <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                  <span className="text-xs text-stone-500">{brand.rating}</span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 bg-[#2D4A3E] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-3xl font-light text-center mb-16">이용 방법</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {[
              { step: '01', title: '부케 검색', desc: '스타일, 가격대, 지역 등 원하는 조건으로 필터링해서 부케를 찾아보세요.' },
              { step: '02', title: '비교 & 찜하기', desc: '마음에 드는 부케를 찜하고 여러 업체의 가격과 디자인을 비교해보세요.' },
              { step: '03', title: '업체 문의', desc: '원하는 부케를 클릭해 상세 정보를 확인하고 업체에 직접 문의하세요.' },
            ].map((item) => (
              <div key={item.step} className="text-center">
                <div className="font-display text-6xl font-light text-white/20 mb-4">{item.step}</div>
                <h3 className="text-lg font-medium mb-3">{item.title}</h3>
                <p className="text-white/60 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-[#FAF8F5]">
        <div className="max-w-2xl mx-auto px-4 text-center">
          <h2 className="font-display text-4xl font-light text-[#1A1A1A] mb-4">
            부케 업체이신가요?
          </h2>
          <p className="text-stone-500 mb-8 leading-relaxed">
            BOUQUÉ에 입점하고 더 많은 예비 신부에게 브랜드를 알리세요.
            무료로 시작할 수 있습니다.
          </p>
          <button
            onClick={() => navigate('/vendor')}
            className="bg-[#1A1A1A] text-white px-10 py-4 rounded-full text-sm tracking-wide hover:bg-stone-800 transition-colors"
          >
            입점 신청하기
          </button>
        </div>
      </section>
    </div>
  )
}
