import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { Header } from 'components/Header'
import { Dashboard } from 'pages/Dashboard'
import { AccumulationsList } from 'pages/AccumulationsList'
import { AccumulationDetails } from 'pages/AccumulationDetails'
import { CreateAccumulation } from 'pages/CreateAccumulation'
import { EditAccumulation } from 'pages/EditAccumulation'
import { CreateCoverage } from 'pages/CreateCoverage'
import { EditCoverage } from 'pages/EditCoverage'

const App = () => {
  return (
    <BrowserRouter>
      <div style={{ height: '100vh', display: 'flex', flexDirection: 'column' }}>
        <Header />
        <div style={{ flex: 1, overflow: 'auto' }}>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/accumulations" element={<AccumulationsList />} />
            <Route path="/accumulations/new" element={<CreateAccumulation />} />
            <Route path="/accumulations/:id/edit" element={<EditAccumulation />} />
            <Route path="/accumulations/:id" element={<AccumulationDetails />} />
            <Route path="/coverages/new" element={<CreateCoverage />} />
            <Route path="/coverages/:id" element={<EditCoverage />} />
          </Routes>
        </div>
      </div>
    </BrowserRouter>
  )
}

export default App
