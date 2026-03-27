import { Routes, Route, Navigate } from 'react-router-dom'
import { Toaster } from '@/components/ui/toaster'
import Layout from '@/components/Layout'
import Dashboard from '@/pages/Dashboard'
import Events from '@/pages/Events'
import EventDetails from '@/pages/EventDetails'
import Timeline from '@/pages/Timeline'
import Register from '@/pages/Register'
import Login from '@/pages/Login'
import Profile from '@/pages/Profile'
import AdminPanel from '@/pages/AdminPanel'

function App() {
  return (
    <>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/" element={<Layout />}>
          <Route index element={<Navigate to="/dashboard" replace />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="events" element={<Events />} />
          <Route path="events/:id" element={<EventDetails />} />
          <Route path="timeline" element={<Timeline />} />
          <Route path="profile" element={<Profile />} />
          <Route path="admin" element={<AdminPanel />} />
        </Route>
      </Routes>
      <Toaster />
    </>
  )
}

export default App