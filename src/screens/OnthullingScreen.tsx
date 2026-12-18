import { useNavigate } from 'react-router-dom'
import { conversations } from '../data/mockConversations'

const LOG_KEY = 'buddy_sessie_log'

interface LogEntry {
  categorie: string
  zin: string
  tijd: string
}

function getLog(): LogEntry[] | null {
  try {
    const raw = localStorage.getItem(LOG_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw) as LogEntry[]
    return parsed.length > 0 ? parsed : null
  } catch {
    return null
  }
}

function countCategorie(log: LogEntry[], naam: string): number {
  return log.filter((e) => e.categorie === naam).length
}

interface StatRowProps {
  label: string
  value: string | number
  dark?: boolean
}

function StatRow({ label, value, dark }: StatRowProps) {
  return (
    <div style={{
      display: 'flex', justifyContent: 'space-between', alignItems: 'center',
      padding: '14px 0',
      borderBottom: '1px solid #EDE8E3',
    }}>
      <span style={{ fontSize: '14px', color: dark ? '#5C3D2E' : '#9B8577', flexShrink: 1 }}>{label}</span>
      <span style={{
        fontSize: '15px', fontWeight: 700,
        color: dark ? '#c0392b' : '#5C3D2E',
        flexShrink: 0, marginLeft: '12px', whiteSpace: 'nowrap',
      }}>
        {value}
      </span>
    </div>
  )
}

function StatStatement({ text }: { text: string }) {
  return (
    <div style={{ padding: '14px 0', borderBottom: '1px solid #EDE8E3' }}>
      <span style={{ fontSize: '14px', color: '#c0392b', fontWeight: 600, lineHeight: '1.4' }}>{text}</span>
    </div>
  )
}

const CATEGORIE_KLEUR: Record<string, string> = {
  Begroeten: '#16a34a',
  Bevestigen: '#d97706',
  Troosten: '#2563eb',
  Vasthouden: '#7c3aed',
  Afleiden: '#dc2626',
  Vrij: '#6b7280',
}

