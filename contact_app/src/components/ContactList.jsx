import React, { useEffect, useState } from "react";
import axios from "axios";
import "../Styles/ContactList.css";
import { useNavigate, Link } from "react-router-dom";
// import Button from 'react-bootstrap/Button';

function ContactList() {
  let [contacts, setContacts] = useState([]);
  // let [force, setForce] = useState(0)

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
  }, []);
  const navigate = useNavigate()
  function single_contact(id) {
    navigate(`/viewcontact/${id}`)
  }
  return (
    <div className="contact-list-container">
  <h2>Contact Directory</h2>

  {/* Add a separate grid container for the cards */}
  <div className="contact-grid">
    {contacts.map((contact, index) => (
      <div key={index} className="contact-item">
        <Link to={`/viewcontact/${contact._id}`}>
          <h4>{contact.first_name} {contact.last_name}</h4>
        </Link>
        <button
          onClick={() => single_contact(contact._id)}
          className="btn btn-info"
        >
          Contact Info
        </button>
      </div>
    ))}
  </div>
</div>

  );
}

export default ContactList;
