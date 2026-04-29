import { useState } from 'react'
import { CheckCircle, XCircle, Package, Users, Flag, Tag, ShieldCheck, LogOut } from 'lucide-react'
import { bouquets, brands } from '../data/mockData'
import { useApp } from '../context/AppContext'

export default function AdminPage() {
  const { adminLoggedIn, setAdminLoggedIn } = useApp()

  if (!adminLoggedIn) return <AdminLogin onLogin={() => setAdminLoggedIn(true)} />
  return <AdminDashboard onLogout={() => setAdminLoggedIn(false)} />
}

function AdminLogin({ onLogin }) {
  const [pw, setPw] = useState('')
  const [error, setError] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (pw === 'admin2024') {
      onLogin()
    } else {
      setError('비밀번호가 올바르지 않습니다. (힌트: admin2024)')
    }
  }

  return (
    <div className="min-h-screen bg-[#FAF8F5] flex items-center justify-center px-4">
      <div className="bg-white rounded-2xl border border-[#E8DDD0] w-full max-w-sm p-8">
        <div className="text-center mb-8">
          <div className="w-14 h-14 bg-[#2D4A3E] rounded-2xl flex items-center justify-center mx-auto mb-4">
            <ShieldCheck className="w-7 h-7 text-white" />
          </div>
          <h2 className="font-display text-2xl font-light text-[#1A1A1A]">관리자 로그인</h2>
          <p className="text-stone-400 text-sm mt-1">BOUQUÉ Admin</p>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="password"
            placeholder="관리자 비밀번호"
            value={pw}
            onChange={(e) => setPw(e.target.value)}
            className="w-full border border-[#E8DDD0] rounded-xl px-4 py-3 text-sm outline-none focus:border-[#2D4A3E] transition-colors"
          />
          {error && <p className="text-sm text-[#7B2D3E]">{error}</p>}
          <button type="submit" className="w-full bg-[#2D4A3E] text-white py-4 rounded-full text-sm font-medium hover:bg-[#1E3329] transition-colors">
            로그인
          </button>
        </form>
      </div>
    </div>
  )
}

