const express = require('express');
const router = express.Router();

// Example route - extend as needed
router.get('/', (req, res) => {
  res.json({ message: 'API is ready' });
});

module.exports = router;
