import React, { useState } from "react";
import axios from "axios";
import '../Styles/ContactForm.css'

function ContactForm() {
  const [formData, setFormData] = useState({
    first_name: "",
    last_name: "",
    phno: "",
    loc_type: "",
  });

  function handleChange(e) {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  function handleSubmit(e){
    e.preventDefault();
    axios.post('http://localhost:5000/api/contact',formData)
    .then((res)=>{
      console.log(res)
      alert('Contact Added Successfully')
    })
    .catch((err)=>{
      console.log(err)
      alert('Sorry Contact cannot be Added !')
    })
  }
  const loc_type=["Sim","Mobile","Email"]

  return (
    <div className="contact-form-container">
      <h2 >Contact Form</h2>
      <form onSubmit={handleSubmit}>
        <label>First Name:</label>
        <input
          type="text"
          name="first_name"
          value={formData.first_name}
          onChange={handleChange}
          required
         
        />

        <label>Last Name:</label>
        <input
          type="text"
          name="last_name"
          value={formData.last_name}
          onChange={handleChange}
          required
        
        />

        <label>Phone Number:</label>
        <input
          type="tel"
          name="phno"
          value={formData.phno}
          onChange={handleChange}
          required
         
        />

        <label>Location Type:</label>
        <select onChange={handleChange} value={formData.loc_type} name='loc_type' id="">
                    {loc_type.map((item) => {
                        return (
                            <option>{item}</option>
                        )
                    })}
                </select>

        <button type="submit">
          Submit
        </button>
      </form>
    </div>
  );
};

export default ContactForm;
