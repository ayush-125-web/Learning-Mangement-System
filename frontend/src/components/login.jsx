
import { useState } from "react";
import { Link } from "react-router-dom";
import "../style/login.css";
import { LOGIN_USER } from "../../graphQL/mutation/login.js";
import {useMutation} from "@apollo/client/react";
import { useNavigate } from "react-router-dom";


const Login = () => {
  const navigate=useNavigate()

  const [perFormLogin,{loading,error}]=useMutation(LOGIN_USER);

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit =async (e) => {
    e.preventDefault()

    try{
      console.log(formData)
      const user=await perFormLogin({
        variables:{
          email:formData.email,
          password:formData.password
        }
      })
      console.log(user.data.login.user_role.toLowerCase())
      alert('Login Sucessfull')

      navigate(`/${user.data.login.user_role.toLowerCase()}/dashboard`,{replace:true})
    }catch(err){
       alert('Cannot Find Such User. Try SignIn First')
    }
  };

  return (
    <div className="login-page">
      <div className="login-card">

        <div className="login-header">
          <div className="logo">
            <span>✦</span>
          </div>
          <h1>EduSphere</h1>
          <p>LEARN. GROW. ACHIEVE.</p>
        </div>

        <div className="login-content">
          <h2>Welcome back!</h2>
          <p className="subtitle">
            Sign in to continue your learning journey.
          </p>

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="email">Email Address</label>
              <input
                type="email"
                id="email"
                name="email"
                placeholder="Enter your email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="password">Password</label>
              <input
                type="password"
                id="password"
                name="password"
                placeholder="Enter your password"
                value={formData.password}
                onChange={handleChange}
                required
              />
            </div>


            <button type="submit" className="login-btn" disabled={loading}>
              Sign In <span>→</span>
            </button>
          </form>

          <div className="signup-text">
            New user?
            <Link to="/signup"> Create an account</Link>
          </div>
        </div>

        <div className="login-footer">
          © 2026 EduSphere. All rights reserved.
        </div>

      </div>
    </div>
  );
};

export default Login;
