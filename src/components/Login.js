import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate=useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    // Backend URL from launchSettings: default http://localhost:5171 or https://localhost:7213
    const apiBase = process.env.REACT_APP_API_BASE || 'http://localhost:5171';

    axios.post(`${apiBase}/api/Auth/Login`, { email, password })
      .then(res => {
        // Backend currently returns a success message string. If later changed to return a JWT,
        // store it here (e.g. localStorage.setItem('token', res.data.token)).
        localStorage.setItem('isLoggedIn', 'true');
        localStorage.setItem('loginMessage', typeof res.data === 'string' ? res.data : JSON.stringify(res.data));
        navigate('/');
      })
      .catch(err => {
        if (err.response) {
          if (err.response.status === 401) {
            alert('Invalid email or password');
          } else {
            alert(`Login failed: ${err.response.status} - ${err.response.data}`);
          }
        } else {
          alert(`Network error: ${err.message}`);
        }
      });
  };

  return (
    <div className="container d-flex justify-content-center align-items-center vh-100">
      <div className="card p-4" style={{ maxWidth: '400px', width: '100%' }}>
        <h3 className="text-center mb-4">Login</h3>
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label>Email address</label>
            <input type="email" className="form-control" value={email} onChange={e => setEmail(e.target.value)} required />
          </div>
          <div className="mb-3">
            <label>Password</label>
            <input type="password" className="form-control" value={password} onChange={e => setPassword(e.target.value)} required />
          </div>
          <button type="submit" className="btn btn-primary w-100">Login</button>
        </form>
      </div>
    </div>
  );
};

export default Login;
