import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import Homepage from './Components/Homepage/Homepage.jsx'
import ErrorPage from './Components/ErrorPage/ErrorPage.jsx'
import CustomerInfo from './Components/CustomerInfo/CustomerInfo.jsx'
import "./main.css";

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/homepage" replace />} />
        <Route path="/homepage" element={<Homepage />} />
        <Route path="/customer_info/:id" element={<CustomerInfo />} />
        <Route path="*" element={<ErrorPage />} />
      </Routes>
    </BrowserRouter>
  </StrictMode>,
)
