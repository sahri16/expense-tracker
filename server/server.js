require('dotenv').config();            // .env parhta hai
const express = require('express');    // server
const mongoose = require('mongoose');  // database
const cors = require('cors');          // React ko access deta hai

const dns = require('dns');
dns.setServers(['8.8.8.8', '1.1.1.1']);

const app = express();
app.use(cors());
app.use(express.json());               // JSON body parhta hai

app.use('/api/auth', require('./routes/auth'));
app.use('/api/expenses', require('./routes/expenses'));

// error handling
app.use((err, req, res, next) => {
  const bad = err.name === 'ValidationError' || err.name === 'CastError';
  res.status(bad ? 400 : 500).json({ message: err.message });
});

mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log('DB connected');
    app.listen(process.env.PORT, () => console.log('Server running'));
  })
  .catch(err => console.log(err.message));