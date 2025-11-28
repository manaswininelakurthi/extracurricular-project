import React, { useState, useContext } from 'react';
import { Container, Typography, TextField, Button, Box, Paper, Tabs, Tab, Alert } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { AppContext } from '../context/AppContext';
import axios from 'axios';
import { jwtDecode } from 'jwt-decode';
import { keyframes } from '@mui/system';

const glow = keyframes`
  0%, 100% { 
    box-shadow: 0 0 20px rgba(0, 247, 255, 0.4),
                0 0 40px rgba(0, 247, 255, 0.2);
  }
  50% { 
    box-shadow: 0 0 30px rgba(0, 247, 255, 0.6),
                0 0 60px rgba(0, 247, 255, 0.4);
  }
`;

const float = keyframes`
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-10px); }
`;

export default function Login() {
  const [tabValue, setTabValue] = useState(0);
  const [loginData, setLoginData] = useState({ email: '', password: '' });
  const [registerData, setRegisterData] = useState({
    name: '', email: '', password: '', role: 'student',
    student_id: '', department: '', year: '', phone: ''
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const { setUser } = useContext(AppContext);
  const navigate = useNavigate();

  const handleTabChange = (event, newValue) => {
    setTabValue(newValue);
    setError('');
    setSuccess('');
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const res = await axios.post('http://localhost:5000/api/auth/login', loginData);
      localStorage.setItem('token', res.data.token);
      const decoded = jwtDecode(res.data.token);
      setUser(decoded);
      navigate(decoded.role === 'admin' ? '/admin/dashboard' : '/student/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed');
    }
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    try {
      await axios.post('http://localhost:5000/api/auth/register', registerData);
      setSuccess('Registration successful! Please login.');
      setTabValue(0);
      setRegisterData({
        name: '', email: '', password: '', role: 'student',
        student_id: '', department: '', year: '', phone: ''
      });
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed');
    }
  };

  return (
    <Box sx={{ 
      minHeight: '100vh', 
      display: 'flex', 
      alignItems: 'center',
      background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)',
      position: 'relative',
      overflow: 'hidden'
    }}>
      {/* Animated background lights */}
      <Box sx={{
        position: 'absolute',
        top: '-50%',
        left: 0,
        width: '100%',
        height: '200%',
        background: 'linear-gradient(to bottom, rgba(0, 247, 255, 0.1) 0%, transparent 50%)',
        clipPath: 'polygon(20% 0, 80% 0, 100% 100%, 0 100%)',
        animation: `${float} 4s ease-in-out infinite`
      }} />
      
      <Container maxWidth="sm" sx={{ position: 'relative', zIndex: 1 }}>
        <Paper 
          elevation={24} 
          sx={{ 
            p: 4, 
            background: 'rgba(25, 25, 25, 0.95)',
            backdropFilter: 'blur(10px)',
            borderRadius: 4,
            border: '1px solid rgba(0, 247, 255, 0.2)',
            animation: `${glow} 3s ease-in-out infinite`,
            position: 'relative'
          }}
        >
          <Typography 
            variant="h4" 
            align="center" 
            gutterBottom 
            sx={{ 
              color: '#fff',
              textShadow: tabValue === 0 ? '0 0 10px rgba(0, 247, 255, 0.8)' : 'none',
              transition: 'all 0.5s ease'
            }}
          >
            Welcome
          </Typography>
        
        <Tabs value={tabValue} onChange={handleTabChange} centered sx={{ 
          mb: 3,
          '& .MuiTab-root': {
            color: 'rgba(255, 255, 255, 0.7)',
            transition: 'all 0.3s ease'
          },
          '& .Mui-selected': {
            color: '#00f7ff !important',
            textShadow: '0 0 10px rgba(0, 247, 255, 0.8)'
          },
          '& .MuiTabs-indicator': {
            backgroundColor: '#00f7ff',
            boxShadow: '0 0 10px #00f7ff'
          }
        }}>
          <Tab label="Login" />
          <Tab label="Register" />
        </Tabs>

        {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
        {success && <Alert severity="success" sx={{ mb: 2 }}>{success}</Alert>}

        {tabValue === 0 ? (
          <Box component="form" onSubmit={handleLogin}>
            <TextField
              fullWidth
              label="Email"
              type="email"
              value={loginData.email}
              onChange={(e) => setLoginData({ ...loginData, email: e.target.value })}
              margin="normal"
              required
              sx={{
                '& .MuiInputLabel-root': { color: 'rgba(255, 255, 255, 0.7)' },
                '& .MuiInputLabel-root.Mui-focused': { 
                  color: '#00f7ff',
                  textShadow: '0 0 10px rgba(0, 247, 255, 0.8)'
                },
                '& .MuiOutlinedInput-root': {
                  color: '#fff',
                  '& fieldset': { borderColor: 'rgba(255, 255, 255, 0.3)' },
                  '&:hover fieldset': { borderColor: 'rgba(0, 247, 255, 0.5)' },
                  '&.Mui-focused fieldset': { 
                    borderColor: '#00f7ff',
                    boxShadow: '0 0 10px rgba(0, 247, 255, 0.5)'
                  }
                }
              }}
            />
            <TextField
              fullWidth
              label="Password"
              type="password"
              value={loginData.password}
              onChange={(e) => setLoginData({ ...loginData, password: e.target.value })}
              margin="normal"
              required
            />
            <Button type="submit" fullWidth variant="contained" sx={{ mt: 3 }}>
              Login
            </Button>
            
            <Box sx={{ mt: 2, p: 2, bgcolor: 'info.light', borderRadius: 1 }}>
              <Typography variant="caption" display="block">
                <strong>Test Accounts:</strong>
              </Typography>
              <Typography variant="caption" display="block">
                Admin: admin@college.edu / admin123
              </Typography>
              <Typography variant="caption" display="block">
                Student: john@student.edu / student123
              </Typography>
            </Box>
          </Box>
        ) : (
          <Box component="form" onSubmit={handleRegister}>
            <TextField
              fullWidth
              label="Full Name"
              value={registerData.name}
              onChange={(e) => setRegisterData({ ...registerData, name: e.target.value })}
              margin="normal"
              required
            />
            <TextField
              fullWidth
              label="Email"
              type="email"
              value={registerData.email}
              onChange={(e) => setRegisterData({ ...registerData, email: e.target.value })}
              margin="normal"
              required
            />
            <TextField
              fullWidth
              label="Password"
              type="password"
              value={registerData.password}
              onChange={(e) => setRegisterData({ ...registerData, password: e.target.value })}
              margin="normal"
              required
              helperText="Minimum 6 characters"
            />
            <TextField
              fullWidth
              label="Student ID"
              value={registerData.student_id}
              onChange={(e) => setRegisterData({ ...registerData, student_id: e.target.value })}
              margin="normal"
            />
            <TextField
              fullWidth
              label="Department"
              value={registerData.department}
              onChange={(e) => setRegisterData({ ...registerData, department: e.target.value })}
              margin="normal"
            />
            <TextField
              fullWidth
              label="Year"
              type="number"
              value={registerData.year}
              onChange={(e) => setRegisterData({ ...registerData, year: e.target.value })}
              margin="normal"
            />
            <TextField
              fullWidth
              label="Phone"
              value={registerData.phone}
              onChange={(e) => setRegisterData({ ...registerData, phone: e.target.value })}
              margin="normal"
            />
            <Button type="submit" fullWidth variant="contained" sx={{ mt: 3 }}>
              Register
            </Button>
          </Box>
        )}
      </Paper>
    </Container>
  </Box>
  );
}