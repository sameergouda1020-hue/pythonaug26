
import React, { useState, useEffect } from 'react';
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

// Login Page
function Login() {
  const navigate = useNavigate();

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const response = await loginUser({
        username: username,
        password: password
      });

      localStorage.setItem('token', response.data.token);

      navigate('/profile');

    } catch (error) {
      setMessage(
        error.response?.data?.message || 'Login failed'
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


// Register Page
function Register() {
  const navigate = useNavigate();

  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');

  const handleRegister = async (e) => {
    e.preventDefault();

    try {
      const response = await registerUser({
        username: username,
        email: email,
        password: password
      });

      localStorage.setItem('token', response.data.token);

      navigate('/profile');

    } catch (error) {
      const errors = error.response?.data?.errors;

      if (errors) {
        setMessage(JSON.stringify(errors));
      } else {
        setMessage('Registration failed');
      }
    }
  };

  return (
    <div className="container">
      <h2>Register</h2>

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
          placeholder="Enter Password (minimum 8 characters)"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          minLength="8"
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


// Profile Page
function Profile() {
  const navigate = useNavigate();

  const [user, setUser] = useState(null);
  const [message, setMessage] = useState('');

  useEffect(() => {
    const token = localStorage.getItem('token');

    if (!token) {
      navigate('/login');
      return;
    }

    getProfile(token)
      .then((response) => {
        setUser(response.data);
      })
      .catch(() => {
        localStorage.removeItem('token');
        navigate('/login');
      });

  }, [navigate]);

  // Logout Function
  const handleLogout = async () => {
    const token = localStorage.getItem('token');

    try {
      await logoutUser(token);
    } catch (error) {
      setMessage('Session ended. Please login again.');
    } finally {
      localStorage.removeItem('token');
      navigate('/login');
    }
  };

  if (!user) {
    return <div className="container">Loading profile...</div>;
  }

  return (
    <div className="container">
      <h2>My Profile</h2>

      <h3>Welcome, {user.username}</h3>

      <p>Email: {user.email}</p>

      <button onClick={handleLogout}>Logout</button>

      <p className="message">{message}</p>
    </div>
  );
}


// Protected Route
function ProtectedRoute({ children }) {
  const token = localStorage.getItem('token');

  if (!token) {
    return <Navigate to="/login" />;
  }

  return children;
}


// Main App
function App() {
  return (
    <BrowserRouter>
      <Routes>

        <Route path="/" element={<Navigate to="/login" />} />

        <Route path="/login" element={<Login />} />

        <Route path="/register" element={<Register />} />

        <Route
          path="/profile"
          element={
            <ProtectedRoute>
              <Profile />
            </ProtectedRoute>
          }
        />

      </Routes>
    </BrowserRouter>
  );
}

export default App;
