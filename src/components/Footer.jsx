import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="bg-[#1A1A1A] text-white mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          <div className="md:col-span-1">
            <div className="font-display text-2xl font-light tracking-[0.2em] mb-4">BOUQUÉ</div>
            <p className="text-stone-400 text-sm leading-relaxed">
              웨딩부케 전문 플랫폼.<br />
              당신의 특별한 날을 위한<br />
              완벽한 부케를 찾아드립니다.
            </p>
          </div>

          <div>
            <h4 className="text-xs tracking-widest text-stone-400 mb-4 uppercase">서비스</h4>
            <ul className="space-y-2">
              <li><Link to="/bouquets" className="text-sm text-stone-300 hover:text-white transition-colors">부케 찾기</Link></li>
              <li><Link to="/bouquets?tab=brands" className="text-sm text-stone-300 hover:text-white transition-colors">브랜드 둘러보기</Link></li>
              <li><Link to="/bouquets?tab=favorites" className="text-sm text-stone-300 hover:text-white transition-colors">찜한 부케</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs tracking-widest text-stone-400 mb-4 uppercase">업체 안내</h4>
            <ul className="space-y-2">
              <li><Link to="/vendor" className="text-sm text-stone-300 hover:text-white transition-colors">업체 입점 신청</Link></li>
              <li><Link to="/vendor" className="text-sm text-stone-300 hover:text-white transition-colors">업체 로그인</Link></li>
              <li><span className="text-sm text-stone-500 cursor-not-allowed">입점 가이드</span></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs tracking-widest text-stone-400 mb-4 uppercase">고객센터</h4>
            <ul className="space-y-2">
              <li className="text-sm text-stone-300">contact@bouque.kr</li>
              <li className="text-sm text-stone-300">평일 10:00 – 18:00</li>
              <li className="text-sm text-stone-500">주말·공휴일 휴무</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-stone-800 mt-12 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-xs text-stone-500">© 2024 Bouqué. All rights reserved.</p>
          <div className="flex gap-6">
            <span className="text-xs text-stone-500 cursor-pointer hover:text-stone-300 transition-colors">개인정보처리방침</span>
            <span className="text-xs text-stone-500 cursor-pointer hover:text-stone-300 transition-colors">이용약관</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
