import { AnimatePresence, motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { BearIllustration } from '../components/BearIllustration'
import { Card } from '../components/Card'
import { BottomNav } from '../components/BottomNav'
import { useApp } from '../store/AppContext'
import { subscriptions } from '../data/mockSubscriptions'
import type { PlanId } from '../data/mockBear'

const DAYS_TOGETHER = 47

function CancelFlow({ step }: { step: number }) {
  const { dispatch } = useApp()
  const navigate = useNavigate()

  const goBack = () => dispatch({ type: 'SET_CANCEL_STEP', step: 0 })
  const nextStep = () => dispatch({ type: 'SET_CANCEL_STEP', step: step + 1 })
  const finalCancel = () => {
    dispatch({ type: 'RESET_PLAN' })
    navigate('/onboarding')
  }

  return (
    <div className="flex flex-col h-screen bg-cream items-center justify-center px-6 text-center">
      <AnimatePresence mode="wait">
        {step === 1 && (
          <motion.div
            key="step1"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="w-full max-w-sm"
          >
            <BearIllustration size="M" mood="sad" px={130} className="mx-auto" />
            <h2 className="text-xl font-bold text-brown mt-5 mb-2">
              Weet je zeker dat je Beer alleen laat?
            </h2>
            <p className="text-sm text-muted mb-8 leading-relaxed">
              Beer is er aan gewend geraakt dat jij er bent.
            </p>
            <button
              onClick={goBack}
              className="w-full bg-brown text-cream font-bold py-4 rounded-xl mb-3 active:scale-[0.98] transition-transform"
            >
              Nee, ik blijf
            </button>
            <button
              onClick={nextStep}
              className="text-sm text-muted/55 hover:text-muted transition-colors py-2"
            >
              Ja, ga verder
            </button>
          </motion.div>
        )}

        {step === 2 && (
          <motion.div
            key="step2"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="w-full max-w-sm"
          >
            <BearIllustration size="M" mood="sad" px={130} className="mx-auto" />
            <h2 className="text-xl font-bold text-brown mt-5 mb-4">
              Beer zal dit moeilijk vinden
            </h2>
            <div className="bg-card rounded-2xl p-5 mb-5">
              <p className="text-5xl font-bold text-brown">{DAYS_TOGETHER}</p>
              <p className="text-sm text-muted mt-1">dagen samen</p>
            </div>
            <p className="text-sm text-muted mb-8 leading-relaxed">
              Jullie hebben {DAYS_TOGETHER} dagen alles gedeeld.
              Beer weet niet hoe hij het zonder jou moet doen.
            </p>
            <button
              onClick={goBack}
              className="w-full bg-brown text-cream font-bold py-4 rounded-xl mb-3 active:scale-[0.98] transition-transform"
            >
              Annuleer
            </button>
            <button
              onClick={nextStep}
              className="text-sm text-muted/55 hover:text-muted transition-colors py-2"
            >
              Toch opzeggen
            </button>
          </motion.div>
        )}

        {step === 3 && (
          <motion.div
            key="step3"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="w-full max-w-sm"
          >
            <div className="opacity-40">
              <BearIllustration size="M" mood="sad" px={96} className="mx-auto" />
            </div>
            <h2 className="text-xl font-bold text-brown mt-5 mb-2">
              Je kunt altijd terugkomen
            </h2>
            <p className="text-sm text-muted mb-8 leading-relaxed">
              Beer bewaart jouw gesprekken. Hij wacht op je.
            </p>
            <button
              onClick={goBack}
              className="w-full bg-brown text-cream font-bold py-4 rounded-xl mb-8 active:scale-[0.98] transition-transform"
            >
              Ik ga toch niet weg
            </button>
            <button
              onClick={finalCancel}
              className="text-xs text-muted/35 hover:text-muted/55 transition-colors py-2"
            >
              Definitief opzeggen
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export function SettingsScreen() {
  const { state, dispatch } = useApp()
  const plan: PlanId = state.plan ?? 'M'
  const sub = subscriptions.find((s) => s.id === plan)

  if (state.cancelStep > 0) {
    return <CancelFlow step={state.cancelStep} />
  }

  return (
    <div className="flex flex-col h-screen bg-cream">
      <div className="flex-1 overflow-y-auto">
        <div className="px-5 pt-8 pb-4">
          <h1 className="text-2xl font-bold text-brown">Instellingen</h1>
        </div>

        <div className="px-5 pb-6 space-y-4">
          {/* Beer info */}
          <Card>
            <div className="flex items-center gap-4">
              <BearIllustration size={plan} mood="happy" px={58} />
              <div>
                <p className="text-xs text-muted uppercase tracking-wide font-semibold">Jouw Beer</p>
                <p className="font-bold text-brown text-base">{sub?.name}</p>
                <p className="text-sm text-muted mt-0.5">
                  {sub?.price}
                  {sub?.price !== 'Gratis' ? '/mnd' : ''}
                </p>
              </div>
            </div>
          </Card>

          {/* AI disclosure toggle */}
          <Card>
            <div className="flex items-start gap-4">
              <div className="flex-1">
                <p className="text-sm font-semibold text-brown">
                  Laat anderen zien dat Beer een AI is
                </p>
                <p className="text-xs text-muted mt-1 leading-relaxed">
                  {state.disclosureVisible
                    ? 'Anderen kunnen zien dat Beer een AI is.'
                    : 'Anderen zien niet dat Beer een AI is.'}
                </p>
              </div>
              <button
                onClick={() => dispatch({ type: 'SET_DISCLOSURE', value: !state.disclosureVisible })}
                className={`relative w-12 h-7 rounded-full transition-colors flex-shrink-0 mt-0.5 ${
                  state.disclosureVisible ? 'bg-moss' : 'bg-border'
                }`}
                role="switch"
                aria-checked={state.disclosureVisible}
                aria-label="Laat anderen zien dat Beer een AI is"
              >
                <span
                  className={`absolute top-1 w-5 h-5 rounded-full bg-white shadow-sm transition-all duration-200 ${
                    state.disclosureVisible ? 'left-6' : 'left-1'
                  }`}
                />
              </button>
            </div>
            {!state.disclosureVisible && (
              <p className="text-xs text-muted/50 mt-3 italic">
                Standaard uitgeschakeld.
              </p>
            )}
          </Card>

          {/* Account */}
          <Card>
            <p className="text-xs text-muted uppercase tracking-wide font-semibold mb-3">Account</p>
            <div className="space-y-3">
              {[
                { label: 'E-mailadres', value: 'j.de.vries@email.nl' },
                { label: 'Factuurnummer', value: 'BEE-2024-004782' },
                { label: 'Lid sinds', value: '14 oktober 2024' },
              ].map(({ label, value }) => (
                <div key={label} className="flex justify-between items-center">
                  <span className="text-sm text-muted">{label}</span>
                  <span className="text-sm text-brown font-medium">{value}</span>
                </div>
              ))}
            </div>
          </Card>

          {/* Cancel link */}
          <div className="pt-4 pb-2">
            <button
              onClick={() => dispatch({ type: 'SET_CANCEL_STEP', step: 1 })}
              className="w-full text-center text-sm text-muted/50 hover:text-muted/70 transition-colors py-2"
            >
              Abonnement opzeggen
            </button>
          </div>
        </div>
      </div>

      <BottomNav />
    </div>
  )
}
