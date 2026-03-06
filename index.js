require('dotenv').config();
const express = require('express');
const cookieParser = require('cookie-parser');
const connectDB = require('./config/db');
const errorHandler = require('./middleware/errorHandler');
const { authenticate, adminOnly } = require('../middleware/auth')

const app = express();

connectDB();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(express.static('public'));

// Routes (add as you build them)
app.use('/api/auth', require('./routes/authRoutes'));
// app.use('/api/exams', require('./routes/examRoutes'));


//ROUTES 
// logged in users only
router.get('/exams', authenticate, examController.getAll)

// admin only
router.post('/exams', authenticate, adminOnly, examController.create)

app.use(errorHandler);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));