const express = require('express');
const router = express.Router();

// Homepage accessible to all (guest or logged in)
router.get('/homepage', (req, res) => {
  res.render('homepage', { 
    title: 'Government Services Portal',
    user: req.session.user || null
  });
});

module.exports = router;
