import { FaBeer } from 'react-icons/fa'
import './App.css'
import Performances from './components/performances/Performances'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Home from './components/home/Home'
import Navbar from './components/shared/Navbar'
import About from './components/About'
import { Toaster } from 'react-hot-toast'
import React from 'react'
import Cart from './components/cart/Cart'
import LogIn from './components/auth/LogIn'
import PrivateRoute from './components/PrivateRoute'
import Register from './components/auth/Register'
import Checkout from './components/checkout/Checkout'
import PaymentConfirmation from './components/checkout/PaymentConfirmation'
import AdminLayout from './components/admin/AdminLayout'
import Dashboard from './components/admin/dashboard/Dashboard'
import AdminPerformances from './components/admin/performances/AdminPerformances'
import Orders from './components/admin/orders/Orders'
import AdminShows from './components/admin/shows/AdminShows'
import VerifyEmail from './components/auth/VerifyEmail'
import ResendVerification from './components/auth/ResendVerification'
import AdminUsers from './components/admin/users/AdminUsers';
import AdminUserOrders from "./components/admin/users/AdminUserOrders";
import AdminPerformanceDetails from './components/admin/performances/AdminPerformanceDetails'
import MyOrders from './components/account/MyOrders'


function App() {



  return (
    <React.Fragment>
      <Router>
        <Navbar />
          <Routes>
            <Route path='/' element={ <Home /> }/>
            <Route path='/performances' element={ <Performances /> }/>
            <Route path='/about' element={ <About /> }/>
            <Route path='/cart' element={ <Cart /> }/>
            <Route path='/verify-email' element={<VerifyEmail />} />
            <Route path="/resend-verification" element={<ResendVerification />}
/>
            
            <Route  element={<PrivateRoute /> }>
              <Route path='/checkout' element={ <Checkout /> }/>
              <Route path='/order-confirm' element={ <PaymentConfirmation /> }/>
              <Route
                    path="/my-orders"
                    element={<MyOrders />}
                />
            </Route>

            <Route  element={<PrivateRoute publicPage /> }>
              <Route path='/login' element={ <LogIn /> }/>
              <Route path='/register' element={ <Register /> }/>
            </Route>

            <Route path='/'  element={<PrivateRoute  adminOnly /> }>
              <Route path='/admin' element={ <AdminLayout /> }>
                <Route path='' element={ <Dashboard />} />
                <Route path='orders' element={ <Orders />} />
                <Route path='performances' element={ <AdminPerformances />} />
                <Route
                    path="performances/:performanceId/details"
                    element={<AdminPerformanceDetails />}
                />
                <Route path='shows' element={ <AdminShows />} />
                <Route path='users' element={<AdminUsers />} />
                <Route path="users/:userId/orders" element={<AdminUserOrders />} />
              </Route>
            </Route>
            
          </Routes>
      </Router>
      <Toaster position='bottom-center'/>
    </React.Fragment>
  )
}

export default App



