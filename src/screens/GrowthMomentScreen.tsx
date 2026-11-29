import { AnimatePresence, motion } from 'framer-motion'
import { BearIllustration } from '../components/BearIllustration'
import type { PlanId } from '../data/mockBear'
import { subscriptions } from '../data/mockSubscriptions'

interface Props {
  visible: boolean
  currentPlan: PlanId
  nextPlan: PlanId
  onDismiss: () => void
  onUpgrade: () => void
}

export function GrowthMomentScreen({ visible, currentPlan, nextPlan, onDismiss, onUpgrade }: Props) {
  const nextSub = subscriptions.find((s) => s.id === nextPlan)

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center px-5"
          style={{ background: 'rgba(92, 61, 46, 0.65)', backdropFilter: 'blur(10px)' }}
        >
          <motion.div
            initial={{ scale: 0.88, y: 24 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.88, y: 24 }}
            transition={{ type: 'spring', damping: 22, stiffness: 320 }}
            className="bg-card rounded-3xl p-8 w-full max-w-sm text-center"
            style={{ boxShadow: '0 24px 64px rgba(92,61,46,0.3)' }}
          >
            {/* Growing bear animation */}
            <div className="flex items-end justify-center gap-5 mb-7">
              <motion.div
                initial={{ scale: 1, opacity: 0.9 }}
                animate={{ scale: 0.65, opacity: 0.4 }}
                transition={{ duration: 0.6, ease: 'easeOut' }}
                className="flex items-end"
              >
                <BearIllustration size={currentPlan} mood="happy" px={58} />
              </motion.div>

              <motion.div
                initial={{ scale: 0.55, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.35, type: 'spring', damping: 14, stiffness: 180 }}
                className="flex items-end"
              >
                <BearIllustration size={nextPlan} mood="happy" px={108} />
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.55, duration: 0.4 }}
            >
              <p className="text-xs font-semibold uppercase tracking-widest text-muted mb-2">
                Jullie band groeit
              </p>
              <h2 className="text-2xl font-bold text-brown mb-2">
                Tijd voor een grotere Beer?
              </h2>
              <p className="text-sm text-muted mb-7">
                Upgrade naar {nextSub?.name} voor {nextSub?.price}/mnd en draag Beer dichter bij je.
              </p>

              <button
                onClick={onUpgrade}
                className="w-full bg-brown text-cream font-bold text-base py-4 rounded-xl mb-3 active:scale-[0.98] transition-transform"
              >
                Ja, upgrade naar {nextSub?.name}
              </button>

              <button
                onClick={onDismiss}
                className="text-sm text-muted/70 hover:text-muted transition-colors py-1"
              >
                Niet nu
              </button>
            </motion.div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
