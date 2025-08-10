require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');

const app = express();

// connect DB
connectDB(process.env.MONGO_URI);

// middleware
app.use(cors());
app.use(express.json());

// routes
app.use('/api/books', require('./routes/books'));
app.use('/api/borrowers', require('./routes/borrowers'));

app.get('/', (req, res) => res.send('Library API is running'));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server started on port ${PORT}`);
});
