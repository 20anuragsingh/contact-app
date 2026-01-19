const express = require('express');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const ContactList = require('../models/Contact');

const router = express.Router();

// Middleware to verify JWT token
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];
  if (token == null) return res.sendStatus(401);

  jwt.verify(token, 'your_jwt_secret', (err, user) => {
    if (err) return res.sendStatus(403);
    req.user = user;
    next();
  });
};

// Signup endpoint
router.post('/signup', async (req, res) => {
  console.log(req.body);
  const { name, email, password} = req.body;
  if (!name || !email || !password) return res.status(400).json({ error: 'All fields required' });

  const isval = await User.findOne({ email });
  if (!isval) {
    const user = new User({ name, email, password });
    await user.save();
    const token = jwt.sign({ email: user.email }, 'your_jwt_secret', { expiresIn: '1h' });
    res.json({ success: true, token, user });
  } else {
    res.json({ success: false })
  }
});

// Login endpoint
router.post('/login', async (req, res) => {
  console.log(req.body);
  const { email, password } = req.body;
  const user = await User.findOne({ email, password }); // For demo only! Use hashed passwords in production.
  if (!user) {
    return res.status(401).json({ error: "Invalid email or password" });
  }
  // Generate JWT token
  const token = jwt.sign({ email: user.email }, 'your_jwt_secret', { expiresIn: '1h' });
  res.json({ success: true, token, user });
});

// Get user profile
router.get('/user', authenticateToken, async (req, res) => {
  try {
    const token = req.user.email;
    const user = await User.findOne({ token: req.user.email });   
    console.log(user);
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }
    console.log(user);
    res.json(user);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch user data' });
  }
});

// Update user profile
router.put('/user', authenticateToken, async (req, res) => {
  try {
    const { name, email } = req.body;
    const updatedUser = await User.findOneAndUpdate(
      { email: req.user.email },
      { name, email },
      { new: true }
    );
    if (!updatedUser) {
      return res.status(404).json({ error: 'User not found' });
    }
    res.json(updatedUser);
  } catch (error) {
    res.status(500).json({ error: 'Failed to update user data' });
  }
});


// User Profile 
router.post('/profile', authenticateToken, async (req, res) => {
  try {
    console.log("1");
    const token = req.user.email;
    const profile = await User.findOne({ email: req.user.email });   
    if (!profile) {
      return res.status(404).json({ error: 'user not found' });
    }
    res.json(profile);
    console.log(profile)
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch user data' });
  }
});

// Contacts list
router.post('/contacts', authenticateToken, async (req, res) => {
  try {
    const token = req.user.email;
    const contactlist = await ContactList.findOne({ email: req.user.email });   
    // console.log(contactlist.data);
    if (!contactlist) {
      return res.status(404).json({ error: 'contact not found' });
    }
    // console.log("2");
    res.json(contactlist.data);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch user data' });
  }
});

// Create contact endpoint
router.post('/createcontact', authenticateToken, async (req, res) => {
  console.log(req.body);
  const { name, email, phone } = req.body;

  const userEmail = req.user.email; 

  const contactList = await ContactList.findOne({ email: userEmail });
  if (!contactList) {
    const newContactList = new ContactList({
      email: userEmail,
      data: [{ name, email, phone }]
    });
    await newContactList.save();
    res.json({ success: true, contacts: newContactList.data });
  } else {
    contactList.data.push({ name, email, phone });
    await contactList.save();
    res.json({ success: true, contacts: contactList.data });
  }
});


// Add user endpoint (for demo)
router.post('/adduser', async (req, res) => {
  const { name, numberOfContacts, emailOfContacts } = req.body;
  console.log('Received user data:', { name, numberOfContacts, emailOfContacts });
  res.json({ success: true, message: 'User added successfully' });
});

module.exports = router;