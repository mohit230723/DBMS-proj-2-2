let editingId = null;

document.addEventListener('DOMContentLoaded', () => {
  loadPassengers();

  document.getElementById('passengerForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const body = {
      name: document.getElementById('name').value,
      age: document.getElementById('age').value,
      gender: document.getElementById('gender').value
    };

    try {
      if (editingId) {
        await apiFetch(`/api/passengers/${editingId}`, { method: 'PUT', body: JSON.stringify(body) });
        showMessage('success', 'Passenger updated successfully');
        cancelEdit();
      } else {
        await apiFetch('/api/passengers', { method: 'POST', body: JSON.stringify(body) });
        showMessage('success', 'Passenger registered successfully');
      }
      document.getElementById('passengerForm').reset();
      loadPassengers();
    } catch (err) {}
  });
});

async function loadPassengers() {
  try {
    const passengers = await apiFetch('/api/passengers');
    const tbody = document.getElementById('passengerBody');
    const empty = document.getElementById('emptyState');

    if (passengers.length === 0) {
      tbody.innerHTML = '';
      empty.style.display = 'block';
      return;
    }

    empty.style.display = 'none';
    tbody.innerHTML = passengers.map(p => `
      <tr>
        <td>${p.passenger_id}</td>
        <td>${p.name}</td>
        <td>${p.age}</td>
        <td>${p.gender}</td>
        <td>
          <button class="btn btn-edit btn-sm" onclick="editPassenger(${p.passenger_id}, '${p.name}', ${p.age}, '${p.gender}')">Edit</button>
          <button class="btn btn-danger btn-sm" onclick="deletePassenger(${p.passenger_id})">Delete</button>
        </td>
      </tr>
    `).join('');
  } catch (err) {}
}

function editPassenger(id, name, age, gender) {
  editingId = id;
  document.getElementById('editId').value = id;
  document.getElementById('name').value = name;
  document.getElementById('age').value = age;
  document.getElementById('gender').value = gender;
  document.getElementById('formTitle').textContent = 'Edit Passenger';
  document.getElementById('submitBtn').textContent = 'Update Passenger';
  document.getElementById('cancelBtn').style.display = 'inline-block';
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function cancelEdit() {
  editingId = null;
  document.getElementById('passengerForm').reset();
  document.getElementById('formTitle').textContent = 'Register New Passenger';
  document.getElementById('submitBtn').textContent = 'Register Passenger';
  document.getElementById('cancelBtn').style.display = 'none';
}

async function deletePassenger(id) {
  if (!confirm('Are you sure you want to delete this passenger?')) return;
  try {
    await apiFetch(`/api/passengers/${id}`, { method: 'DELETE' });
    showMessage('success', 'Passenger deleted successfully');
    loadPassengers();
  } catch (err) {}
}
