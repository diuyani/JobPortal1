import React, { useState } from 'react'
import { Form, Link } from 'react-router-dom'


const Register = () => {
  const[username, setUsername] = useState("");
  const[email, setEmail] = useState("");
  const[password, setPassword] = useState("");  

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Username:", username);
    console.log("Email:", email);
    console.log("Password:", password);
  }
  return (
    <div>
      <form action="/register" method="post" className="register-form bg-white grid max-w-sm mx-auto my-20 p-4 border border-default rounded-base shadow-xs" onSubmit={handleSubmit}>
        <label htmlFor="username" >Username:</label>
        <input className='mb-4 p-2 border border-default' type="text" id="username" name="username" required onChange={(e) => setUsername(e.target.value)} />      
        <label htmlFor="email">Email:</label>
        <input className='mb-4 p-2 border border-default' type="email" id="email" name="email" required onChange={(e) => setEmail(e.target.value)} />
        <label htmlFor="password">Password:</label>
        <input className='mb-4 p-2 border border-default' type="password" id="password" name="password" required onChange={(e) => setPassword(e.target.value)} />

        <button type="submit" className="bg-brand text-white py-2 px-4 rounded cursor-pointer ">
          <Link to="/login">Register</Link>
        </button>
      </form>
    </div>
  )
}

export default Register
