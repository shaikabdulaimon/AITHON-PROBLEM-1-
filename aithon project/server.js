const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(bodyParser.json());
app.use(express.static(path.join(__dirname, 'public')));

// Basic route to check server status
app.get('/api/status', (req, res) => {
  res.json({ status: 'Server is running' });
});

// Placeholder for chatbot query processing
app.post('/api/chat', (req, res) => {
  const { message } = req.body;

  // Simple static responses for demonstration
  let response = "Sorry, I didn't understand that. Can you please rephrase?";

  if (message) {
    const msg = message.toLowerCase();
    if (msg.includes('schedule')) {
      response = 'Academic schedules are available on the student portal from 9 AM to 5 PM.';
    } else if (msg.includes('library')) {
      response = 'The library is open from 8 AM to 10 PM on weekdays.';
    } else if (msg.includes('dining')) {
      response = 'Dining services are available from 7 AM to 9 PM in the campus cafeteria.';
    } else if (msg.includes('events')) {
      response = 'Campus events are updated weekly on the events board and website.';
    } else if (msg.includes('administrative')) {
      response = 'For administrative procedures, please visit the admin office or check the website.';
    }
  }

  res.json({ reply: response });
});

// Serve frontend for all other routes
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public/index.html'));
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
