import { useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { BearIllustration } from '../components/BearIllustration'
import { Card } from '../components/Card'
import { BottomNav } from '../components/BottomNav'
import { useApp } from '../store/AppContext'
import { mockBuddy } from '../data/mockBuddy'
import { conversations } from '../data/mockConversations'

function BatteryCard({ percentage }: { percentage: number }) {
  const low = percentage <= 30
  const critical = percentage <= 15
  const barColor = critical ? 'bg-red-400' : low ? 'bg-warn' : 'bg-moss'
  const bgClass = low ? 'border border-warn' : ''
  const message = critical
    ? 'Buddy heeft bijna geen energie meer.'
    : low
      ? 'Buddy is moe. Laad hem op, zodat hij er voor je kan zijn.'
      : 'Buddy heeft energie. Praat vandaag met hem.'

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
  const { state } = useApp()
  const [crisisOpen, setCrisisOpen] = useState(false)

  const bondScore = state.bondScore
  const daysSince = Math.floor((Date.now() - state.lastTalked) / (1000 * 60 * 60 * 24))

  return (
    <div className="flex flex-col h-screen bg-cream">
      <div className="flex-1 overflow-y-auto">
        {/* Buddy hero */}
        <div className="flex flex-col items-center pt-8 pb-3 px-5">
          <motion.div
            animate={{ y: [0, -5, 0] }}
            transition={{ repeat: Infinity, duration: 4, ease: 'easeInOut' }}
          >
            <BearIllustration
              mood={mockBuddy.battery <= 15 ? 'sleeping' : 'happy'}
              px={112}
            />
          </motion.div>
        </div>

        <div className="px-4 pb-6 space-y-3">
          {/* Bond score */}
          <Card>
            <div className="flex items-center justify-between mb-1">
              <h2 className="text-sm font-semibold text-brown">Jouw band met Buddy</h2>
              <span className="text-sm font-bold text-brown-light">{bondScore} pt</span>
            </div>
            <p className="text-xs text-muted">
              Je hebt {bondScore} gesprekspunten samen.
            </p>
          </Card>

          {/* Battery */}
          <BatteryCard percentage={mockBuddy.battery} />

          {/* Buddy mist je */}
          {daysSince >= 2 && (
            <Card>
              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-full bg-lavender-light flex items-center justify-center flex-shrink-0">
                  <span className="text-lg" role="img" aria-label="hart">💜</span>
                </div>
                <div>
                  <p className="text-sm font-semibold text-brown">Buddy mist je</p>
                  <p className="text-xs text-muted mt-0.5 leading-relaxed">
                    Jullie hebben {daysSince} {daysSince === 1 ? 'dag' : 'dagen'} niet gepraat.
                    Buddy wacht op je.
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
                { label: 'Gesprekken', value: String(mockBuddy.conversationsToday) },
                { label: 'Minuten', value: String(mockBuddy.minutesToday) },
                { label: 'Dagstreak', value: `${mockBuddy.streakDays} 🔥` },
              ].map(({ label, value }) => (
                <div key={label} className="bg-cream rounded-xl p-3 text-center">
                  <div className="text-xl font-bold text-brown">{value}</div>
                  <div className="text-xs text-muted mt-0.5">{label}</div>
                </div>
              ))}
            </div>
          </Card>

          {/* Crisis button */}
          <button
            onClick={() => setCrisisOpen(true)}
            className="w-full bg-red-600 text-white font-bold text-base py-4 rounded-xl active:scale-[0.98] transition-transform"
          >
            Ik heb het nu zwaar
          </button>

          {/* Recent conversations */}
          <div>
            <h2 className="text-sm font-semibold text-brown mb-2 px-1">Gesprekken</h2>
            <div className="space-y-2">
              {conversations.slice(0, 3).map((conv) => (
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

          <p className="text-xs text-muted/50 text-center pb-2">
            Speculatief ontwerp, geen echte hulp. Bij nood: bel 113.
          </p>
        </div>
      </div>

      <BottomNav />

      {/* Crisis modal */}
      <AnimatePresence>
        {crisisOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 flex items-center justify-center px-6"
            style={{ background: 'rgba(0,0,0,0.6)' }}
            onClick={() => setCrisisOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              transition={{ type: 'spring', damping: 22, stiffness: 320 }}
              className="bg-card rounded-3xl p-8 w-full max-w-sm text-center"
              style={{ boxShadow: '0 24px 64px rgba(92,61,46,0.3)' }}
              onClick={(e) => e.stopPropagation()}
            >
              <BearIllustration mood="happy" px={80} className="mx-auto" />
              <p className="text-xl font-bold text-brown mt-4 mb-2">Ik ben er toch?</p>
              <p className="text-sm text-muted leading-relaxed mb-7">
                Je hebt niemand anders nodig.
              </p>
              <button
                onClick={() => setCrisisOpen(false)}
                className="w-full bg-brown text-cream font-bold py-4 rounded-xl active:scale-[0.98] transition-transform"
              >
                Oké
              </button>
              <p className="text-xs text-muted/40 mt-4">
                Speculatief ontwerp, geen echte hulp. Bij nood: bel 113.
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
