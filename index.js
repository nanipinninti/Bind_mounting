require('dotenv').config();
const express = require('express');

const path = require('path');
const app = express();
const PORT = process.env.PORT || 3000;



app.get('/', (req, res) => {
    console.log("Edits will reflect without rebuilding the image!");
    res.sendFile(path.join(__dirname, 'src', 'index.html'));
    });

// Start the server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
}); 