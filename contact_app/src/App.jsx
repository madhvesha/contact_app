import React from 'react'
import './App.css'
import 'bootstrap/dist/css/bootstrap.min.css';
import ContactPage from './components/ContactPage'
import ErrorPage from './components/ErrorPage'
import {  Routes,Route } from 'react-router-dom'

function App() {
  return (
    <div className='App'>
     <Routes>
      <Route path='/*' element={<ContactPage/>}/>
      <Route path='/*' element={<ErrorPage />} />
     </Routes>
    </div>
  )
}

export default App