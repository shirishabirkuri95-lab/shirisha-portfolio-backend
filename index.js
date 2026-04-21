const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

const ContactSchema = new mongoose.Schema({
  name: String,
  email: String,
  message: String,
  date: { type: Date, default: Date.now }
});
const Contact = mongoose.model('Contact', ContactSchema);

mongoose.connect(process.env.MONGO_URL)
  .then(() => console.log('MongoDB Connected Successfully ✅'))
  .catch(err => console.log('MongoDB Connection Error:', err));

app.post('/api/contact', async (req, res) => {
  try {
    const newContact = new Contact(req.body);
    await newContact.save();
    res.status(200).json({ success: true, msg: 'Message sent successfully!' });
  } catch (error) {
    res.status(500).json({ success: false, msg: 'Server error' });
  }
});

app.get('/', (req, res) => {
  res.send('Shirisha Backend API Running 🚀');
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Backend Server running on http://localhost:${PORT}`));