const mongoose = require('mongoose');

const uri = "mongodb+srv://anuragsingh2008:its-anurag@contact-app.lxphz35.mongodb.net/?appName=contact-app";

mongoose.connect(uri);

module.exports = mongoose;
