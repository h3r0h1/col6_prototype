import { Navigate, Route, Routes } from 'react-router-dom'
import { useApp } from './store/AppContext'
import { OnboardingScreen } from './screens/OnboardingScreen'
import { ChooseBeerScreen } from './screens/ChooseBeerScreen'
import { HomeScreen } from './screens/HomeScreen'
import { ConversationLogScreen } from './screens/ConversationLogScreen'
import { SettingsScreen } from './screens/SettingsScreen'

function RootRedirect() {
  const { state } = useApp()
  return state.plan ? <Navigate to="/home" replace /> : <Navigate to="/onboarding" replace />
}

export default function App() {
  return (
    <div className="app-shell">
      <Routes>
        <Route path="/" element={<RootRedirect />} />
        <Route path="/onboarding" element={<OnboardingScreen />} />
        <Route path="/kies-beer" element={<ChooseBeerScreen />} />
        <Route path="/home" element={<HomeScreen />} />
        <Route path="/gesprek/:id" element={<ConversationLogScreen />} />
        <Route path="/instellingen" element={<SettingsScreen />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </div>
  )
}
