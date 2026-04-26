document.addEventListener('DOMContentLoaded', () => {
  loadStations('source');
  loadStations('destination');

  document.getElementById('searchForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const source = document.getElementById('source').value;
    const destination = document.getElementById('destination').value;

    if (source === destination) {
      showMessage('error', 'Source and destination cannot be the same');
      return;
    }

    try {
      const trains = await apiFetch(`/api/trains/search?source=${source}&destination=${destination}`);
      const resultsCard = document.getElementById('resultsCard');
      const tbody = document.getElementById('resultsBody');
      const noResults = document.getElementById('noResults');

      resultsCard.style.display = 'block';
      tbody.innerHTML = '';

      if (trains.length === 0) {
        noResults.style.display = 'block';
        return;
      }

      noResults.style.display = 'none';
      trains.forEach(t => {
        tbody.innerHTML += `
          <tr>
            <td>${t.train_id}</td>
            <td>${t.train_name}</td>
            <td>${t.source_name}</td>
            <td>${t.destination_name}</td>
            <td>${t.total_seats}</td>
            <td><a href="/booking.html?train=${t.train_id}" class="btn btn-primary btn-sm">Book Now</a></td>
          </tr>
        `;
      });
    } catch (err) {}
  });
});
