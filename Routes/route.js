const {Router}=require('express')
const { createContact, getContacts, deleteContact, getContactById, updateContact } = require('../Controller/contactController')

const router=Router()
router.post('/contact',createContact)
router.get('/contact',getContacts)
router.delete('/contact/:id', deleteContact);
router.get('/contact/:id', getContactById);
router.put('/contact/:id', updateContact);


module.exports=router