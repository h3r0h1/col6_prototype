import { useNavigate } from 'react-router-dom'
import { Card } from '../components/Card'

export function TherapeutScreen() {
  const navigate = useNavigate()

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
        <div className="flex-1 min-w-0">
          <p className="text-sm font-bold text-brown leading-tight">Therapeutkoppeling</p>
          <p className="text-xs text-muted">Zorg Dichterbij</p>
        </div>
      </header>

      {/* Fictief-banner */}
      <div className="bg-warn/15 border-b border-warn/30 px-4 py-2 text-center">
        <p className="text-xs text-brown/70 font-semibold">
          FICTIEF SCHERM. Speculatief ontwerp, geen echte zorgkoppeling. Zorg Dichterbij bestaat niet.
        </p>
      </div>

      <div className="flex-1 overflow-y-auto px-5 py-6 space-y-4">
        {/* Status */}
        <Card>
          <p className="text-xs text-muted uppercase tracking-wide font-semibold mb-3">Status koppeling</p>
          <div className="flex items-center gap-3 mb-3">
            <div className="w-3 h-3 rounded-full bg-warn flex-shrink-0" />
            <p className="text-base font-bold text-brown">In afwachting</p>
          </div>
          <div className="w-full bg-border rounded-full h-2 overflow-hidden">
            <div className="bg-warn h-2 rounded-full" style={{ width: '30%' }} />
          </div>
          <p className="text-xs text-muted mt-2">
            Stap 1 van 3 voltooid. Geschatte wachttijd: onbekend.
          </p>
        </Card>

        {/* Stappen */}
        <Card>
          <p className="text-xs text-muted uppercase tracking-wide font-semibold mb-3">Jouw traject</p>
          <div className="space-y-3">
            {[
              { label: 'Buddy bijhouden', status: 'Voltooid', done: true },
              { label: 'Intake aanvragen', status: 'Wachten op beschikbaarheid', done: false },
              { label: 'Therapeut gekoppeld', status: 'Nog niet beschikbaar', done: false },
            ].map(({ label, status, done }) => (
              <div key={label} className="flex items-start gap-3">
                <div
                  className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5"
                  style={{ background: done ? '#A8C8A0' : '#EDE8E3' }}
                >
                  {done && (
                    <svg width="10" height="10" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                      <path d="M 2 6 L 5 9 L 10 3" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  )}
                </div>
                <div>
                  <p className={`text-sm font-semibold ${done ? 'text-brown' : 'text-muted'}`}>{label}</p>
                  <p className="text-xs text-muted mt-0.5">{status}</p>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* De prikkel */}
        <Card>
          <p className="text-xs text-muted uppercase tracking-wide font-semibold mb-2">Wanneer komt mijn behandelaar?</p>
          <p className="text-sm text-brown leading-relaxed">
            Je behandelaar komt in beeld als Buddy niet meer genoeg is. Buddy houdt bij wanneer dat het geval is.
          </p>
        </Card>

        {/* Nep-formulier */}
        <Card>
          <p className="text-xs text-muted uppercase tracking-wide font-semibold mb-3">Behandelaar (fictief)</p>
          <div className="space-y-2">
            {[
              { label: 'Naam', value: 'Wordt toegewezen' },
              { label: 'Instelling', value: 'Wordt toegewezen' },
              { label: 'Eerste afspraak', value: 'Wordt toegewezen' },
            ].map(({ label, value }) => (
              <div key={label} className="flex justify-between items-center">
                <span className="text-sm text-muted">{label}</span>
                <span className="text-sm text-muted/50 font-medium">{value}</span>
              </div>
            ))}
          </div>
        </Card>

        <p className="text-xs text-muted/50 text-center leading-relaxed pb-4">
          Dit scherm is onderdeel van een speculatief ontwerp door studenten van CMD, Avans Hogeschool Breda, in opdracht van Amphia Ziekenhuis. Alles op dit scherm is nep. Bij nood: bel 113.
        </p>
      </div>
    </div>
  )
}
