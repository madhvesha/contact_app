import React, { useEffect, useState } from "react";
import axios from "axios";
import "../Styles/ContactList.css";
import { Navigate,useNavigate } from "react-router-dom";
// import Button from 'react-bootstrap/Button';

function ContactList() {
  let [contacts, setContacts] = useState([]);
  let [force, setForce]=useState(0)

  useEffect(() => {
    axios
      .get("http://localhost:5000/api/contact")
      .then((res) => {
        const data = res.data.data || res.data;
        setContacts(data);
      })
      .catch((err) => {
        console.error(err);
      });
  }, [force]);
  function delete_contact(id){
      axios.delete(`http://localhost:5000/api/contact/${id}`)
      .then((res)=>{
        console.log(res)
        setForce(++force)
      })
      .catch((err)=>{
        console.log(err)
      })
  }
  const navigate = useNavigate()
function edit_contact(id) {
        navigate(`/contactlist/${id}`)
}
  return (
    <div className="contact-list-container">
      <h2>Contact Directory</h2>
      {contacts.length === 0 ? (
        <p className="no-data">No contacts found.</p>
      ) : (
        <table className="contact-table">
          <thead>
            <tr>
              <th>First Name</th>
              <th>Last Name</th>
              <th>Phone Number</th>
              <th>Location Type</th>
              <th>Edit</th>
              <th>Delete</th>
            </tr>
          </thead>
          <tbody>
            {contacts.map((contact, index) => (
              <tr key={index}>
                <td>{contact.first_name}</td>
                <td>{contact.last_name}</td>
                <td>{contact.phno}</td>
                <td>{contact.loc_type}</td>
                <td><button onClick={()=>{edit_contact(contact._id)}} className="btn btn-warning">Edit</button></td>
                <td><button onClick={()=>{delete_contact(contact._id)}} className="btn btn-danger">Delete</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default ContactList;
