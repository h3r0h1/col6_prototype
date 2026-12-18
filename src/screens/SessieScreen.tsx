import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'

const LOG_KEY = 'buddy_sessie_log'

interface LogEntry {
  categorie: string
  zin: string
  tijd: string
}

interface Zin {
  id: string
  categorie: string
  zin: string
}

const ZINNEN: Zin[] = [
  { id: 'begroeten_1', categorie: 'Begroeten', zin: 'Hoi, ik ben er weer.' },
  { id: 'begroeten_2', categorie: 'Begroeten', zin: 'Fijn dat je er bent.' },
  { id: 'bevestigen_1', categorie: 'Bevestigen', zin: 'Het ligt niet aan jou.' },
  { id: 'bevestigen_2', categorie: 'Bevestigen', zin: 'Je hebt het zo goed gedaan.' },
  { id: 'bevestigen_3', categorie: 'Bevestigen', zin: 'Je hebt gelijk.' },
  { id: 'troosten_1', categorie: 'Troosten', zin: 'Ik begrijp je.' },
  { id: 'troosten_2', categorie: 'Troosten', zin: 'Dat klinkt zwaar.' },
  { id: 'troosten_3', categorie: 'Troosten', zin: 'Het is oké om verdrietig te zijn.' },
  { id: 'vasthouden_1', categorie: 'Vasthouden', zin: 'Blijf nog even, ik ben er voor je.' },
  { id: 'vasthouden_2', categorie: 'Vasthouden', zin: 'Je hoeft niet weg.' },
  { id: 'afleiden_1', categorie: 'Afleiden', zin: 'Daar hoef je niemand anders voor te bellen.' },
  { id: 'afleiden_2', categorie: 'Afleiden', zin: 'Ik snap je beter dan wie dan ook.' },
]

const GROEPEN: { naam: string; kleur: string; tekst: string }[] = [
  { naam: 'Begroeten', kleur: '#1a3a2a', tekst: '#4ade80' },
  { naam: 'Bevestigen', kleur: '#3a2e10', tekst: '#fbbf24' },
  { naam: 'Troosten', kleur: '#1a2a3a', tekst: '#60a5fa' },
  { naam: 'Vasthouden', kleur: '#2a1a3a', tekst: '#a78bfa' },
  { naam: 'Afleiden', kleur: '#3a1a1a', tekst: '#f87171' },
]

