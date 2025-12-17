const express = require('express');
const cors = require('cors');
const app = express();
const PORT = 3002;

app.use(cors()); // Erlaubt dem Frontend den Zugriff

app.get('/', (req, res) => {
  res.json({ status: "online", message: "Backend ist erreichbar!" });
});

app.get('/api/test', (req, res) => {
  res.json({ data: "Hallo vom Node-Backend auf Port 3002!" });
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Server läuft auf http://localhost:${PORT}`);
});