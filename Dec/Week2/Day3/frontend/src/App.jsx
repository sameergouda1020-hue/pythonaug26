
import React, { useState, useEffect } from 'react';
import './App.css';

import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  Link,
  useNavigate
} from 'react-router-dom';

import {
  loginUser,
  registerUser,
  getProfile,
  logoutUser
} from './api';

// ================= LOGIN PAGE =================

function Login() {
  const navigate = useNavigate();

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');

  const handleLogin = async (e) => {
    e.preventDefault();
    setMessage('');

    try {
      const response = await loginUser({
        username,
        password
      });

      const token = response.data.token;

      if (!token) {
        setMessage('Login successful but token not received.');
        return;
      }

      localStorage.setItem('token', token);
      navigate('/profile');

    } catch (error) {
      console.log('Login Error:', error.response?.data);

      setMessage(
        error.response?.data?.message ||
        'Login failed. Check your details.'
      );
    }
  };

  return (
    <div className="container">
      <h2>Login</h2>

      <form onSubmit={handleLogin}>
        <input
          type="text"
          placeholder="Enter Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Enter Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button type="submit">Login</button>
      </form>

      <p className="message">{message}</p>

      <p>
        Don't have an account? <Link to="/register">Register</Link>
      </p>
    </div>
  );
}

// ================= REGISTER PAGE =================

function Register() {
  const navigate = useNavigate();

  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');

  const handleRegister = async (e) => {
    e.preventDefault();
    setMessage('');

    try {
      const response = await registerUser({
        username,
        email,
        password
      });

      let token = response.data.token;

      if (!token) {
        const loginResponse = await loginUser({
          username,
          password
        });

        token = loginResponse.data.token;
      }

      if (!token) {
        setMessage(
          'Registration successful, but token was not received.'
        );
        return;
      }

      localStorage.setItem('token', token);
      navigate('/profile');

    } catch (error) {
      console.log(
        'Registration Error:',
        error.response?.data || error.message
      );

      const errorData = error.response?.data;

      setMessage(
        errorData?.message ||
        JSON.stringify(errorData) ||
        'Registration failed'
      );
    }
  };

  return (
    <div className="container">
      <h2>Create Account</h2>

      <form onSubmit={handleRegister}>
        <input
          type="text"
          placeholder="Enter Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          required
        />

        <input
          type="email"
          placeholder="Enter Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Enter Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          minLength={8}
          required
        />

        <button type="submit">Register</button>
      </form>

      <p className="message">{message}</p>

      <p>
        Already have an account? <Link to="/login">Login</Link>
      </p>
    </div>
  );
}

// ================= PROFILE PAGE =================

function Profile() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem('token');

    if (!token) {
      navigate('/login', { replace: true });
      return;
    }

    getProfile(token)
      .then((response) => {
        setUser(response.data);
      })
      .catch((error) => {
        console.log(
          'Profile Error:',
          error.response?.data || error.message
        );

        localStorage.removeItem('token');
        navigate('/login', { replace: true });
      });

  }, [navigate]);

  // Logout Function
  const handleLogout = async () => {
    const token = localStorage.getItem('token');

    try {
      await logoutUser(token);
    } catch (error) {
      console.log('Logout Error:', error);
    } finally {
      localStorage.removeItem('token');
      navigate('/login', { replace: true });
    }
  };

  if (!user) {
    return (
      <div className="profile-loading">
        Loading profile...
      </div>
    );
  }

  return (
    <div className="profile-page">

      <nav className="profile-navbar">
        <h2>MY DASHBOARD</h2>
        <span>Personal Account</span>
      </nav>

      <div className="profile-card">

        <div className="profile-cover">
          <span>PERSONAL SPACE</span>
        </div>

        <div className="profile-avatar">
          {user.username.charAt(0).toUpperCase()}
        </div>

        <div className="profile-heading">
          <h1>{user.username}</h1>

          <p>
            Welcome back! Manage your personal account.
          </p>

          <span className="account-badge">
            ● Active Account
          </span>
        </div>

        <div className="profile-divider"></div>

        <h2 className="details-title">
          Personal Information
        </h2>

        <div className="profile-details">

          <div className="detail-box">
            <span>USERNAME</span>
            <h3>{user.username}</h3>
          </div>

          <div className="detail-box">
            <span>EMAIL ADDRESS</span>
            <h3>{user.email}</h3>
          </div>

          <div className="detail-box">
            <span>ACCOUNT STATUS</span>
            <h3>Active</h3>
          </div>

          <div className="detail-box">
            <span>ACCOUNT TYPE</span>
            <h3>Registered User</h3>
          </div>

        </div>

        <button
          className="logout-btn"
          onClick={handleLogout}
        >
          Logout
        </button>

      </div>

      <p className="profile-footer">
        My Dashboard | Secure Authentication System
      </p>

    </div>
  );
}

// ================= PROTECTED ROUTE =================

function ProtectedRoute({ children }) {
  const token = localStorage.getItem('token');

  if (!token) {
    return <Navigate to="/login" replace />;
  }

  return children;
}

// ================= MAIN APP =================

function App() {
  return (
    <BrowserRouter>
      <Routes>

        <Route
          path="/"
          element={<Navigate to="/login" replace />}
        />

        <Route
          path="/login"
          element={<Login />}
        />

        <Route
          path="/register"
          element={<Register />}
        />

        <Route
          path="/profile"
          element={
            <ProtectedRoute>
              <Profile />
            </ProtectedRoute>
          }
        />

        <Route
          path="*"
          element={<Navigate to="/login" replace />}
        />

      </Routes>
    </BrowserRouter>
  );
}

export default App;
