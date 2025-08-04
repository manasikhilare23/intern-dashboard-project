const express = require('express');
const cors = require('cors');
const app = express();
const PORT = 3001;

app.use(cors());

app.get('/api/user', (req, res) => {
  res.json({
    name: "Manasi",
    referralCode: "manasi2025",
    totalDonations: 10000
  });
});

app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
