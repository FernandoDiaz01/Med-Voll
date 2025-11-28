import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import './App.css'
import LoginForm from './LoginForm/LoginForm'
import { Presentation } from './Presentation/Presentation'
import DashboardMedicos from './DashboardMedicos/DashboardMedicos'
import {ProtectedRoute} from './ProtectedRoute/ProtectedRoute.jsx'




function App() {


  return (
  <Router>
    <Routes>
    <Route path="/" element={<Presentation />} />
    <Route path="/login" element={<LoginForm />} />

    {/* PROTECTED ROUTES */}
    <Route element={<ProtectedRoute />}>
      <Route path="/medicos" element={<DashboardMedicos />} />
    </Route>
    </Routes>
  </Router>
  )
}

export default App
