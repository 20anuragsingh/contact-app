const mongoose = require('mongoose');

const ContactSchema = new mongoose.Schema({
  email: String,
  data: [
    {
      name: String,
      email: String,
      phone: String
    }
  ]
});

const ContactList = mongoose.model("contacts", ContactSchema);

module.exports = ContactList;
