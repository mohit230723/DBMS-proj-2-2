const express = require('express');
const router = express.Router();
const supabase = require('../db');

// GET /api/trains — list all trains with station names
router.get('/', async (req, res) => {
  try {
    const { data, error } = await supabase
      .from('train')
      .select(`
        *,
        source:station!train_source_station_fkey(station_name),
        destination:station!train_destination_station_fkey(station_name)
      `)
      .order('train_id');

    if (error) throw error;

    const trains = data.map(t => ({
      ...t,
      source_name: t.source?.station_name || '',
      destination_name: t.destination?.station_name || ''
    }));

    res.json(trains);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET /api/trains/search?source=1&destination=2
router.get('/search', async (req, res) => {
  try {
    const { source, destination } = req.query;
    if (!source || !destination) {
      return res.status(400).json({ error: 'Source and destination are required' });
    }

    let query = supabase
      .from('train')
      .select(`
        *,
        source:station!train_source_station_fkey(station_name),
        destination:station!train_destination_station_fkey(station_name)
      `)
      .eq('source_station', source)
      .eq('destination_station', destination);

    const { data, error } = await query;
    if (error) throw error;

    const trains = data.map(t => ({
      ...t,
      source_name: t.source?.station_name || '',
      destination_name: t.destination?.station_name || ''
    }));

    res.json(trains);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST /api/trains — add train
router.post('/', async (req, res) => {
  try {
    const { train_name, total_seats, source_station, destination_station } = req.body;
    if (!train_name || !total_seats) {
      return res.status(400).json({ error: 'Train name and total seats are required' });
    }

    const { data, error } = await supabase
      .from('train')
      .insert([{ train_name, total_seats: parseInt(total_seats), source_station: parseInt(source_station), destination_station: parseInt(destination_station) }])
      .select();

    if (error) throw error;
    res.status(201).json({ message: 'Train added successfully', data: data[0] });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// PUT /api/trains/:id — update train
router.put('/:id', async (req, res) => {
  try {
    const { train_name, total_seats, source_station, destination_station } = req.body;
    const { data, error } = await supabase
      .from('train')
      .update({ train_name, total_seats: parseInt(total_seats), source_station: parseInt(source_station), destination_station: parseInt(destination_station) })
      .eq('train_id', req.params.id)
      .select();

    if (error) throw error;
    if (data.length === 0) return res.status(404).json({ error: 'Train not found' });
    res.json({ message: 'Train updated successfully', data: data[0] });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
