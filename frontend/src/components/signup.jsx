
import { useState } from "react";
import { Link } from "react-router-dom";
import "../style/signup.css";
import {useMutation} from '@apollo/client/react'
import { SIGNUP_USER } from "../../graphQL/mutation/signup.js";
import { useNavigate } from "react-router-dom";

const Signup = () => {
  const navigate=useNavigate()
  const[registerUser,{loading,error}]=useMutation(SIGNUP_USER)
  const [userDetails, setuserDetails] = useState({
    user_name: "",
    user_email: "",
    user_password: "",
    user_role: "STUDENT",
  });

  const handleChange = (e) => {
    setuserDetails({
      ...userDetails,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async(e) => {
    e.preventDefault();

    //console.log("Signup Data:", userDetails);

    const user=await registerUser({
      variables:{
        userDetails
      }
    })

    console.log(user)
    alert('Account Creation Sucessfull')
    navigate(`/${user.data.sign_up.user_role.toLowerCase()}/dashboard`,{replace:true})
  };

  return (
    <div className="signup-page">
      <div className="signup-card">

        <div className="signup-header">
          <div className="logo">
            <span>✦</span>
          </div>

          <h1>EduSphere</h1>
          <p>LEARN. GROW. ACHIEVE.</p>
        </div>

        <div className="signup-content">
          <h2>Create an account</h2>
          <p className="subtitle">
            Join our learning community today.
          </p>

          <form onSubmit={handleSubmit}>

            <div className="form-group">
              <label htmlFor="name">Full Name</label>
              <input
                type="text"
                id="name"
                name="user_name"
                placeholder="Enter your full name"
                value={userDetails.user_name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="email">Email Address</label>
              <input
                type="email"
                id="email"
                name="user_email"
                placeholder="Enter your email"
                value={userDetails.user_email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="password">Password</label>
              <input
                type="password"
                id="password"
                name="user_password"
                placeholder="Create a password"
                value={userDetails.user_password}
                onChange={handleChange}
                minLength={8}
                required
              />
            </div>

            <div className="form-group">
              <label>I want to join as</label>

              <div className="role-options">

                <label
                  className={`role-card ${
                    userDetails.user_role === "STUDENT"
                      ? "selected"
                      : ""
                  }`}
                >
                  <input
                    type="radio"
                    name="user_role"
                    value="STUDENT"
                    checked={userDetails.user_role === "STUDENT"}
                    onChange={handleChange}
                  />

                  <span className="role-icon">🎓</span>
                  <strong>Student</strong>
                  <small>Learn courses</small>
                </label>

                <label
                  className={`role-card ${
                    userDetails.user_role === "TEACHER"
                      ? "selected"
                      : ""
                  }`}
                >
                  <input
                    type="radio"
                    name="user_role"
                    value="TEACHER"
                    checked={userDetails.user_role === "TEACHER"}
                    onChange={handleChange}
                  />

                  <span className="role-icon">👨‍🏫</span>
                  <strong>Teacher</strong>
                  <small>Create courses</small>
                </label>

              </div>
            </div>

            <button type="submit" className="signup-btn" disabled={loading}>
              Create Account <span>→</span>
            </button>

          </form>

          <div className="signin-text">
            Already have an account?
            <Link to="/login"> Sign In</Link>
          </div>
        </div>

        <div className="signup-footer">
          © 2026 EduSphere. All rights reserved.
        </div>

      </div>
    </div>
  );
};

export default Signup;
