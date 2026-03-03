const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const path = require('path');

const authRoutes = require('./routes/auth');
const contactRoutes = require('./routes/contact');

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(bodyParser.json());

// ✅ API Routes
app.use('/api/auth', authRoutes);
app.use('/api/contact', contactRoutes);

// ✅ Frontend Serve Karne Ke Liye (IMPORTANT)
app.use(express.static(path.join(__dirname, 'balaji-electronics')));

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'balaji-electronics', 'index.html'));
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