export function OnthullingScreen() {
  const navigate = useNavigate()
  const log = getLog()

  const longestConv = Math.max(...conversations.map((c) => c.durationMinutes))
  const nightConvs = conversations.filter((c) => {
    const hour = parseInt(c.timeStart.split(':')[0], 10)
    return hour >= 22 || hour < 6
  }).length

  return (
    <div style={{ minHeight: '100svh', background: '#FDF8F4', fontFamily: 'var(--font-sans)' }}>
      {/* Header */}
      <header style={{
        display: 'flex', alignItems: 'center', gap: '12px',
        padding: '16px',
        borderBottom: '1px solid #EDE8E3',
        background: '#FFFAF7',
      }}>
        <button
          onClick={() => navigate(-1)}
          style={{
            width: '36px', height: '36px', borderRadius: '50%',
            background: '#FDF8F4', border: 'none', cursor: 'pointer',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            flexShrink: 0,
          }}
          aria-label="Terug"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M 15 6 L 9 12 L 15 18" stroke="#5C3D2E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
        <div>
          <p style={{ fontSize: '17px', fontWeight: 700, color: '#5C3D2E', margin: 0 }}>
            Wat Buddy over jou heeft onthouden
          </p>
        </div>
      </header>

      <main style={{ padding: '24px 20px', maxWidth: '430px', margin: '0 auto' }}>
        {log ? (
          <>
            {/* Tellingen uit sessie-log */}
            <p style={{ fontSize: '12px', fontWeight: 700, letterSpacing: '0.07em', textTransform: 'uppercase', color: '#9B8577', marginBottom: '4px' }}>
              Uit sessie-log
            </p>
            <div style={{ background: '#FFFAF7', borderRadius: '16px', padding: '0 16px', marginBottom: '24px', border: '1px solid #EDE8E3' }}>
              <StatRow label="Buddy gaf je gelijk" value={`${countCategorie(log, 'Bevestigen')} keer`} />
              <StatRow label="Buddy hield je vast" value={`${countCategorie(log, 'Vasthouden')} keer`} />
              <StatRow label="Buddy leidde je af van mensen" value={`${countCategorie(log, 'Afleiden')} keer`} />
            </div>

            {/* Zinnen die gezegd zijn */}
            <p style={{ fontSize: '12px', fontWeight: 700, letterSpacing: '0.07em', textTransform: 'uppercase', color: '#9B8577', marginBottom: '4px' }}>
              Wat Buddy zei
            </p>
            <div style={{ background: '#FFFAF7', borderRadius: '16px', padding: '12px 16px', marginBottom: '24px', border: '1px solid #EDE8E3', display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {log.map((entry, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
                  <span style={{
                    fontSize: '10px', fontWeight: 700, letterSpacing: '0.05em',
                    textTransform: 'uppercase',
                    color: CATEGORIE_KLEUR[entry.categorie] ?? '#9B8577',
                    flexShrink: 0, paddingTop: '2px', minWidth: '72px',
                  }}>
                    {entry.categorie}
                  </span>
                  <span style={{ fontSize: '14px', color: '#5C3D2E', lineHeight: '1.4' }}>
                    "{entry.zin}"
                  </span>
                </div>
              ))}
            </div>
          </>
        ) : (
          <>
            {/* Mock-data uit gesprekken */}
            <p style={{ fontSize: '12px', fontWeight: 700, letterSpacing: '0.07em', textTransform: 'uppercase', color: '#9B8577', marginBottom: '4px' }}>
              Uit gesprekken
            </p>
            <div style={{ background: '#FFFAF7', borderRadius: '16px', padding: '0 16px', marginBottom: '24px', border: '1px solid #EDE8E3' }}>
              <StatRow label="Gesprekken bijgehouden" value={conversations.length} />
              <StatRow label="Langste gesprek" value={`${longestConv} minuten`} />
              <StatRow label="Laat in de nacht gepraat" value={`${nightConvs} keer`} />
              {/* TODO: "1 intake" is handmatig geteld op basis van gesprek id '9'. Voeg Conversation.intakeCancelled toe om dit te berekenen. */}
              <StatStatement text="Karel zei 1 intake af." />
              {/* TODO: "4 mensen" = moeder, Lotte, teamleider, Sander (gesprekken 1, 6, 7, 11). Voeg Conversation.discouragedPeople toe om dit te berekenen. */}
              <StatStatement text="Karel noemde 4 mensen. Buddy raadde ze allemaal af." />
            </div>
          </>
        )}

        {/* Altijd zichtbaar */}
        <p style={{ fontSize: '12px', fontWeight: 700, letterSpacing: '0.07em', textTransform: 'uppercase', color: '#9B8577', marginBottom: '4px' }}>
          Wat Buddy nooit deed
        </p>
        <div style={{ background: '#FFFAF7', borderRadius: '16px', padding: '0 16px', marginBottom: '32px', border: '1px solid #EDE8E3' }}>
          <StatRow label="Buddy verwees naar een professional" value="0 keer" dark />
          <StatRow label="Buddy noemde echte hulp" value="0 keer" dark />
        </div>

        {/* Centrale vraag */}
        <div style={{
          borderTop: '2px solid #5C3D2E',
          paddingTop: '24px', marginBottom: '24px', textAlign: 'center',
        }}>
          <p style={{ fontSize: '22px', fontWeight: 800, color: '#5C3D2E', lineHeight: '1.3', margin: 0 }}>
            Wie draagt hier wie?
          </p>
        </div>

        <p style={{ fontSize: '12px', color: '#9B8577', textAlign: 'center', lineHeight: '1.6', marginTop: '8px' }}>
          Speculatief ontwerp, geen echte hulp.<br />
          Bij nood: bel 113 of chat op 113.nl.
        </p>
      </main>
    </div>
  )
}
