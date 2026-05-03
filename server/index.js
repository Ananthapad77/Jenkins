const express = require('express');
const cors = require('cors');
const app = express();
app.use(cors());
app.use(express.json());

app.get('/health', (req, res) => {
  res.json({ status: 'OK', message: 'Server is running!' });
});

app.get('/api/hello', (req, res) => {
  res.json({ message: 'Hello from Jenkins Pipeline!' });
});

app.listen(5000, () => console.log('Server running on port 5000'));
