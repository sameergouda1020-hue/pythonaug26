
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
  updateProfile,
  logoutUser
} from './api';

//LOGIN PAGE

function Login() {
  const navigate = useNavigate();

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');

  const handleLogin = async (e) => {
    e.preventDefault();
    setMessage('');

    try {
      const response = await loginUser({ username, password });
      const token = response.data.token;

      localStorage.setItem('token', token);
      localStorage.setItem('userId', response.data.user.id);

      navigate('/profile');
    } catch (error) {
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

// REGISTER PAGE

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

      const token = response.data.token;
      const userId = response.data.user.id;

      localStorage.setItem('token', token);
      localStorage.setItem('userId', userId);

      navigate('/profile');

    } catch (error) {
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

//PROFILE PAGE 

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
        console.log('Profile Error:', error);

        localStorage.removeItem('token');
        localStorage.removeItem('userId');

        navigate('/login', { replace: true });
      });

  }, [navigate]);

  const handleLogout = async () => {
    const token = localStorage.getItem('token');

    try {
      await logoutUser(token);
    } catch (error) {
      console.log('Logout Error:', error);
    } finally {
      localStorage.removeItem('token');
      localStorage.removeItem('userId');
      navigate('/login', { replace: true });
    }
  };

  if (!user) {
    return <div className="profile-loading">Loading profile...</div>;
  }

  const profile = user.profile || {};

  const showValue = (value) => {
    return value ? value : 'Not Updated';
  };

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
          <p>Welcome! Manage your personal account.</p>
          <span className="account-badge">● Active Account</span>
        </div>

        <div className="profile-divider"></div>

        <h2 className="details-title">Personal Information</h2>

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
            <span>GENDER</span>
            <h3>{showValue(profile.gender)}</h3>
          </div>

          <div className="detail-box">
            <span>PHONE</span>
            <h3>{showValue(profile.phone)}</h3>
          </div>

          <div className="detail-box">
            <span>ADDRESS</span>
            <h3>{showValue(profile.address)}</h3>
          </div>

          <div className="detail-box">
            <span>CITY</span>
            <h3>{showValue(profile.city)}</h3>
          </div>

          <div className="detail-box">
            <span>DISTRICT</span>
            <h3>{showValue(profile.district)}</h3>
          </div>

          <div className="detail-box">
            <span>STATE</span>
            <h3>{showValue(profile.state)}</h3>
          </div>

          <div className="detail-box">
            <span>COUNTRY</span>
            <h3>{showValue(profile.country)}</h3>
          </div>

        </div>

        <div className="profile-actions">
          <button
            className="edit-btn"
            onClick={() => navigate('/edit-profile')}
          >
            Edit Profile
          </button>

          <button
            className="logout-btn"
            onClick={handleLogout}
          >
            Logout
          </button>
        </div>

      </div>

      <p className="profile-footer">
        My Dashboard | Secure Authentication System
      </p>

    </div>
  );
}

// EDIT PROFILE PAGE
function EditProfile() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    gender: '',
    phone: '',
    address: '',
    city: '',
    district: '',
    state: '',
    country: ''
  });

  const [message, setMessage] = useState('');

  useEffect(() => {
    const token = localStorage.getItem('token');

    if (!token) {
      navigate('/login', { replace: true });
      return;
    }

    getProfile(token)
      .then((response) => {
        setFormData({
          gender: response.data.profile.gender || '',
          phone: response.data.profile.phone || '',
          address: response.data.profile.address || '',
          city: response.data.profile.city || '',
          district: response.data.profile.district || '',
          state: response.data.profile.state || '',
          country: response.data.profile.country || ''
        });
      })
      .catch(() => {
        navigate('/login', { replace: true });
      });

  }, [navigate]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value
    });
  };

  const handleUpdate = async (e) => {
    e.preventDefault();

    const token = localStorage.getItem('token');
    const userId = localStorage.getItem('userId');

    if (!userId) {
      setMessage('User ID not found. Please login again.');
      return;
    }

    try {
      await updateProfile(userId, formData, token);

      setMessage('Profile updated successfully!');

      setTimeout(() => {
        navigate('/profile');
      }, 1000);

    } catch (error) {
      console.log('Update Error:', error.response?.data);

      setMessage(
        error.response?.data?.message ||
        'Profile update failed.'
      );
    }
  };

  return (
    <div className="container">
      <h2>Edit Your Profile</h2>

      <form onSubmit={handleUpdate}>

        <label>Gender</label>
        <select
          name="gender"
          value={formData.gender}
          onChange={handleChange}
        >
          <option value="">Select Gender</option>
          <option value="male">Male</option>
          <option value="female">Female</option>
          <option value="other">Other</option>
        </select>

        <label>Phone</label>
        <input
          type="text"
          name="phone"
          placeholder="Enter Phone"
          value={formData.phone}
          onChange={handleChange}
        />

        <label>Address</label>
        <input
          type="text"
          name="address"
          placeholder="Enter Address"
          value={formData.address}
          onChange={handleChange}
        />

        <label>City</label>
        <input
          type="text"
          name="city"
          placeholder="Enter City"
          value={formData.city}
          onChange={handleChange}
        />

        <label>District</label>
        <input
          type="text"
          name="district"
          placeholder="Enter District"
          value={formData.district}
          onChange={handleChange}
        />

        <label>State</label>
        <input
          type="text"
          name="state"
          placeholder="Enter State"
          value={formData.state}
          onChange={handleChange}
        />

        <label>Country</label>
        <input
          type="text"
          name="country"
          placeholder="Enter Country"
          value={formData.country}
          onChange={handleChange}
        />

        <button type="submit">Save Changes</button>

      </form>

      <p className="message">{message}</p>

      <button
        type="button"
        onClick={() => navigate('/profile')}
      >
        Back to Profile
      </button>

    </div>
  );
}

// PROTECTED ROUTE
function ProtectedRoute({ children }) {
  const token = localStorage.getItem('token');

  if (!token) {
    return <Navigate to="/login" replace />;
  }

  return children;
}

//MAIN APP 

function App() {
  return (
    <BrowserRouter>
      <Routes>

        <Route
          path="/"
          element={<Navigate to="/login" replace />}
        />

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

        <Route
          path="/edit-profile"
          element={
            <ProtectedRoute>
              <EditProfile />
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