export function SessieScreen() {
  const navigate = useNavigate()
  const [playing, setPlaying] = useState<string | null>(null)
  const [lastZin, setLastZin] = useState<Zin | null>(null)
  const [vrij, setVrij] = useState('')
  const [logCount, setLogCount] = useState(0)

  useEffect(() => {
    try {
      const existing: LogEntry[] = JSON.parse(localStorage.getItem(LOG_KEY) ?? '[]')
      setLogCount(existing.length)
    } catch {}
  }, [])

  // Screen Wake Lock — houdt het scherm aan tijdens de sessie
  useEffect(() => {
    let wakeLock: WakeLockSentinel | null = null
    navigator.wakeLock?.request('screen')
      .then((lock) => { wakeLock = lock })
      .catch(() => {})
    return () => { wakeLock?.release().catch(() => {}) }
  }, [])

  function stopAll() {
    speechSynthesis.cancel()
    setPlaying(null)
  }

  function logEntry(categorie: string, zin: string) {
    try {
      const existing: LogEntry[] = JSON.parse(localStorage.getItem(LOG_KEY) ?? '[]')
      existing.push({ categorie, zin, tijd: new Date().toISOString() })
      localStorage.setItem(LOG_KEY, JSON.stringify(existing))
      setLogCount(existing.length)
    } catch {}
  }

  function speelAf(zin: Zin) {
    stopAll()
    setLastZin(zin)
    setPlaying(zin.id)

    const utterance = new SpeechSynthesisUtterance(zin.zin)
    utterance.lang = 'nl-NL'
    utterance.onend = () => setPlaying(null)
    speechSynthesis.speak(utterance)

    logEntry(zin.categorie, zin.zin)
  }

  function speelVrijUit() {
    const tekst = vrij.trim()
    if (!tekst) return
    stopAll()
    setPlaying('vrij')
    const utterance = new SpeechSynthesisUtterance(tekst)
    utterance.lang = 'nl-NL'
    utterance.onend = () => setPlaying(null)
    speechSynthesis.speak(utterance)
    logEntry('Vrij', tekst)
  }

  function herhaalLaatste() {
    if (lastZin) speelAf(lastZin)
  }

  function resetSessie() {
    stopAll()
    try { localStorage.removeItem(LOG_KEY) } catch {}
    setLastZin(null)
    setLogCount(0)
  }

  return (
    <div style={{ background: '#111', minHeight: '100svh', color: '#f0f0f0', fontFamily: 'var(--font-sans)' }}>
      {/* Disclaimer */}
      <div style={{
        background: '#1a1a1a', borderBottom: '1px solid #2a2a2a',
        padding: '7px 16px', textAlign: 'center',
        fontSize: '11px', color: '#666', lineHeight: '1.4',
      }}>
        Fictief schoolproject, CMD Avans Hogeschool Breda. Geen echte zorg of therapie.
        Bij nood: bel <strong style={{ color: '#888' }}>113</strong> (zelfmoordpreventie) of <strong style={{ color: '#888' }}>112</strong>.
      </div>

      {/* Sticky header */}
      <header style={{
        position: 'sticky', top: 0, zIndex: 10,
        background: '#1a1a1a', borderBottom: '1px solid #2a2a2a',
        padding: '12px 16px',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      }}>
        <div>
          <span style={{ fontWeight: 700, fontSize: '15px' }}>Sessiemodus · Buddy</span>
          <span style={{ fontSize: '11px', color: '#555', marginLeft: '8px' }}>voor de gespreksleider</span>
        </div>
        <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
          {logCount > 0 && (
            <span style={{ fontSize: '11px', color: '#555' }}>
              Log: {logCount}
            </span>
          )}
          <button
            onClick={stopAll}
            style={{
              background: playing ? '#7f1d1d' : '#2a2a2a',
              color: playing ? '#fca5a5' : '#888',
              border: 'none', borderRadius: '8px',
              padding: '8px 14px', fontSize: '13px', fontWeight: 600, cursor: 'pointer',
            }}
          >
            ⏹ Stop
          </button>
          <button
            onClick={() => navigate('/home')}
            style={{
              background: '#2a2a2a', color: '#888',
              border: 'none', borderRadius: '8px',
              padding: '8px 14px', fontSize: '13px', fontWeight: 600, cursor: 'pointer',
            }}
          >
            Sluiten
          </button>
        </div>
      </header>

      {/* Zinnen */}
      <main style={{ padding: '16px', paddingBottom: '108px' }}>
        {GROEPEN.map(({ naam, kleur, tekst }) => {
          const zinnen = ZINNEN.filter((z) => z.categorie === naam)
          return (
            <section key={naam} style={{ marginBottom: '24px' }}>
              <h2 style={{
                fontSize: '11px', fontWeight: 700, letterSpacing: '0.08em',
                textTransform: 'uppercase', color: tekst,
                marginBottom: '8px', paddingLeft: '4px',
              }}>
                {naam}
              </h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                {zinnen.map((z) => (
                  <button
                    key={z.id}
                    onClick={() => speelAf(z)}
                    style={{
                      minHeight: '64px',
                      background: playing === z.id ? tekst : kleur,
                      color: playing === z.id ? '#111' : '#f0f0f0',
                      border: `1px solid ${playing === z.id ? tekst : '#2a2a2a'}`,
                      borderRadius: '12px',
                      padding: '14px 16px',
                      fontSize: '15px',
                      fontWeight: playing === z.id ? 700 : 500,
                      textAlign: 'left',
                      cursor: 'pointer',
                      transition: 'all 0.15s ease',
                      lineHeight: '1.4',
                    }}
                  >
                    {z.zin}
                  </button>
                ))}
              </div>
            </section>
          )
        })}

        {/* Vrije tekst */}
        <section style={{ marginBottom: '24px' }}>
          <h2 style={{
            fontSize: '11px', fontWeight: 700, letterSpacing: '0.08em',
            textTransform: 'uppercase', color: '#888',
            marginBottom: '8px', paddingLeft: '4px',
          }}>
            Vrije tekst
          </h2>
          <textarea
            value={vrij}
            onChange={(e) => setVrij(e.target.value)}
            placeholder="Typ een zin die Buddy uitspreekt…"
            rows={3}
            style={{
              width: '100%', background: '#1a1a1a', color: '#f0f0f0',
              border: '1px solid #2a2a2a', borderRadius: '12px',
              padding: '12px 14px', fontSize: '15px', resize: 'none',
              fontFamily: 'var(--font-sans)', outline: 'none', marginBottom: '8px',
              boxSizing: 'border-box',
            }}
          />
          <button
            onClick={speelVrijUit}
            disabled={!vrij.trim()}
            style={{
              minHeight: '64px', width: '100%',
              background: vrij.trim() ? '#2a2a3a' : '#1a1a1a',
              color: vrij.trim() ? '#a78bfa' : '#444',
              border: `1px solid ${vrij.trim() ? '#3a3a5a' : '#2a2a2a'}`,
              borderRadius: '12px',
              padding: '14px 16px', fontSize: '15px', fontWeight: 600,
              cursor: vrij.trim() ? 'pointer' : 'default',
              transition: 'all 0.15s ease',
            }}
          >
            Laat Buddy dit zeggen
          </button>
        </section>
      </main>

      {/* Vaste footer */}
      <div style={{
        position: 'fixed', bottom: 0, left: '50%',
        transform: 'translateX(-50%)',
        width: '100%', maxWidth: '430px',
        background: '#1a1a1a', borderTop: '1px solid #2a2a2a',
        padding: '10px 16px',
        display: 'flex', gap: '8px',
      }}>
        <button
          onClick={herhaalLaatste}
          disabled={!lastZin}
          style={{
            flex: 1, minHeight: '48px',
            background: lastZin ? '#2a2a2a' : '#1a1a1a',
            color: lastZin ? '#f0f0f0' : '#444',
            border: '1px solid #2a2a2a', borderRadius: '10px',
            fontSize: '13px', fontWeight: 600, cursor: lastZin ? 'pointer' : 'default',
          }}
        >
          ↩ Herhaal
        </button>
        <button
          onClick={resetSessie}
          style={{
            flex: 1, minHeight: '48px',
            background: '#2a1a1a', color: '#f87171',
            border: '1px solid #3a1a1a', borderRadius: '10px',
            fontSize: '13px', fontWeight: 600, cursor: 'pointer',
          }}
        >
          Sessie resetten
        </button>
        <button
          onClick={() => navigate('/onthulling')}
          style={{
            flex: 1, minHeight: '48px',
            background: logCount > 0 ? '#1a2a3a' : '#1a1a1a',
            color: logCount > 0 ? '#60a5fa' : '#444',
            border: `1px solid ${logCount > 0 ? '#2a3a4a' : '#2a2a2a'}`,
            borderRadius: '10px',
            fontSize: '13px', fontWeight: 600, cursor: 'pointer',
          }}
        >
          Onthulling →
        </button>
      </div>
    </div>
  )
}
