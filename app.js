const express = require('express');
const path = require('path');
const mainRoutes = require('./routes/main');

const app = express();
const PORT = process.env.PORT || 3000;

// Set EJS as the template engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Static files
app.use(express.static(path.join(__dirname, 'public')));

// Routes
app.use('/', mainRoutes);

// Start server
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));