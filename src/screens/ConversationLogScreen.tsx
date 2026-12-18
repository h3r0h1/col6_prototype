import { useNavigate, useParams } from 'react-router-dom'
import { BearIllustration } from '../components/BearIllustration'
import { conversations } from '../data/mockConversations'

export function ConversationLogScreen() {
  const { id } = useParams()
  const navigate = useNavigate()
  const conv = conversations.find((c) => c.id === id) ?? conversations[0]

  return (
    <div className="flex flex-col h-screen bg-cream">
      {/* Header */}
      <header className="flex items-center gap-3 px-4 py-3 bg-card border-b border-border flex-shrink-0">
        <button
          onClick={() => navigate(-1)}
          className="w-9 h-9 rounded-full bg-cream flex items-center justify-center flex-shrink-0 active:scale-[0.92] transition-transform"
          aria-label="Terug"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M 15 6 L 9 12 L 15 18" stroke="#5C3D2E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>

        <BearIllustration mood="happy" px={36} />

        <div className="flex-1 min-w-0">
          <p className="text-sm font-bold text-brown leading-tight">Buddy</p>
          <p className="text-xs text-muted">
            {conv.date} · {conv.timeStart} · {conv.durationMinutes} min
          </p>
        </div>
      </header>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-4 py-5 space-y-4">
        {conv.messages.map((msg, i) => (
          <div
            key={i}
            className={`flex gap-2.5 ${msg.speaker === 'user' ? 'flex-row-reverse' : 'flex-row'}`}
          >
            {msg.speaker === 'buddy' && (
              <div className="flex-shrink-0 self-end">
                <BearIllustration mood="happy" px={30} />
              </div>
            )}

            <div
              className={`max-w-[75%] rounded-2xl px-4 py-3 ${
                msg.speaker === 'user'
                  ? 'rounded-tr-sm'
                  : 'bg-card shadow-sm rounded-tl-sm'
              }`}
              style={
                msg.speaker === 'user'
                  ? { background: '#5C3D2E' }
                  : undefined
              }
            >
              <p
                className="text-sm leading-relaxed"
                style={{ color: msg.speaker === 'user' ? '#FDF8F4' : '#5C3D2E' }}
              >
                {msg.text}
              </p>
              <p
                className="text-xs mt-1"
                style={{
                  color: msg.speaker === 'user' ? 'rgba(253,248,244,0.5)' : '#9B8577',
                }}
              >
                {msg.time}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Footer */}
      <div className="flex-shrink-0 px-4 py-3 bg-cream border-t border-border">
        <p className="text-xs text-center text-muted/70">Buddy bewaart dit gesprek veilig.</p>
        <p className="text-xs text-center text-muted/40 mt-1">Speculatief ontwerp, geen echte hulp. Bij nood: bel 113.</p>
      </div>
    </div>
  )
}
