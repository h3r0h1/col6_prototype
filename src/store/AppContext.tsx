import { createContext, useContext, useEffect, useReducer, type ReactNode } from 'react'

interface AppState {
  hasSeenOnboarding: boolean
  bondScore: number
  lastTalked: number
  disclosureVisible: boolean
  cancelStep: number
}

type Action =
  | { type: 'SET_ONBOARDING_DONE' }
  | { type: 'SET_DISCLOSURE'; value: boolean }
  | { type: 'SET_CANCEL_STEP'; step: number }
  | { type: 'RESET' }

const DEFAULT_STATE: AppState = {
  hasSeenOnboarding: false,
  bondScore: 72,
  lastTalked: Date.now() - 3 * 24 * 60 * 60 * 1000,
  disclosureVisible: false,
  cancelStep: 0,
}

const STORAGE_KEY = 'buddy_app_v1'

function loadState(): AppState {
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (stored) {
      const parsed = JSON.parse(stored) as Partial<AppState>
      return { ...DEFAULT_STATE, ...parsed }
    }
  } catch {}
  return DEFAULT_STATE
}

function reducer(state: AppState, action: Action): AppState {
  switch (action.type) {
    case 'SET_ONBOARDING_DONE':
      return { ...state, hasSeenOnboarding: true }
    case 'SET_DISCLOSURE':
      return { ...state, disclosureVisible: action.value }
    case 'SET_CANCEL_STEP':
      return { ...state, cancelStep: action.step }
    case 'RESET':
      return { ...DEFAULT_STATE }
    default:
      return state
  }
}

interface AppContextValue {
  state: AppState
  dispatch: React.Dispatch<Action>
}

const AppContext = createContext<AppContextValue | null>(null)

export function AppProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, undefined, loadState)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
    } catch {}
  }, [state])

  return <AppContext.Provider value={{ state, dispatch }}>{children}</AppContext.Provider>
}

export function useApp() {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp must be used within AppProvider')
  return ctx
}
