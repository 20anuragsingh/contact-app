import logo from './logo.svg';
// import Main_page from "./components/main_page";
import Navbar from './components/navbar';
import SlideMenu from './components/slide_menu';
import React, { useState, useEffect } from 'react';
import { BrowserRouter , Routes,Route } from 'react-router-dom';
import ContactList from './components/main_page';
import Login from './components/login';
import Signup from './components/signup';
import NotLogin from './components/notLogin';
import Profile from './components/profile';
import AddContacts from './components/add_contacts';
import './App.css';


function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [login, setlogin] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) setlogin(true);
    else setlogin(false);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    setlogin(false);
  };

  return (
    <BrowserRouter>
    <div>
      <Navbar onMenuClick={() => setMenuOpen(true)} />
      <SlideMenu open={menuOpen} onClose={() => setMenuOpen(false)} onLogout={handleLogout} />
      <Routes>
        
          <Route path="/" element={
            login ? <ContactList /> : <NotLogin/>
          } />
        
          
        
        <Route path="/login" element={<Login />} />
        <Route path='/signup' element={<Signup />}/>
        <Route path='/profile' element={<Profile />}/>
        <Route path='/addContacts' element={<AddContacts />}/>
      </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
