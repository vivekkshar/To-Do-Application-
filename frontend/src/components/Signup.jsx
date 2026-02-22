import React, { useState } from "react";
import "../Signup.css";
import { Link } from "react-router-dom";

const Signup = () => {
  const [userdata, setuserdata] = useState({});

  const handlesignup = async () => {
    try {
      console.log(userdata);

      let result = await fetch("http://localhost:3000/signup", {
        method: "post",
        body: JSON.stringify(userdata),
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include"
      });
      result = await result.json();

      if (result.success) {
        document.cookie = `token=${result.token}`;

        alert("Signup successful");
      }
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="signup-container">
      <div className="signup-box">
        <h1>Sign Up</h1>

        <form>
          <label htmlFor="name">Name:</label>
          <input
            onChange={(e) => setuserdata({ ...userdata, name: e.target.value })}
            type="text"
            id="name"
            name="name"
          />

          <label htmlFor="email">Email:</label>
          <input
            onChange={(e) =>
              setuserdata({ ...userdata, email: e.target.value })
            }
            type="email"
            id="email"
            name="email"
          />

          <label htmlFor="password">Password:</label>
          <input
            onChange={(e) =>
              setuserdata({ ...userdata, password: e.target.value })
            }
            type="password"
            id="password"
            name="password"
          />

          <button onClick={handlesignup} type="button">
            Signup
          </button>
        </form>
        <Link to="/login">Login</Link>
      </div>
    </div>
  );
};

export default Signup;
