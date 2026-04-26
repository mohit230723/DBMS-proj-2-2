const express = require('express');
const router = express.Router();
const supabase = require('../db');

// GET /api/stations — list all stations
router.get('/', async (req, res) => {
  try {
    const { data, error } = await supabase
      .from('station')
      .select('*')
      .order('station_id');

    if (error) throw error;
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
