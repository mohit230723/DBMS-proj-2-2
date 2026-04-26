const express = require('express');
const router = express.Router();
const supabase = require('../db');

// GET /api/schedules — list all with train & station names
router.get('/', async (req, res) => {
  try {
    const { data, error } = await supabase
      .from('train_schedule')
      .select(`
        *,
        train(train_name),
        station(station_name)
      `)
      .order('train_id');

    if (error) throw error;

    const schedules = data.map(s => ({
      ...s,
      train_name: s.train?.train_name || '',
      station_name: s.station?.station_name || ''
    }));

    res.json(schedules);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
