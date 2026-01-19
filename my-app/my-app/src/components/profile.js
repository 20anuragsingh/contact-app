import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const Profile = () => {
  const [user, setUser] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const token = localStorage.getItem('token');
        if (!token) {
          navigate('/login');
          return;
        }

        const response = await fetch('api/profile', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
          },
          body: JSON.stringify(),
        });

        if (!response.ok) {
          throw new Error('Failed to fetch user data');
        }

        const data = await response.json();
        setUser(data);
      } catch (error) {
        console.error('Failed to fetch user data', error);
        navigate('/login');
      }
    };

    fetchUser();
  }, [navigate]);

  const handleEditClick = () => {
    setIsEditing(true);
  };

  const handleSaveClick = async () => {
    try {
      const response = await fetch('/api/user', { 
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`,
        },
        body: JSON.stringify(user),
      });
      const data = await response.json();
      setUser(data);
      setIsEditing(false);
    } catch (error) {
      console.error('Failed to update user data', error);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setUser((prevUser) => ({
      ...prevUser,
      [name]: value,
    }));
  };

  // Inline styles
  const styles = {
    profileContainer: {
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      height: '100vh',
      backgroundColor: '#e9e9e9',
      fontFamily: 'Arial, sans-serif'
    },
    profileCard: {
      backgroundColor: '#fff',
      borderRadius: '15px',
      boxShadow: '0 4px 8px rgba(0, 0, 0, 0.2)',
      overflow: 'hidden',
      width: '350px',
      textAlign: 'center',
    },
    profileHeader: {
      backgroundColor: '#4a69bd',
      color: '#fff',
      padding: '30px 20px',
    },
    profileBody: {
      padding: '20px',
    },
    profileInfo: {
      marginBottom: '20px',
    },
    infoItem: {
      display: 'flex',
      justifyContent: 'space-between',
      padding: '10px 0',
      borderBottom: '1px solid #eee',
    },
    authButton: {
      width: '100%',
      padding: '10px',
      backgroundColor: '#00b8d4',
      color: 'white',
      border: 'none',
      borderRadius: '5px',
      cursor: 'pointer',
      marginTop: '10px'
    },
    inputGroup: {
        marginBottom: '15px',
        textAlign: 'left'
    },
    label: {
        display: 'block',
        marginBottom: '5px',
        color: '#555'
    },
    input: {
        width: '100%',
        padding: '8px',
        border: '1px solid #ccc',
        borderRadius: '4px'
    }
  };

  if (!user) {
    return <div style={styles.profileContainer}>Loading...</div>;
  }

  return (
    <div style={styles.profileContainer}>
      <div style={styles.profileCard}>
        <div style={styles.profileHeader}>
          <h2>{isEditing ? 'Edit Profile' : 'User Profile'}</h2>
        </div>
        <div style={styles.profileBody}>
          {isEditing ? (
            <form>
              <div style={styles.inputGroup}>
                <label style={styles.label}>Name</label>
                <input
                  type="text"
                  name="name"
                  value={user.name}
                  onChange={handleChange}
                  style={styles.input}
                />
              </div>
              <div style={styles.inputGroup}>
                <label style={styles.label}>Email</label>
                <input
                  type="email"
                  name="email"
                  value={user.email}
                  onChange={handleChange}
                  style={styles.input}
                />
              </div>
              <button type="button" style={styles.authButton} onClick={handleSaveClick}>
                Save
              </button>
            </form>
          ) : (
            <div style={styles.profileInfo}>
              <div style={styles.infoItem}>
                <strong>Name:</strong>
                <p>{user.name}</p>
              </div>
              <div style={styles.infoItem}>
                <strong>Email:</strong>
                <p>{user.email}</p>
              </div>
              <button type="button" style={styles.authButton} onClick={handleEditClick}>
                Edit
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Profile;
