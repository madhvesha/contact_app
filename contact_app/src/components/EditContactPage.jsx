import axios from 'axios';
import React, { useEffect, useState } from 'react'
import '../Styles/EditContact.css'
import { useNavigate, useParams } from 'react-router-dom';

function EditContactPage() {
    const [formData, setFormData] = useState({
    first_name: "",
    last_name: "",
    phno: "",
    loc_type: "",
  });
  const navigate = useNavigate();
    const { id } = useParams(); 
    useEffect(()=>{
        axios.get(`http://localhost:5000/api/contact/${id}`)
        .then((res)=>{
            console.log(res)
             const data = res.data.contact || res.data.data || res.data
        setFormData({
          first_name: data.first_name || "",
          last_name: data.last_name || "",
          phno: data.phno || "",
          loc_type: data.loc_type || "",

        });
        })
        .catch((err)=>{
            console.log(err)
            console.log("Failed to get the data")
        })
    },[id])
  function handleChange(e) {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  function handleSubmit(e){
    e.preventDefault();
    console.log("Submitting formData:", formData);
    axios.put(`http://localhost:5000/api/contact/${id}`,formData)
    .then((res)=>{
      console.log(res)
      alert('Contact Updated Successfully')
       navigate("/contactlist");
    })
    .catch((err)=>{
      console.log(err)
      alert('Sorry Contact cannot be Updated !')
    })
  }
  const loc_type=["Sim","Mobile","Email"]
  return (
    <div className='EditContactPage'>
        <h2 >Edit Contact</h2>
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
  )
}

export default EditContactPage