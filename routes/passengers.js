const express = require('express');
const router = express.Router();
const supabase = require('../db');

// GET /api/passengers — list all
router.get('/', async (req, res) => {
  try {
    const { data, error } = await supabase
      .from('passenger')
      .select('*')
      .order('passenger_id');

    if (error) throw error;
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST /api/passengers — create
router.post('/', async (req, res) => {
  try {
    const { name, age, gender } = req.body;
    if (!name) return res.status(400).json({ error: 'Name is required' });

    const { data, error } = await supabase
      .from('passenger')
      .insert([{ name, age: parseInt(age), gender }])
      .select();

    if (error) throw error;
    res.status(201).json({ message: 'Passenger created successfully', data: data[0] });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// PUT /api/passengers/:id — update
router.put('/:id', async (req, res) => {
  try {
    const { name, age, gender } = req.body;
    const { data, error } = await supabase
      .from('passenger')
      .update({ name, age: parseInt(age), gender })
      .eq('passenger_id', req.params.id)
      .select();

    if (error) throw error;
    if (data.length === 0) return res.status(404).json({ error: 'Passenger not found' });
    res.json({ message: 'Passenger updated successfully', data: data[0] });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// DELETE /api/passengers/:id — delete
router.delete('/:id', async (req, res) => {
  try {
    const { data, error } = await supabase
      .from('passenger')
      .delete()
      .eq('passenger_id', req.params.id)
      .select();

    if (error) throw error;
    if (data.length === 0) return res.status(404).json({ error: 'Passenger not found' });
    res.json({ message: 'Passenger deleted successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
