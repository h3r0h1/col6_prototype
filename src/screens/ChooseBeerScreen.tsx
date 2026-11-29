import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { BearIllustration } from '../components/BearIllustration'
import { subscriptions } from '../data/mockSubscriptions'
import type { PlanId } from '../data/mockBear'
import { useApp } from '../store/AppContext'

const BEAR_PX: Record<PlanId, number> = { S: 36, M: 50, L: 64, XL: 78 }

export function ChooseBeerScreen() {
  const [selected, setSelected] = useState<PlanId>('M')
  const { dispatch } = useApp()
  const navigate = useNavigate()

  const handleChoose = () => {
    dispatch({ type: 'SET_PLAN', plan: selected })
    navigate('/home')
  }

  const selectedSub = subscriptions.find((s) => s.id === selected)

  return (
    <div className="min-h-screen bg-cream flex flex-col">
      {/* Header */}
      <div className="px-5 pt-8 pb-4">
        <h1 className="text-2xl font-bold text-brown mb-1">Kies jouw Beer</h1>
        <p className="text-sm text-muted">Jij bepaalt hoe dichtbij Beer is.</p>
      </div>

      {/* Plan cards */}
      <div className="flex-1 overflow-y-auto px-5 pb-6 space-y-3">
        {subscriptions.map((sub) => {
          const isSelected = selected === sub.id
          return (
            <button
              key={sub.id}
              onClick={() => setSelected(sub.id)}
              className={`w-full text-left rounded-2xl p-4 border-2 transition-all active:scale-[0.98] ${
                isSelected
                  ? 'bg-peach-light border-peach'
                  : 'bg-card border-transparent shadow-sm'
              }`}
            >
              <div className="flex items-center gap-4">
                <div className="flex-shrink-0">
                  <BearIllustration size={sub.id} mood="happy" px={BEAR_PX[sub.id]} />
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-0.5">
                    <span className="font-bold text-brown text-base">{sub.name}</span>
                    {sub.popular && (
                      <span className="bg-lavender text-brown text-xs px-2 py-0.5 rounded-full font-semibold">
                        Populair
                      </span>
                    )}
                    {isSelected && (
                      <span className="ml-auto flex-shrink-0">
                        <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
                          <circle cx="11" cy="11" r="11" fill="#A67B5B" />
                          <path
                            d="M 7 11 L 10 14 L 15 8"
                            stroke="white"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-muted mb-1.5 truncate">{sub.tagline}</p>
                  <div className="flex items-baseline gap-1">
                    <span className="font-bold text-brown text-lg leading-none">{sub.price}</span>
                    {sub.price !== 'Gratis' && (
                      <span className="text-xs text-muted">{sub.priceNote}</span>
                    )}
                  </div>
                  {sub.price === 'Gratis' && (
                    <p className="text-xs text-moss font-semibold mt-0.5">{sub.priceNote}</p>
                  )}
                </div>
              </div>

              {isSelected && (
                <ul className="mt-3 pt-3 space-y-1.5" style={{ borderTop: '1px solid rgba(164,123,91,0.2)' }}>
                  {sub.features.map((f) => (
                    <li key={f} className="text-xs text-brown flex items-center gap-2">
                      <span className="text-brown-light font-bold">✓</span>
                      {f}
                    </li>
                  ))}
                </ul>
              )}
            </button>
          )
        })}
      </div>

      {/* Fixed CTA */}
      <div className="flex-shrink-0 px-5 py-4 bg-cream border-t border-border">
        <button
          onClick={handleChoose}
          className="w-full bg-brown text-cream font-bold text-base py-4 rounded-xl active:scale-[0.98] transition-transform"
        >
          Kies {selectedSub?.name}
        </button>
        {selected === 'S' && (
          <p className="text-xs text-center text-muted mt-2">
            Vergoed via je basisverzekering. Geen kosten.
          </p>
        )}
      </div>
    </div>
  )
}
