document.addEventListener('DOMContentLoaded', () => {
  loadBookings();
});

async function loadBookings() {
  try {
    const bookings = await apiFetch('/api/bookings');
    const tbody = document.getElementById('bookingsBody');
    const empty = document.getElementById('emptyState');

    if (bookings.length === 0) {
      tbody.innerHTML = '';
      empty.style.display = 'block';
      return;
    }

    empty.style.display = 'none';
    tbody.innerHTML = bookings.map(b => `
      <tr>
        <td>${b.booking_id}</td>
        <td>${b.passenger_name}</td>
        <td>${b.train_name}</td>
        <td>${b.source_name} → ${b.dest_name}</td>
        <td>${formatDate(b.journey_date)}</td>
        <td>${b.coach_type}</td>
        <td>${b.seat_number}</td>
        <td>${statusBadge(b.ticket_status)}</td>
        <td>
          ${b.ticket_status === 'Confirmed'
            ? `<button class="btn btn-danger btn-sm" onclick="cancelBooking(${b.booking_id})">Cancel</button>`
            : '<span style="color:#9ca3af">—</span>'
          }
        </td>
      </tr>
    `).join('');
  } catch (err) {}
}

async function cancelBooking(id) {
  if (!confirm('Are you sure you want to cancel this booking?')) return;
  try {
    await apiFetch(`/api/bookings/${id}/cancel`, { method: 'PUT' });
    showMessage('success', 'Booking cancelled successfully');
    loadBookings();
  } catch (err) {}
}
