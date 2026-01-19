import React from 'react';

const NotLogin = () => {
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
      width: '400px',
      maxWidth: '90%'
    },
    h2: {
      marginBottom: '16px',
      fontSize: '24px',
      fontWeight: '600',
      color: '#333'
    },
    p: {
      marginBottom: '24px',
      color: '#666',
      fontSize: '16px'
    },
    authButton: {
      display: 'inline-block',
      width: '100%',
      padding: '12px 0',
      backgroundColor: '#4a69bd',
      color: 'white',
      border: 'none',
      borderRadius: '8px',
      cursor: 'pointer',
      fontSize: '16px',
      fontWeight: 'bold',
      textDecoration: 'none',
      boxSizing: 'border-box'
    }
  };

  return (
    <div style={styles.authContainer}>
      <div style={styles.authBox}>
        <h2 style={styles.h2}>You are not logged in.</h2>
        <p style={styles.p}>Please login to see your contact list.</p>
        <a href="/login" style={styles.authButton}>
          Login
        </a>
      </div>
    </div>
  );
};

export default NotLogin;
