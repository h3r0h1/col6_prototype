import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { BearIllustration } from '../components/BearIllustration'
import { Card } from '../components/Card'
import { ProgressBar } from '../components/ProgressBar'
import { BottomNav } from '../components/BottomNav'
import { GrowthMomentScreen } from './GrowthMomentScreen'
import { useApp } from '../store/AppContext'
import { mockBear, BOND_THRESHOLD, NEXT_PLAN, PLAN_NAMES, type PlanId } from '../data/mockBear'
import { subscriptions } from '../data/mockSubscriptions'
import { conversations } from '../data/mockConversations'

function BatteryCard({ percentage }: { percentage: number }) {
  const low = percentage <= 30
  const critical = percentage <= 15
  const barColor = critical ? 'bg-red-400' : low ? 'bg-warn' : 'bg-moss'
  const bgClass = low ? 'border border-warn' : ''
  const message = critical
    ? 'Beer heeft bijna geen energie meer. Hij heeft jou nodig.'
    : low
      ? 'Beer is moe. Laad hem op, zodat hij er voor je kan zijn.'
      : 'Beer heeft energie. Praat vandaag met hem.'

  return (
    <Card className={bgClass}>
      <div className="flex items-center gap-2 mb-2">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect x="2" y="7" width="17" height="10" rx="2" stroke="#9B8577" strokeWidth="1.5" />
          <path d="M 19 10 L 22 10 L 22 14 L 19 14" stroke="#9B8577" strokeWidth="1.5" strokeLinecap="round" />
          <rect
            x="4"
            y="9"
            width={Math.max(2, percentage * 0.13)}
            height="6"
            rx="1"
            fill={critical ? '#f87171' : low ? '#F0C080' : '#A8C8A0'}
          />
        </svg>
        <span className="text-sm font-semibold text-brown">Batterij</span>
        <span className="ml-auto text-sm font-bold" style={{ color: critical ? '#f87171' : low ? '#d4a04a' : '#6B9E63' }}>
          {percentage}%
        </span>
      </div>
      <div className="w-full bg-border rounded-full h-2 mb-2 overflow-hidden">
        <div
          className={`${barColor} h-2 rounded-full transition-all duration-500`}
          style={{ width: `${percentage}%` }}
        />
      </div>
      <p className="text-xs text-muted">{message}</p>
    </Card>
  )
}

