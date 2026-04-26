const express = require('express');
const router = express.Router();
const supabase = require('../db');

// GET /api/staff — list all with station names
router.get('/', async (req, res) => {
  try {
    const { data, error } = await supabase
      .from('staff')
      .select(`
        *,
        station(station_name)
      `)
      .order('staff_id');

    if (error) throw error;

    const staffList = data.map(s => ({
      ...s,
      station_name: s.station?.station_name || ''
    }));

    res.json(staffList);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
