import { Routes, Route } from 'react-router-dom'
import LandingPage from './pages/LandingPage'
import NewBatchPage from './pages/NewBatchPage'
import ExistingBatchPage from './pages/ExistingBatchPage'
import ResultsPage from './pages/ResultsPage'
import CustomerDetailPage from './pages/CustomerDetailPage'
import SettingsPage from './pages/SettingsPage'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/settings" element={<SettingsPage />} />
      <Route path="/batch/new/:batchId" element={<NewBatchPage />} />
      <Route path="/batch/:batchId" element={<ExistingBatchPage />} />
      <Route path="/batch/:batchId/results" element={<ResultsPage />} />
      <Route path="/batch/:batchId/customers/:customerId" element={<CustomerDetailPage />} />
    </Routes>
  )
}