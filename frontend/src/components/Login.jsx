import React, { useState } from 'react'
import '../Login.css'
import {Link} from 'react-router-dom'

const Login = () => {

  const [userdata , setuserdata] = useState()



   const handlelogin = async () => {
    try {
     

      let result = await fetch("http://localhost:3000/login", {
        method: "post",
        body: JSON.stringify(userdata),
        headers: {
          "Content-Type": "application/json",
        },
        
      });
      result = await result.json();
      console.log(result);
      
       
      
    } catch (error) {
      console.error(error);
    }
  };
  return (
    <div className="login-container">
      <div className="login-box">
        <h1>Login</h1>
        <form>
          <label htmlFor="email">Email:</label>
          <input
          onChange={(e) => setuserdata({...userdata , email:e.target.value})}
           type="email" id="email" name="email" />

          <label htmlFor="password">Password:</label>
          <input
          onChange={(e) => setuserdata({...userdata , password:e.target.value})}
           type="password" id="password" name="password" />

          <button onClick={handlelogin} type="button">Login</button>
        </form>
        <Link to='/signup' > Signup</Link>
      </div>
    </div>
  )
}

export default Login
