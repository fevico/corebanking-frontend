import { Routes, Route, Navigate } from 'react-router-dom'

import LoginPage       from '@/pages/login/LoginPage'
// import DashboardPage   from '@/pages/dashboard/DashboardPage'
import ProtectedRoute from './router/ProtectedRoute'
import DashboardLayout from './components/shared/DashboardLayout'
import DashboardPage from './pages/dashboard/DashboardPage'

const App = () => {
  return (
    <Routes>

      {/* ── Open routes — no login required ──────────────────── */}
      <Route path="/login" element={<LoginPage />} />

      {/* ── Protected routes — login required ────────────────── */}
      <Route element={<ProtectedRoute />}>
          <Route element={<DashboardLayout />}>
          <Route path="/dashboard" element={<DashboardPage />} />
        {/* <Route path="/dashboard" element={<DashboardPage />} /> */}

        {/* You will keep adding routes here as you build each module */}
        {/* <Route path="/loans"      element={<LoansPage />} /> */}
        {/* <Route path="/clients"    element={<ClientsPage />} /> */}
        {/* <Route path="/accounting" element={<AccountingPage />} /> */}
        </Route>
      </Route>

      {/* ── Fallback — redirect unknown URLs to login ─────────── */}
      <Route path="*" element={<Navigate to="/login" replace />} />

    </Routes>
  )
}

export default App