import { Routes, Route } from 'react-router-dom'
import Landing      from './pages/Landing'
import Login        from './pages/Login'
import Dashboard    from './pages/Dashboard'
import Demandes     from './pages/Demandes'
import PrivateRoute from './components/PrivateRoute'

function App() {
  return (
    <Routes>
      <Route path="/"      element={<Landing />} />
      <Route path="/login" element={<Login />} />

      {/* Routes protégées */}
      <Route path="/dashboard" element={
        <PrivateRoute><Dashboard /></PrivateRoute>
      } />
      <Route path="/demandes" element={
        <PrivateRoute><Demandes /></PrivateRoute>
      } />
    </Routes>
  )
}

export default App