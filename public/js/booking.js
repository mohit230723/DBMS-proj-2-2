document.addEventListener('DOMContentLoaded', async () => {
  // Load dropdowns
  loadStations('source');
  loadStations('destination');

  // Load passengers
  try {
    const passengers = await apiFetch('/api/passengers');
    const sel = document.getElementById('passenger');
    sel.innerHTML = '<option value="">Select Passenger</option>';
    passengers.forEach(p => {
      sel.innerHTML += `<option value="${p.passenger_id}">${p.name} (ID: ${p.passenger_id})</option>`;
    });
  } catch (e) {}

  // Load trains
  try {
    const trains = await apiFetch('/api/trains');
    const sel = document.getElementById('train');
    sel.innerHTML = '<option value="">Select Train</option>';
    trains.forEach(t => {
      sel.innerHTML += `<option value="${t.train_id}">${t.train_name} (${t.train_id})</option>`;
    });

    // Pre-select train from URL param
    const params = new URLSearchParams(window.location.search);
    const trainParam = params.get('train');
    if (trainParam) sel.value = trainParam;
  } catch (e) {}

  // Set minimum date to today
  const dateInput = document.getElementById('journeyDate');
  dateInput.min = new Date().toISOString().split('T')[0];

  // Form submit
  document.getElementById('bookingForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const body = {
      passenger_id: document.getElementById('passenger').value,
      train_id: document.getElementById('train').value,
      source_station: document.getElementById('source').value,
      destination_station: document.getElementById('destination').value,
      journey_date: document.getElementById('journeyDate').value,
      coach_type: document.getElementById('coachType').value,
      amount: document.getElementById('amount').value,
      payment_mode: document.getElementById('paymentMode').value
    };

    if (body.source_station === body.destination_station) {
      showMessage('error', 'Source and destination cannot be the same');
      return;
    }

    try {
      const result = await apiFetch('/api/bookings', { method: 'POST', body: JSON.stringify(body) });
      showMessage('success', result.message);
      document.getElementById('bookingForm').reset();
      dateInput.min = new Date().toISOString().split('T')[0];
    } catch (err) {}
  });
});