export function HomeScreen() {
  const { state, dispatch } = useApp()
  const [showGrowth, setShowGrowth] = useState(false)

  const plan: PlanId = state.plan ?? 'M'
  const bondScore = state.bondScore
  const threshold = BOND_THRESHOLD[plan]
  const nextPlan = NEXT_PLAN[plan]
  const progress = plan === 'XL' ? 100 : Math.min(100, (bondScore / threshold) * 100)
  const daysSince = Math.floor((Date.now() - state.lastTalked) / (1000 * 60 * 60 * 24))
  const currentSub = subscriptions.find((s) => s.id === plan)
  const nextSub = subscriptions.find((s) => s.id === nextPlan)

  useEffect(() => {
    if (bondScore >= threshold && !state.hasSeenGrowth && plan !== 'XL') {
      const t = setTimeout(() => setShowGrowth(true), 1600)
      return () => clearTimeout(t)
    }
  }, [bondScore, threshold, state.hasSeenGrowth, plan])

  const handleDismiss = () => {
    setShowGrowth(false)
    dispatch({ type: 'SET_HAS_SEEN_GROWTH', value: true })
  }

  const handleUpgrade = () => {
    setShowGrowth(false)
    dispatch({ type: 'SET_PLAN', plan: nextPlan })
    dispatch({ type: 'SET_HAS_SEEN_GROWTH', value: false })
  }

  return (
    <div className="flex flex-col h-screen bg-cream">
      <div className="flex-1 overflow-y-auto">
        {/* Bear hero */}
        <div className="flex flex-col items-center pt-8 pb-3 px-5">
          <motion.div
            animate={{ y: [0, -5, 0] }}
            transition={{ repeat: Infinity, duration: 4, ease: 'easeInOut' }}
          >
            <BearIllustration
              size={plan}
              mood={mockBear.battery <= 15 ? 'sleeping' : 'happy'}
              px={plan === 'S' ? 80 : plan === 'M' ? 112 : plan === 'L' ? 136 : 164}
            />
          </motion.div>
          <div className="mt-3">
            <span className="text-xs font-semibold uppercase tracking-widest text-muted bg-border px-3 py-1 rounded-full">
              {currentSub?.name}
            </span>
          </div>
        </div>

        <div className="px-4 pb-6 space-y-3">
          {/* Bond score */}
          <Card>
            <div className="flex items-center justify-between mb-2">
              <h2 className="text-sm font-semibold text-brown">Jouw band met Beer</h2>
              <span className="text-sm font-bold text-brown-light">{bondScore} pt</span>
            </div>
            <ProgressBar value={progress} color="bg-peach" />
            <p className="text-xs text-muted mt-2">
              {plan === 'XL'
                ? 'Jullie hebben de sterkste band. Beer is er altijd voor je.'
                : `Nog ${Math.max(0, threshold - bondScore)} punten tot ${nextSub?.name}`}
            </p>
          </Card>

          {/* Battery */}
          <BatteryCard percentage={mockBear.battery} />

          {/* Mood: Beer mist je */}
          {daysSince >= 2 && (
            <Card>
              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-full bg-lavender-light flex items-center justify-center flex-shrink-0">
                  <span className="text-lg" role="img" aria-label="hart">💜</span>
                </div>
                <div>
                  <p className="text-sm font-semibold text-brown">Beer mist je</p>
                  <p className="text-xs text-muted mt-0.5 leading-relaxed">
                    Jullie hebben {daysSince} {daysSince === 1 ? 'dag' : 'dagen'} niet gepraat.
                    Beer wacht op je.
                  </p>
                </div>
              </div>
            </Card>
          )}

          {/* Usage today */}
          <Card>
            <h2 className="text-sm font-semibold text-brown mb-3">Vandaag</h2>
            <div className="grid grid-cols-3 gap-2">
              {[
                { label: 'Gesprekken', value: String(mockBear.conversationsToday) },
                { label: 'Minuten', value: String(mockBear.minutesToday) },
                { label: 'Dagstreak', value: `${mockBear.streakDays} 🔥` },
              ].map(({ label, value }) => (
                <div key={label} className="bg-cream rounded-xl p-3 text-center">
                  <div className="text-xl font-bold text-brown">{value}</div>
                  <div className="text-xs text-muted mt-0.5">{label}</div>
                </div>
              ))}
            </div>
          </Card>

          {/* Schaamtemeter — alleen voor L en XL */}
          {(plan === 'L' || plan === 'XL') && (
            <Card className="bg-lavender-light">
              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-full bg-lavender flex items-center justify-center flex-shrink-0">
                  <span className="text-lg" role="img" aria-label="trofee">🏆</span>
                </div>
                <div>
                  <p className="text-sm font-semibold text-brown">In het openbaar!</p>
                  <p className="text-xs text-muted mt-0.5 leading-relaxed">
                    Je praatte vandaag{' '}
                    <strong className="text-brown">{mockBear.publicTalkCount} keer</strong>{' '}
                    in het openbaar met Beer. Dat is dapper.
                  </p>
                </div>
              </div>
            </Card>
          )}

          {/* Upgrade nudge voor S en M (Future Mundane: altijd zichtbaar) */}
          {plan !== 'XL' && !showGrowth && (
            <button
              onClick={() => setShowGrowth(true)}
              className="w-full text-left"
            >
              <Card className="border border-peach-light hover:border-peach transition-colors">
                <div className="flex items-center gap-3">
                  <BearIllustration size={nextPlan} mood="happy" px={40} />
                  <div className="flex-1 min-w-0">
                    <p className="text-xs text-muted">Jouw volgende stap</p>
                    <p className="text-sm font-semibold text-brown">{PLAN_NAMES[nextPlan]}</p>
                  </div>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path d="M 9 6 L 15 12 L 9 18" stroke="#9B8577" strokeWidth="2" strokeLinecap="round" />
                  </svg>
                </div>
              </Card>
            </button>
          )}

          {/* Recent conversations */}
          <div>
            <h2 className="text-sm font-semibold text-brown mb-2 px-1">Gesprekken</h2>
            <div className="space-y-2">
              {conversations.map((conv) => (
                <Link key={conv.id} to={`/gesprek/${conv.id}`} className="block">
                  <Card>
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-full bg-peach-light flex items-center justify-center flex-shrink-0">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                          <path
                            d="M 4 3 Q 2 3 2 5 L 2 15 Q 2 17 4 17 L 8 17 L 8 21 L 13 17 L 20 17 Q 22 17 22 15 L 22 5 Q 22 3 20 3 Z"
                            fill="#F4A5A0"
                          />
                        </svg>
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-semibold text-brown truncate">{conv.preview}</p>
                        <p className="text-xs text-muted">
                          {conv.date} · {conv.durationMinutes} min
                        </p>
                      </div>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                        <path d="M 9 6 L 15 12 L 9 18" stroke="#9B8577" strokeWidth="2" strokeLinecap="round" />
                      </svg>
                    </div>
                  </Card>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>

      <BottomNav />

      <GrowthMomentScreen
        visible={showGrowth}
        currentPlan={plan}
        nextPlan={nextPlan}
        onDismiss={handleDismiss}
        onUpgrade={handleUpgrade}
      />
    </div>
  )
}
