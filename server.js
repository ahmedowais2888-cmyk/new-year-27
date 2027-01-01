// Simple Node.js server to serve your website
const express = require('express');
const app = express();
const path = require('path');

// Serve static files from the website directory
app.use(express.static('.'));
// Always return the index.html for any route (Express 5 compatible)
app.get('{*any}', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🌐 Website is live at http://localhost:${PORT}`);
  console.log('📁 Serving files from:', __dirname);
  console.log('✨ Press Ctrl+C to stop');
});