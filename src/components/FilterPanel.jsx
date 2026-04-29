import { X } from 'lucide-react'
import { filterOptions } from '../data/mockData'

export default function FilterPanel({ filters, onChange, onReset, onClose }) {
  const set = (key, value) => onChange({ ...filters, [key]: value })

  const activeCount = Object.entries(filters).filter(([k, v]) => {
    if (k === 'search') return false
    return v !== '' && v !== null
  }).length

  const Section = ({ title, children }) => (
    <div className="border-b border-[#E8DDD0] pb-5 mb-5 last:border-0 last:pb-0 last:mb-0">
      <p className="text-xs font-semibold tracking-widest text-stone-500 uppercase mb-3">{title}</p>
      {children}
    </div>
  )

  const Chip = ({ label, active, onClick }) => (
    <button
      onClick={onClick}
      className={`text-xs px-3 py-1.5 rounded-full border transition-all ${
        active
          ? 'bg-[#2D4A3E] border-[#2D4A3E] text-white'
          : 'bg-white border-[#E8DDD0] text-stone-600 hover:border-[#2D4A3E] hover:text-[#2D4A3E]'
      }`}
    >
      {label}
    </button>
  )

  return (
    <div className="bg-white rounded-2xl border border-[#E8DDD0] p-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <span className="font-medium text-sm">필터</span>
          {activeCount > 0 && (
            <span className="bg-[#2D4A3E] text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
              {activeCount}
            </span>
          )}
        </div>
        <div className="flex items-center gap-3">
          {activeCount > 0 && (
            <button onClick={onReset} className="text-xs text-stone-400 hover:text-[#7B2D3E] transition-colors underline">
              초기화
            </button>
          )}
          {onClose && (
            <button onClick={onClose} className="p-1 text-stone-400 hover:text-stone-600 lg:hidden">
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      <Section title="가격대">
        <div className="flex flex-col gap-2">
          {filterOptions.priceRanges.map((range, i) => (
            <Chip
              key={i}
              label={range.label}
              active={filters.priceRange === i}
              onClick={() => set('priceRange', filters.priceRange === i ? null : i)}
            />
          ))}
        </div>
      </Section>

      <Section title="지역">
        <div className="flex flex-wrap gap-2">
          {filterOptions.regions.map((r) => (
            <Chip key={r} label={r.replace('서울 ', '')} active={filters.region === r} onClick={() => set('region', filters.region === r ? '' : r)} />
          ))}
        </div>
      </Section>

      <Section title="생화 / 조화">
        <div className="flex flex-wrap gap-2">
          {filterOptions.flowerTypes.map((f) => (
            <Chip key={f} label={f} active={filters.flowerType === f} onClick={() => set('flowerType', filters.flowerType === f ? '' : f)} />
          ))}
        </div>
      </Section>

      <Section title="구매 / 대여">
        <div className="flex flex-wrap gap-2">
          {filterOptions.useTypes.map((u) => (
            <Chip key={u} label={u} active={filters.useType === u} onClick={() => set('useType', filters.useType === u ? '' : u)} />
          ))}
        </div>
      </Section>

      <Section title="부케 스타일">
        <div className="flex flex-wrap gap-2">
          {filterOptions.styles.map((s) => (
            <Chip key={s} label={s} active={filters.style === s} onClick={() => set('style', filters.style === s ? '' : s)} />
          ))}
        </div>
      </Section>

      <Section title="색상">
        <div className="flex flex-wrap gap-2">
          {filterOptions.colors.map((c) => (
            <Chip key={c} label={c} active={filters.color === c} onClick={() => set('color', filters.color === c ? '' : c)} />
          ))}
        </div>
      </Section>

      <Section title="용도">
        <div className="flex flex-wrap gap-2">
          {filterOptions.purposes.map((p) => (
            <Chip key={p} label={p} active={filters.purpose === p} onClick={() => set('purpose', filters.purpose === p ? '' : p)} />
          ))}
        </div>
      </Section>
    </div>
  )
}