function AdminDashboard({ onLogout }) {
  const [activeTab, setActiveTab] = useState('brands')
  const [brandList, setBrandList] = useState(brands.map((b) => ({ ...b, status: b.status || 'approved' })))
  const [productList, setProductList] = useState(bouquets.map((b) => ({ ...b })))
  const [categories, setCategories] = useState(['라운드', '캐스케이드', '보태니컬', '클러치', '미니'])
  const [newCat, setNewCat] = useState('')

  const stats = [
    { label: '총 입점 업체', value: brandList.filter(b => b.status === 'approved').length, icon: <Users className="w-5 h-5" />, color: 'text-[#2D4A3E]' },
    { label: '승인 대기 업체', value: brandList.filter(b => b.status === 'pending').length, icon: <Users className="w-5 h-5" />, color: 'text-amber-600' },
    { label: '총 상품', value: productList.filter(b => b.status === 'approved').length, icon: <Package className="w-5 h-5" />, color: 'text-[#2D4A3E]' },
    { label: '검토 중 상품', value: productList.filter(b => b.status === 'pending').length, icon: <Package className="w-5 h-5" />, color: 'text-amber-600' },
  ]

  const approveBrand = (id) => setBrandList(brandList.map(b => b.id === id ? { ...b, status: 'approved' } : b))
  const rejectBrand = (id) => setBrandList(brandList.map(b => b.id === id ? { ...b, status: 'rejected' } : b))
  const approveProduct = (id) => setProductList(productList.map(b => b.id === id ? { ...b, status: 'approved' } : b))
  const rejectProduct = (id) => setProductList(productList.map(b => b.id === id ? { ...b, status: 'rejected' } : b))

  const tabs = [
    { key: 'brands', label: '업체 관리', icon: <Users className="w-4 h-4" /> },
    { key: 'products', label: '상품 관리', icon: <Package className="w-4 h-4" /> },
    { key: 'reports', label: '신고 관리', icon: <Flag className="w-4 h-4" /> },
    { key: 'categories', label: '카테고리', icon: <Tag className="w-4 h-4" /> },
  ]

  const StatusBadge = ({ status }) => (
    <span className={`text-xs px-2 py-1 rounded-full font-medium ${
      status === 'approved' ? 'bg-green-100 text-green-700' :
      status === 'pending' ? 'bg-amber-100 text-amber-700' :
      'bg-red-100 text-red-700'
    }`}>
      {status === 'approved' ? '승인됨' : status === 'pending' ? '검토 중' : '거절됨'}
    </span>
  )

  return (
    <div className="bg-[#FAF8F5] min-h-screen">
      <div className="bg-[#1A1A1A] text-white py-6">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <ShieldCheck className="w-5 h-5 text-[#2D4A3E]" />
            <span className="font-display text-xl font-light tracking-widest">BOUQUÉ Admin</span>
          </div>
          <button onClick={onLogout} className="flex items-center gap-2 text-white/60 hover:text-white text-sm transition-colors">
            <LogOut className="w-4 h-4" /> 로그아웃
          </button>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {stats.map((s) => (
            <div key={s.label} className="bg-white rounded-2xl border border-[#E8DDD0] p-5">
              <div className={`flex items-center gap-2 mb-2 ${s.color}`}>{s.icon}</div>
              <p className="text-2xl font-semibold text-[#1A1A1A]">{s.value}</p>
              <p className="text-xs text-stone-400 mt-1">{s.label}</p>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div className="flex gap-1 bg-white rounded-2xl p-1 border border-[#E8DDD0] w-fit mb-8 overflow-x-auto">
          {tabs.map((t) => (
            <button
              key={t.key}
              onClick={() => setActiveTab(t.key)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-all whitespace-nowrap ${
                activeTab === t.key ? 'bg-[#2D4A3E] text-white' : 'text-stone-500 hover:text-stone-700'
              }`}
            >
              {t.icon} {t.label}
            </button>
          ))}
        </div>

        {/* Brand management */}
        {activeTab === 'brands' && (
          <div className="space-y-3">
            <div className="flex gap-2 mb-4">
              {['all', 'pending', 'approved', 'rejected'].map((s) => (
                <FilterBtn key={s} label={{ all: '전체', pending: '대기', approved: '승인', rejected: '거절' }[s]}
                  count={s === 'all' ? brandList.length : brandList.filter(b => b.status === s).length} />
              ))}
            </div>
            {brandList.map((brand) => (
              <div key={brand.id} className="bg-white rounded-2xl border border-[#E8DDD0] p-5 flex items-center gap-4">
                <img src={brand.logo} alt={brand.name} className="w-12 h-12 rounded-full object-cover flex-shrink-0" />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-0.5">
                    <p className="font-medium text-sm text-[#1A1A1A]">{brand.name}</p>
                    <StatusBadge status={brand.status} />
                  </div>
                  <p className="text-xs text-stone-400">{brand.region} · {brand.email} · 설립 {brand.established}</p>
                </div>
                {brand.status === 'pending' && (
                  <div className="flex items-center gap-2 flex-shrink-0">
                    <button onClick={() => approveBrand(brand.id)} className="flex items-center gap-1 text-green-700 bg-green-50 hover:bg-green-100 px-3 py-2 rounded-full text-xs transition-colors">
                      <CheckCircle className="w-4 h-4" /> 승인
                    </button>
                    <button onClick={() => rejectBrand(brand.id)} className="flex items-center gap-1 text-red-600 bg-red-50 hover:bg-red-100 px-3 py-2 rounded-full text-xs transition-colors">
                      <XCircle className="w-4 h-4" /> 거절
                    </button>
                  </div>
                )}
                {brand.status === 'approved' && (
                  <button onClick={() => rejectBrand(brand.id)} className="text-xs text-stone-400 hover:text-[#7B2D3E] transition-colors flex-shrink-0">
                    승인 취소
                  </button>
                )}
              </div>
            ))}
          </div>
        )}

        {/* Product management */}
        {activeTab === 'products' && (
          <div className="space-y-3">
            {productList.map((p) => (
              <div key={p.id} className="bg-white rounded-2xl border border-[#E8DDD0] p-5 flex items-center gap-4">
                <img src={p.images[0]} alt={p.name} className="w-14 h-14 rounded-xl object-cover flex-shrink-0" />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-0.5">
                    <p className="font-medium text-sm text-[#1A1A1A] truncate">{p.name}</p>
                    <StatusBadge status={p.status} />
                  </div>
                  <p className="text-xs text-stone-400">{p.brandName} · ₩{p.price.toLocaleString()} · {p.style} · {p.flowerType}</p>
                </div>
                {p.status === 'pending' && (
                  <div className="flex items-center gap-2 flex-shrink-0">
                    <button onClick={() => approveProduct(p.id)} className="flex items-center gap-1 text-green-700 bg-green-50 hover:bg-green-100 px-3 py-2 rounded-full text-xs transition-colors">
                      <CheckCircle className="w-4 h-4" /> 승인
                    </button>
                    <button onClick={() => rejectProduct(p.id)} className="flex items-center gap-1 text-red-600 bg-red-50 hover:bg-red-100 px-3 py-2 rounded-full text-xs transition-colors">
                      <XCircle className="w-4 h-4" /> 거절
                    </button>
                  </div>
                )}
                {p.status === 'approved' && (
                  <button onClick={() => rejectProduct(p.id)} className="text-xs text-stone-400 hover:text-[#7B2D3E] transition-colors flex-shrink-0">
                    승인 취소
                  </button>
                )}
              </div>
            ))}
          </div>
        )}

        {/* Reports */}
        {activeTab === 'reports' && (
          <div className="bg-white rounded-2xl border border-[#E8DDD0] p-8 text-center text-stone-400">
            <Flag className="w-10 h-10 mx-auto mb-4 text-stone-300" />
            <p className="font-medium text-stone-500 mb-1">신고 내역이 없습니다</p>
            <p className="text-sm">부적절한 상품 신고 시 이곳에 표시됩니다.</p>
          </div>
        )}

        {/* Categories */}
        {activeTab === 'categories' && (
          <div className="bg-white rounded-2xl border border-[#E8DDD0] p-6">
            <h3 className="font-medium text-sm mb-5">부케 스타일 카테고리</h3>
            <div className="flex flex-wrap gap-2 mb-6">
              {categories.map((cat) => (
                <div key={cat} className="flex items-center gap-1 bg-[#FAF8F5] border border-[#E8DDD0] px-3 py-2 rounded-full">
                  <span className="text-sm text-stone-700">{cat}</span>
                  <button
                    onClick={() => setCategories(categories.filter(c => c !== cat))}
                    className="text-stone-300 hover:text-[#7B2D3E] transition-colors ml-1 text-xs leading-none"
                  >
                    ×
                  </button>
                </div>
              ))}
            </div>
            <div className="flex gap-3">
              <input
                placeholder="새 카테고리 추가"
                value={newCat}
                onChange={(e) => setNewCat(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && newCat.trim()) {
                    setCategories([...categories, newCat.trim()])
                    setNewCat('')
                  }
                }}
                className="border border-[#E8DDD0] rounded-xl px-4 py-2.5 text-sm outline-none focus:border-[#2D4A3E] flex-1"
              />
              <button
                onClick={() => { if (newCat.trim()) { setCategories([...categories, newCat.trim()]); setNewCat('') } }}
                className="bg-[#2D4A3E] text-white px-5 py-2.5 rounded-xl text-sm hover:bg-[#1E3329] transition-colors"
              >
                추가
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

function FilterBtn({ label, count }) {
  return (
    <button className="text-xs px-3 py-1.5 rounded-full border border-[#E8DDD0] text-stone-600 hover:border-[#2D4A3E] hover:text-[#2D4A3E] transition-colors">
      {label} {count > 0 && <span className="text-stone-400">({count})</span>}
    </button>
  )
}
