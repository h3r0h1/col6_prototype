import { Navigate, Route, Routes } from 'react-router-dom'
import { useApp } from './store/AppContext'
import { OnboardingScreen } from './screens/OnboardingScreen'
import { HomeScreen } from './screens/HomeScreen'
import { ConversationLogScreen } from './screens/ConversationLogScreen'
import { SettingsScreen } from './screens/SettingsScreen'
import { SessieScreen } from './screens/SessieScreen'
import { OnthullingScreen } from './screens/OnthullingScreen'
import { ConversationsScreen } from './screens/ConversationsScreen'
import { TherapeutScreen } from './screens/TherapeutScreen'

function RootRedirect() {
  const { state } = useApp()
  return state.hasSeenOnboarding ? <Navigate to="/home" replace /> : <Navigate to="/onboarding" replace />
}

export default function App() {
  return (
    <div className="app-shell">
      <Routes>
        <Route path="/" element={<RootRedirect />} />
        <Route path="/onboarding" element={<OnboardingScreen />} />
        <Route path="/home" element={<HomeScreen />} />
        <Route path="/gesprekken" element={<ConversationsScreen />} />
        <Route path="/gesprek/:id" element={<ConversationLogScreen />} />
        <Route path="/instellingen" element={<SettingsScreen />} />
        <Route path="/sessie" element={<SessieScreen />} />
        <Route path="/onthulling" element={<OnthullingScreen />} />
        <Route path="/therapeut" element={<TherapeutScreen />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </div>
  )
}
