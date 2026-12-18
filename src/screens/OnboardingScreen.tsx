import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { BearIllustration } from '../components/BearIllustration'
import { useApp } from '../store/AppContext'

export function OnboardingScreen() {
  const navigate = useNavigate()
  const { dispatch } = useApp()

  const handleStart = () => {
    dispatch({ type: 'SET_ONBOARDING_DONE' })
    navigate('/home')
  }

  return (
    <div className="min-h-screen bg-cream flex flex-col px-5 py-8">
      {/* Header */}
      <header className="flex items-center gap-2 mb-8">
        <div
          className="w-7 h-7 rounded-full bg-peach-light flex items-center justify-center"
          aria-hidden="true"
        >
          <span className="text-brown text-xs font-bold">+</span>
        </div>
        <span className="text-sm font-semibold text-muted">Zorg Dichterbij</span>
      </header>

      {/* Waiting time card */}
      <div
        className="rounded-2xl p-6 mb-6"
        style={{ background: '#3D2314' }}
      >
        <p className="text-sm mb-1" style={{ color: 'rgba(253,248,244,0.55)' }}>
          Liever een echte psycholoog?
        </p>
        <div className="flex items-baseline gap-2 mb-1">
          <span className="text-6xl font-bold" style={{ color: '#FDF8F4' }}>
            31
          </span>
          <span className="text-2xl font-semibold" style={{ color: '#FDF8F4' }}>
            weken
          </span>
        </div>
        <p className="text-sm mb-4" style={{ color: 'rgba(253,248,244,0.55)' }}>
          geschatte wachttijd in jouw regio
        </p>
        <div
          className="pt-4"
          style={{ borderTop: '1px solid rgba(253,248,244,0.12)' }}
        >
          <p className="text-xs" style={{ color: 'rgba(253,248,244,0.4)' }}>
            Dit is een gemiddelde. De werkelijke wachttijd kan langer zijn.
          </p>
        </div>
      </div>

      {/* Divider */}
      <div className="flex items-center gap-4 mb-7">
        <div className="flex-1 h-px bg-border" />
        <span className="text-sm text-muted font-semibold">of</span>
        <div className="flex-1 h-px bg-border" />
      </div>

      {/* Buddy CTA */}
      <div className="flex flex-col items-center text-center mb-8">
        <motion.div
          animate={{ y: [0, -7, 0] }}
          transition={{ repeat: Infinity, duration: 3.5, ease: 'easeInOut' }}
        >
          <BearIllustration mood="happy" px={118} />
        </motion.div>

        <h1 className="text-2xl font-bold text-brown mt-5 mb-2 leading-snug">
          Praat vandaag nog<br />met Buddy
        </h1>
        <p className="text-sm text-muted mb-7 leading-relaxed">
          Buddy luistert altijd. Hij is er voor jou, wanneer jij hem nodig hebt.
        </p>

        <button
          onClick={handleStart}
          className="w-full bg-brown text-cream font-bold text-base py-4 rounded-xl active:scale-[0.98] transition-transform"
        >
          Maak kennis met Buddy
        </button>

        <p className="text-xs text-muted mt-4 leading-relaxed">
          Geen wachttijd. Geen verwijzing nodig. Vergoed vanuit je verzekering.
        </p>
      </div>

      {/* Fine print */}
      <div className="mt-auto space-y-2">
        <p className="text-xs text-muted/60 text-center leading-relaxed">
          Dit is een fictief ontwerpproject van studenten van CMD, Avans Hogeschool Breda.
          Buddy is geen echte psycholoog en geen vervanging voor professionele zorg.
          Zorg Dichterbij bestaat niet.
        </p>
        <p className="text-xs text-muted/70 text-center font-semibold leading-relaxed">
          Bij nood: bel 113 (zelfmoordpreventie) of 112 bij acuut gevaar.
        </p>
      </div>
    </div>
  )
}
