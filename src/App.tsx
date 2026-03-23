import { Navigate, Route, Routes } from 'react-router-dom'
import { AppShell } from './components/layout/AppShell'
import { FeedbackLoopProvider, useFeedbackLoop } from './context/FeedbackLoopContext'
import { ClipSetsView } from './views/ClipSetsView'
import { FeedbackView } from './views/FeedbackView'

function FeedbackIndexRedirect() {
  const { clipSets } = useFeedbackLoop()
  const id = clipSets[0]?.id
  if (!id) return <p className="view__desc">No clip sets yet.</p>
  return <Navigate to={`/feedback/${id}`} replace />
}

function AppRoutes() {
  return (
    <Routes>
      <Route element={<AppShell />}>
        <Route path="/" element={<FeedbackIndexRedirect />} />
        <Route path="/sets" element={<ClipSetsView />} />
        <Route path="/feedback" element={<FeedbackIndexRedirect />} />
        <Route path="/feedback/:id" element={<FeedbackView />} />
        <Route path="*" element={<FeedbackIndexRedirect />} />
      </Route>
    </Routes>
  )
}

export default function App() {
  return (
    <FeedbackLoopProvider>
      <AppRoutes />
    </FeedbackLoopProvider>
  )
}
