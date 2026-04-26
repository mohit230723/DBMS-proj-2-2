let trainEditId = null;

document.addEventListener('DOMContentLoaded', () => {
  loadStations('trainSource');
  loadStations('trainDest');
  loadDashboard();

  // Check for hash to switch tabs
  if (window.location.hash === '#schedules') switchTab('schedules');
  if (window.location.hash === '#staff') switchTab('staff');

  // Train form
  document.getElementById('trainForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const body = {
      train_name: document.getElementById('trainName').value,
      total_seats: document.getElementById('totalSeats').value,
      source_station: document.getElementById('trainSource').value,
      destination_station: document.getElementById('trainDest').value
    };

    try {
      if (trainEditId) {
        await apiFetch(`/api/trains/${trainEditId}`, { method: 'PUT', body: JSON.stringify(body) });
        showMessage('success', 'Train updated successfully');
        cancelTrainEdit();
      } else {
        await apiFetch('/api/trains', { method: 'POST', body: JSON.stringify(body) });
        showMessage('success', 'Train added successfully');
      }
      document.getElementById('trainForm').reset();
      loadTrains();
      loadStats();
    } catch (err) {}
  });
});

function switchTab(tabName) {
  document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
  document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
  document.getElementById('tab-' + tabName).classList.add('active');
  document.getElementById('content-' + tabName).classList.add('active');
}

async function loadDashboard() {
  loadTrains();
  loadSchedules();
  loadStaffList();
  loadStats();
}

async function loadStats() {
  try {
    const [trains, passengers, bookings, staff] = await Promise.all([
      apiFetch('/api/trains'),
      apiFetch('/api/passengers'),
      apiFetch('/api/bookings'),
      apiFetch('/api/staff')
    ]);
    document.getElementById('statTrains').textContent = trains.length;
    document.getElementById('statPassengers').textContent = passengers.length;
    document.getElementById('statBookings').textContent = bookings.length;
    document.getElementById('statStaff').textContent = staff.length;
  } catch (e) {}
}

async function loadTrains() {
  try {
    const trains = await apiFetch('/api/trains');
    const tbody = document.getElementById('trainsBody');
    tbody.innerHTML = trains.map(t => `
      <tr>
        <td>${t.train_id}</td>
        <td>${t.train_name}</td>
        <td>${t.source_name}</td>
        <td>${t.destination_name}</td>
        <td>${t.total_seats}</td>
        <td>
          <button class="btn btn-edit btn-sm" onclick="editTrain(${t.train_id}, '${t.train_name}', ${t.total_seats}, ${t.source_station}, ${t.destination_station})">Edit</button>
        </td>
      </tr>
    `).join('');
  } catch (e) {}
}

function editTrain(id, name, seats, source, dest) {
  trainEditId = id;
  document.getElementById('trainEditId').value = id;
  document.getElementById('trainName').value = name;
  document.getElementById('totalSeats').value = seats;
  document.getElementById('trainSource').value = source;
  document.getElementById('trainDest').value = dest;
  document.getElementById('trainFormTitle').textContent = 'Edit Train';
  document.getElementById('trainSubmitBtn').textContent = 'Update Train';
  document.getElementById('trainCancelBtn').style.display = 'inline-block';
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function cancelTrainEdit() {
  trainEditId = null;
  document.getElementById('trainForm').reset();
  document.getElementById('trainFormTitle').textContent = 'Add New Train';
  document.getElementById('trainSubmitBtn').textContent = 'Add Train';
  document.getElementById('trainCancelBtn').style.display = 'none';
}

async function loadSchedules() {
  try {
    const schedules = await apiFetch('/api/schedules');
    const tbody = document.getElementById('schedulesBody');
    const empty = document.getElementById('emptySchedules');

    if (schedules.length === 0) {
      tbody.innerHTML = '';
      empty.style.display = 'block';
      return;
    }
    empty.style.display = 'none';
    tbody.innerHTML = schedules.map(s => `
      <tr>
        <td>${s.train_name}</td>
        <td>${s.station_name}</td>
        <td>${s.arrival_time || '—'}</td>
        <td>${s.departure_time || '—'}</td>
        <td>${s.day_of_run}</td>
      </tr>
    `).join('');
  } catch (e) {}
}

async function loadStaffList() {
  try {
    const staff = await apiFetch('/api/staff');
    const tbody = document.getElementById('staffBody');
    const empty = document.getElementById('emptyStaff');

    if (staff.length === 0) {
      tbody.innerHTML = '';
      empty.style.display = 'block';
      return;
    }
    empty.style.display = 'none';
    tbody.innerHTML = staff.map(s => `
      <tr>
        <td>${s.staff_id}</td>
        <td>${s.staff_name}</td>
        <td>${s.role}</td>
        <td>${s.station_name}</td>
        <td>${s.salary ? '₹' + Number(s.salary).toLocaleString() : '—'}</td>
      </tr>
    `).join('');
  } catch (e) {}
}
