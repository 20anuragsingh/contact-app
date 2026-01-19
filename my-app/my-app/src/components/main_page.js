import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const ContactList = () => {
  const [contacts, setContacts] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchContacts = async () => {
      try {
        const token = localStorage.getItem('token');
        if (!token) {
          console.log("No token found");
          navigate('/login');
          return;
        }

        const response = await fetch('api/contacts', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${localStorage.getItem('token')}`
          },
          body: JSON.stringify(),
        });

        if (response.ok) {
          const data = await response.json();
          setContacts(data);
        } else {
          console.error('Failed to fetch contacts');
        }
      } catch (error) {
        console.error('Error fetching contacts:', error);
      }
    };

    fetchContacts();
  }, [navigate]);

  const styles = {
    container: {
      padding: '40px 20px',
      backgroundColor: '#f0f2f5',
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, "Noto Sans", sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji"',
      minHeight: '100vh',
      boxSizing: 'border-box'
    },
    authBox: {
      backgroundColor: '#ffffff',
      padding: '30px 40px',
      borderRadius: '12px',
      boxShadow: '0 6px 18px rgba(0, 0, 0, 0.07)',
      textAlign: 'center',
      maxWidth: '1200px',
      margin: '0 auto'
    },
    h2: {
      marginBottom: '30px',
      fontSize: '32px',
      fontWeight: '600',
      color: '#1f2937'
    },
    contactList: {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
        gap: '25px',
    },
    contactItem: {
        backgroundColor: '#fff',
        padding: '20px',
        borderRadius: '10px',
        boxShadow: '0 4px 12px rgba(0, 0, 0, 0.08)',
        textAlign: 'left',
        border: '1px solid #eef2f7',
        transition: 'transform 0.3s ease, box-shadow 0.3s ease',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        height: '100%'
    },
    contactInfo: {
      flexGrow: 1
    },
    foot: {
        margin: '0 0 12px 0',
        color: '#4b5563',
        fontSize: '1rem',
    },
    authButton: {
      padding: '10px 15px',
      backgroundColor: '#ef4444',
      color: 'white',
      border: 'none',
      borderRadius: '6px',
      cursor: 'pointer',
      fontWeight: '500',
      marginTop: '15px',
      transition: 'background-color 0.3s ease',
      alignSelf: 'flex-end'
    },
    noContacts: {
        color: '#6b7280',
        fontSize: '1.1rem',
        marginTop: '30px'
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.authBox}>
        <h2 style={styles.h2}>Contact List</h2>
        <div style={styles.contactList}>
          {contacts && contacts.length > 0 ? (
            contacts.map((contact, index) => (
              <div key={index} style={styles.contactItem}>
                <div style={styles.contactInfo}>
                    <p style={styles.foot}><strong>Name:</strong> {contact.name}</p>
                    <p style={styles.foot}><strong>Email:</strong> {contact.email}</p>
                    <p style={styles.foot}><strong>Phone:</strong> {contact.phone}</p>
                </div>
                <button style={styles.authButton} type="submit">Delete Contact</button>
              </div>
            ))
          ) : (
            <p style={styles.noContacts}>No contacts found.</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default ContactList;
