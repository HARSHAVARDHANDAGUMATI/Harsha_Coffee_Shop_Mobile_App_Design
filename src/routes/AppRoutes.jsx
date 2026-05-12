import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import Delivery from '../pages/Delivery'
import Details from '../pages/Details'
import Home from '../pages/Home'
import Onboarding from '../pages/Onboarding'
import Order from '../pages/Order'

function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/onboarding" replace />} />
        <Route path="/onboarding" element={<Onboarding />} />
        <Route path="/home" element={<Home />} />
        <Route path="/details/:coffeeId" element={<Details />} />
        <Route path="/order/:coffeeId" element={<Order />} />
        <Route path="/delivery/:coffeeId" element={<Delivery />} />
      </Routes>
    </BrowserRouter>
  )
}

export default AppRoutes
