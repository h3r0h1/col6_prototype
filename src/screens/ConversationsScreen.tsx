import { Link } from 'react-router-dom'
import { Card } from '../components/Card'
import { BottomNav } from '../components/BottomNav'
import { conversations } from '../data/mockConversations'

export function ConversationsScreen() {
  return (
    <div className="flex flex-col h-screen bg-cream">
      <div className="flex-1 overflow-y-auto">
        <div className="px-5 pt-8 pb-4">
          <h1 className="text-2xl font-bold text-brown">Gesprekken</h1>
        </div>

        <div className="px-4 pb-4 space-y-2">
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
                      {conv.date} · {conv.timeStart} · {conv.durationMinutes} min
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
        <p className="text-xs text-muted/50 text-center px-5 pb-6">
          Speculatief ontwerp, geen echte hulp. Bij nood: bel 113.
        </p>
      </div>

      <BottomNav />
    </div>
  )
}
