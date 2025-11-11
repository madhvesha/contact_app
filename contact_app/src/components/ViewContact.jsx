import axios from "axios";
import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import '../Styles/ViewContact.css'
function ViewContact() {
    const [contact, setContact] = useState(null);
    const { id } = useParams();
    const navigate = useNavigate();


    useEffect(() => {
        axios
            .get(`http://localhost:5000/api/contact/${id}`)
            .then((res) => {
                const data = res.data.data || res.data;
                setContact(data);
            })
            .catch((err) => {
                console.error("Error fetching contact:", err);
            });
    }, [id]);

    function delete_contact(id) {
        if (window.confirm("Are you sure you want to delete this contact?")) {
            axios
                .delete(`http://localhost:5000/api/contact/${id}`)
                .then((res) => {
                    console.log("Deleted:", res.data);
                    navigate("/contactlist");
                })
                .catch((err) => {
                    console.error("Error deleting contact:", err);
                });
        }
    }

    function edit_contact(id) {
        navigate(`/contactlist/${id}`);
    }
    return (
        <div className="ViewContact">
            <h2>Contact Details</h2>
            <div className="contact-item">
                <h4>{contact?.first_name}</h4>
                <h4>{contact?.last_name}</h4>
                <span>{contact?.phno}</span><br />
                <span>{contact?.loc_type}</span><br />

                <button onClick={() => edit_contact(contact._id)} className="btn btn-warning">
                    Edit
                </button>
                <button onClick={() => delete_contact(contact._id)} className="btn btn-danger">
                    Delete
                </button>
            </div>
        </div>
    );
}

export default ViewContact;
