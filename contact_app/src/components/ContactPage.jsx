import React from 'react'
import { Route, Routes } from 'react-router-dom'
import ContactForm from './ContactForm'
import Navbar from './Navbar'
import ContactList from './ContactList'
import EditContactPage from './EditContactPage'
import ViewContact from './ViewContact'

function ContactPage() {
    return (
        <div className='ContactPage'>
            <Navbar />
            <Routes>
                <Route path='/contactform' element={<ContactForm />} />
                <Route path='/contactlist' element={<ContactList />} />
                <Route path='/contactlist/:id' element={<EditContactPage />} />
                <Route path='/viewcontact/:id' element={<ViewContact />} />
            </Routes>
        </div>
    )
}

export default ContactPage