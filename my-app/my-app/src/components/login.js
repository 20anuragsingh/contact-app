import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch('/api/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password }),
      });
      const data = await response.json();
      if (data.success) {
        localStorage.setItem('token', data.token);
        localStorage.setItem('user', JSON.stringify(data.user));
        window.location.href = '/';
      } else {
        setError(data.error || 'Login failed');
      }
    } catch (err) {
      setError('An error occurred');
    }
  };

  

  const styles = {
    authContainer: {
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      height: '100vh',
      backgroundColor: '#f0f2f5',
      fontFamily: 'Arial, sans-serif'
    },
    authBox: {
      backgroundColor: '#ffffff',
      padding: '40px',
      borderRadius: '10px',
      boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
      textAlign: 'center',
      width: '400px'
    },
    h2: {
      marginBottom: '24px',
      fontSize: '28px',
      fontWeight: 'bold',
      color: '#333'
    },
    inputGroup: {
      marginBottom: '20px',
      textAlign: 'left'
    },
    input: {
      width: '100%',
      padding: '12px',
      border: '1px solid #ccc',
      borderRadius: '8px',
      boxSizing: 'border-box'
    },
    authButton: {
      width: '100%',
      padding: '12px',
      backgroundColor: '#4a69bd',
      color: 'white',
      border: 'none',
      borderRadius: '8px',
      cursor: 'pointer',
      fontSize: '16px',
      fontWeight: 'bold'
    },
    errorMessage: {
        color: 'red',
        marginBottom: '15px'
    },
    authLink: {
        marginTop: '20px'
    },
    link: {
        color: '#4a69bd',
        textDecoration: 'none'
    }
  };

  return (
    <div style={styles.authContainer}>
      <div style={styles.authBox}>
        <h2 style={styles.h2}>Log in</h2>
        <form onSubmit={handleSubmit}>
          <div style={styles.inputGroup}>
            <input
              type="email"
              placeholder="Example@mail.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              style={styles.input}
            />
          </div>
          <div style={styles.inputGroup}>
            <input
              type="password"
              placeholder="**********"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              style={styles.input}
            />
          </div>
          {error && <p style={styles.errorMessage}>{error}</p>}
          <button type="submit" style={styles.authButton}>Log in</button>
          <div style={styles.authLink}>
            or, <a href="/signup" style={styles.link}>sign up</a>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Login;
