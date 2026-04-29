import { useState } from 'react'
import { Plus, Edit2, Trash2, Eye, Package, MessageCircle, TrendingUp, LogOut } from 'lucide-react'
import { useApp } from '../context/AppContext'
import { bouquets } from '../data/mockData'

const MOCK_PRODUCTS = bouquets.filter((b) => b.brandId === 1).map((b) => ({ ...b }))

export default function VendorPage() {
  const { vendorLoggedIn, currentVendor, vendorLogin, vendorLogout } = useApp()

  if (!vendorLoggedIn) return <AuthPanel onLogin={vendorLogin} />
  return <Dashboard vendor={currentVendor} onLogout={vendorLogout} />
}

function AuthPanel({ onLogin }) {
  const [tab, setTab] = useState('login')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [name, setName] = useState('')
  const [error, setError] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!email || !password) { setError('이메일과 비밀번호를 입력해주세요.'); return }
    if (password.length < 4) { setError('비밀번호는 4자리 이상이어야 합니다.'); return }
    onLogin(email)
  }

  return (
    <div className="min-h-screen bg-[#FAF8F5] flex items-center justify-center px-4 py-20">
      <div className="bg-white rounded-2xl border border-[#E8DDD0] w-full max-w-md p-8">
        <div className="text-center mb-8">
          <div className="font-display text-3xl font-light tracking-[0.2em] text-[#2D4A3E] mb-2">BOUQUÉ</div>
          <p className="text-stone-500 text-sm">업체 전용 포털</p>
        </div>

        <div className="flex rounded-full bg-[#FAF8F5] p-1 mb-8">
          {['login', 'register'].map((t) => (
            <button
              key={t}
              onClick={() => { setTab(t); setError('') }}
              className={`flex-1 py-2.5 rounded-full text-sm font-medium transition-all ${
                tab === t ? 'bg-white text-[#2D4A3E] shadow-sm' : 'text-stone-500'
              }`}
            >
              {t === 'login' ? '로그인' : '회원가입'}
            </button>
          ))}
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {tab === 'register' && (
            <div>
              <label className="block text-xs font-medium text-stone-600 mb-1.5">브랜드명</label>
              <input
                type="text"
                placeholder="브랜드 이름을 입력해주세요"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full border border-[#E8DDD0] rounded-xl px-4 py-3 text-sm outline-none focus:border-[#2D4A3E] transition-colors"
              />
            </div>
          )}
          <div>
            <label className="block text-xs font-medium text-stone-600 mb-1.5">이메일</label>
            <input
              type="email"
              placeholder="이메일 주소"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full border border-[#E8DDD0] rounded-xl px-4 py-3 text-sm outline-none focus:border-[#2D4A3E] transition-colors"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-stone-600 mb-1.5">비밀번호</label>
            <input
              type="password"
              placeholder="비밀번호"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full border border-[#E8DDD0] rounded-xl px-4 py-3 text-sm outline-none focus:border-[#2D4A3E] transition-colors"
            />
          </div>
          {error && <p className="text-sm text-[#7B2D3E]">{error}</p>}
          <button
            type="submit"
            className="w-full bg-[#2D4A3E] text-white py-4 rounded-full text-sm font-medium hover:bg-[#1E3329] transition-colors mt-2"
          >
            {tab === 'login' ? '로그인' : '입점 신청하기'}
          </button>
        </form>

        {tab === 'login' && (
          <p className="text-center text-xs text-stone-400 mt-6">
            아직 계정이 없으신가요?{' '}
            <button onClick={() => setTab('register')} className="text-[#2D4A3E] hover:underline">
              입점 신청
            </button>
          </p>
        )}

        <div className="mt-6 p-4 bg-[#FAF8F5] rounded-xl">
          <p className="text-xs text-stone-400 text-center">테스트 로그인: 아무 이메일 + 비밀번호 4자 이상</p>
        </div>
      </div>
    </div>
  )
}

function Dashboard({ vendor, onLogout }) {
  const [activeTab, setActiveTab] = useState('products')
  const [products, setProducts] = useState(MOCK_PRODUCTS)
  const [showAddForm, setShowAddForm] = useState(false)
  const [editProduct, setEditProduct] = useState(null)
  const [newProduct, setNewProduct] = useState({ name: '', price: '', style: '라운드', flowerType: '생화', region: '서울 강남', description: '' })

  const stats = [
    { label: '등록 상품', value: products.length, icon: <Package className="w-5 h-5" /> },
    { label: '총 찜수', value: products.reduce((a, b) => a + b.likes, 0), icon: <TrendingUp className="w-5 h-5" /> },
    { label: '미확인 문의', value: 3, icon: <MessageCircle className="w-5 h-5" /> },
    { label: '이번 달 조회', value: 1247, icon: <Eye className="w-5 h-5" /> },
  ]

  const handleAddProduct = (e) => {
    e.preventDefault()
    if (!newProduct.name || !newProduct.price) return
    const product = {
      id: Date.now(),
      ...newProduct,
      price: parseInt(newProduct.price),
      brandId: 999,
      brandName: vendor.name,
      colors: ['화이트'],
      useType: ['구매'],
      purpose: ['본식'],
      productionDays: 3,
      deliveryMethod: ['픽업'],
      images: [`https://picsum.photos/seed/new${Date.now()}/600/600`],
      tags: [],
      likes: 0,
      createdAt: new Date().toISOString().split('T')[0],
      status: 'pending',
      isFeatured: false,
      originalPrice: null,
    }
    setProducts([product, ...products])
    setNewProduct({ name: '', price: '', style: '라운드', flowerType: '생화', region: '서울 강남', description: '' })
    setShowAddForm(false)
  }

  const handleDelete = (id) => {
    if (window.confirm('상품을 삭제할까요?')) setProducts(products.filter((p) => p.id !== id))
  }

  const mockInquiries = [
    { id: 1, product: '로맨틱 화이트 피오니 라운드 부케', from: '김**', message: '5월 25일 본식인데 예약 가능한가요?', date: '2024-03-20', read: false },
    { id: 2, product: '대여용 실크 조화 부케', from: '이**', message: '색상 커스텀이 가능한지 문의드려요.', date: '2024-03-19', read: false },
    { id: 3, product: '폭포형 클래식 캐스케이드 부케', from: '박**', message: '부산 배송도 가능한가요?', date: '2024-03-18', read: true },
  ]

  return (
    <div className="bg-[#FAF8F5] min-h-screen">
      {/* Dashboard header */}
      <div className="bg-[#2D4A3E] text-white py-8">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          <div>
            <p className="text-white/60 text-sm mb-1">업체 대시보드</p>
            <h1 className="font-display text-2xl font-light">{vendor.name} 님, 환영합니다 🌸</h1>
          </div>
          <button onClick={onLogout} className="flex items-center gap-2 text-white/70 hover:text-white text-sm transition-colors">
            <LogOut className="w-4 h-4" /> 로그아웃
          </button>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {stats.map((s) => (
            <div key={s.label} className="bg-white rounded-2xl border border-[#E8DDD0] p-5">
              <div className="flex items-center gap-2 text-[#2D4A3E] mb-2">{s.icon}</div>
              <p className="text-2xl font-semibold text-[#1A1A1A]">{s.value.toLocaleString()}</p>
              <p className="text-xs text-stone-400 mt-1">{s.label}</p>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div className="flex gap-1 bg-white rounded-full p-1 border border-[#E8DDD0] w-fit mb-8">
          {['products', 'inquiries'].map((t) => (
            <button
              key={t}
              onClick={() => setActiveTab(t)}
              className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all ${
                activeTab === t ? 'bg-[#2D4A3E] text-white' : 'text-stone-500 hover:text-stone-700'
              }`}
            >
              {t === 'products' ? `상품 관리 (${products.length})` : `문의 내역 (${mockInquiries.filter(i => !i.read).length})`}
            </button>
          ))}
        </div>

        {activeTab === 'products' && (
          <div>
            <div className="flex justify-end mb-5">
              <button
                onClick={() => setShowAddForm(!showAddForm)}
                className="flex items-center gap-2 bg-[#2D4A3E] text-white px-5 py-3 rounded-full text-sm hover:bg-[#1E3329] transition-colors"
              >
                <Plus className="w-4 h-4" /> 상품 등록
              </button>
            </div>

            {showAddForm && (
              <form onSubmit={handleAddProduct} className="bg-white rounded-2xl border border-[#E8DDD0] p-6 mb-6">
                <h3 className="font-medium text-sm mb-5">새 부케 상품 등록</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                  <input
                    placeholder="상품명 *"
                    value={newProduct.name}
                    onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })}
                    className="border border-[#E8DDD0] rounded-xl px-4 py-3 text-sm outline-none focus:border-[#2D4A3E]"
                  />
                  <input
                    placeholder="가격 (숫자만) *"
                    value={newProduct.price}
                    onChange={(e) => setNewProduct({ ...newProduct, price: e.target.value.replace(/[^0-9]/g, '') })}
                    className="border border-[#E8DDD0] rounded-xl px-4 py-3 text-sm outline-none focus:border-[#2D4A3E]"
                  />
                  <select value={newProduct.style} onChange={(e) => setNewProduct({ ...newProduct, style: e.target.value })}
                    className="border border-[#E8DDD0] rounded-xl px-4 py-3 text-sm outline-none focus:border-[#2D4A3E]">
                    {['라운드', '캐스케이드', '보태니컬', '클러치', '미니'].map((s) => <option key={s}>{s}</option>)}
                  </select>
                  <select value={newProduct.flowerType} onChange={(e) => setNewProduct({ ...newProduct, flowerType: e.target.value })}
                    className="border border-[#E8DDD0] rounded-xl px-4 py-3 text-sm outline-none focus:border-[#2D4A3E]">
                    {['생화', '조화'].map((s) => <option key={s}>{s}</option>)}
                  </select>
                </div>
                <textarea
                  placeholder="상품 설명"
                  value={newProduct.description}
                  onChange={(e) => setNewProduct({ ...newProduct, description: e.target.value })}
                  rows={3}
                  className="w-full border border-[#E8DDD0] rounded-xl px-4 py-3 text-sm outline-none focus:border-[#2D4A3E] resize-none mb-4"
                />
                <div className="flex gap-3">
                  <button type="submit" className="bg-[#2D4A3E] text-white px-6 py-3 rounded-full text-sm hover:bg-[#1E3329] transition-colors">등록하기</button>
                  <button type="button" onClick={() => setShowAddForm(false)} className="border border-[#E8DDD0] text-stone-600 px-6 py-3 rounded-full text-sm hover:bg-stone-50 transition-colors">취소</button>
                </div>
              </form>
            )}

            <div className="space-y-3">
              {products.map((p) => (
                <div key={p.id} className="bg-white rounded-2xl border border-[#E8DDD0] p-5 flex items-center gap-4">
                  <img src={p.images[0]} alt={p.name} className="w-16 h-16 rounded-xl object-cover flex-shrink-0" />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <p className="font-medium text-sm text-[#1A1A1A] truncate">{p.name}</p>
                      <span className={`text-xs px-2 py-0.5 rounded-full flex-shrink-0 ${
                        p.status === 'approved' ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'
                      }`}>
                        {p.status === 'approved' ? '승인됨' : '검토 중'}
                      </span>
                    </div>
                    <p className="text-sm font-medium text-[#2D4A3E]">₩{p.price.toLocaleString()}</p>
                    <p className="text-xs text-stone-400">{p.style} · {p.flowerType} · 찜 {p.likes}</p>
                  </div>
                  <div className="flex items-center gap-2 flex-shrink-0">
                    <button className="p-2 text-stone-400 hover:text-[#2D4A3E] transition-colors"><Edit2 className="w-4 h-4" /></button>
                    <button onClick={() => handleDelete(p.id)} className="p-2 text-stone-400 hover:text-[#7B2D3E] transition-colors"><Trash2 className="w-4 h-4" /></button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'inquiries' && (
          <div className="space-y-3">
            {mockInquiries.map((inq) => (
              <div key={inq.id} className={`bg-white rounded-2xl border p-5 ${!inq.read ? 'border-[#2D4A3E]' : 'border-[#E8DDD0]'}`}>
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <div className="flex items-center gap-2">
                      <p className="font-medium text-sm text-[#1A1A1A]">{inq.from}</p>
                      {!inq.read && <span className="text-xs bg-[#2D4A3E] text-white px-2 py-0.5 rounded-full">NEW</span>}
                    </div>
                    <p className="text-xs text-stone-400 mt-0.5">{inq.product}</p>
                  </div>
                  <p className="text-xs text-stone-400">{inq.date}</p>
                </div>
                <p className="text-sm text-stone-700 bg-[#FAF8F5] rounded-xl px-4 py-3">{inq.message}</p>
                <button className="mt-3 text-xs text-[#2D4A3E] hover:underline">답장하기</button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
