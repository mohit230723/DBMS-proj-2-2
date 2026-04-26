const express = require('express');
const router = express.Router();
const supabase = require('../db');

// GET /api/bookings — list all with passenger & train names
router.get('/', async (req, res) => {
  try {
    const { data, error } = await supabase
      .from('booking')
      .select(`
        *,
        passenger(name),
        train(train_name),
        source:station!booking_source_station_fkey(station_name),
        dest:station!booking_destination_station_fkey(station_name)
      `)
      .order('booking_id', { ascending: false });

    if (error) throw error;

    const bookings = data.map(b => ({
      ...b,
      passenger_name: b.passenger?.name || '',
      train_name: b.train?.train_name || '',
      source_name: b.source?.station_name || '',
      dest_name: b.dest?.station_name || ''
    }));

    res.json(bookings);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST /api/bookings — create booking + payment
router.post('/', async (req, res) => {
  try {
    const { passenger_id, train_id, source_station, destination_station, journey_date, coach_type, payment_mode, amount } = req.body;

    if (!passenger_id || !train_id || !journey_date) {
      return res.status(400).json({ error: 'Passenger, train, and journey date are required' });
    }

    // Get train total seats
    const { data: trainData, error: trainErr } = await supabase
      .from('train')
      .select('total_seats')
      .eq('train_id', train_id)
      .single();

    if (trainErr) throw trainErr;

    // Count confirmed bookings for this train to calculate next seat
    const { count, error: countErr } = await supabase
      .from('booking')
      .select('*', { count: 'exact', head: true })
      .eq('train_id', train_id)
      .eq('ticket_status', 'Confirmed');

    if (countErr) throw countErr;

    const seatNumber = (count || 0) + 1;

    if (seatNumber > trainData.total_seats) {
      return res.status(400).json({ error: 'No seats available on this train' });
    }

    // Insert booking
    const { data: bookingData, error: bookingErr } = await supabase
      .from('booking')
      .insert([{
        passenger_id: parseInt(passenger_id),
        train_id: parseInt(train_id),
        source_station: parseInt(source_station),
        destination_station: parseInt(destination_station),
        journey_date,
        coach_type,
        seat_number: seatNumber,
        ticket_status: 'Confirmed'
      }])
      .select();

    if (bookingErr) throw bookingErr;

    // Insert payment record
    const { error: payErr } = await supabase
      .from('payment')
      .insert([{
        booking_id: bookingData[0].booking_id,
        amount: parseFloat(amount) || 500.00,
        payment_mode: payment_mode || 'UPI',
        booking_status: 'Success'
      }]);

    if (payErr) throw payErr;

    res.status(201).json({
      message: `Booking confirmed! Seat #${seatNumber} assigned.`,
      data: bookingData[0]
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// PUT /api/bookings/:id/cancel — cancel booking
router.put('/:id/cancel', async (req, res) => {
  try {
    const { data, error } = await supabase
      .from('booking')
      .update({ ticket_status: 'Cancelled' })
      .eq('booking_id', req.params.id)
      .select();

    if (error) throw error;
    if (data.length === 0) return res.status(404).json({ error: 'Booking not found' });

    // Update payment status too
    await supabase
      .from('payment')
      .update({ booking_status: 'Cancelled' })
      .eq('booking_id', req.params.id);

    res.json({ message: 'Booking cancelled successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
