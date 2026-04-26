// Shared utilities for all pages
const API = '';

// Show success/error message
function showMessage(type, text) {
  // Remove existing messages
  document.querySelectorAll('.message.show').forEach(m => m.classList.remove('show'));
  
  let msg = document.getElementById('message');
  if (!msg) {
    msg = document.createElement('div');
    msg.id = 'message';
    msg.className = 'message';
    const container = document.querySelector('.container');
    if (container) container.insertBefore(msg, container.firstChild.nextSibling);
  }
  
  msg.className = `message message-${type} show`;
  msg.textContent = text;
  
  setTimeout(() => msg.classList.remove('show'), 4000);
}

// Fetch wrapper with error handling
async function apiFetch(url, options = {}) {
  try {
    const res = await fetch(API + url, {
      headers: { 'Content-Type': 'application/json' },
      ...options
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Something went wrong');
    return data;
  } catch (err) {
    showMessage('error', err.message);
    throw err;
  }
}

// Load stations into a select dropdown
async function loadStations(selectId) {
  try {
    const stations = await apiFetch('/api/stations');
    const select = document.getElementById(selectId);
    if (!select) return;
    select.innerHTML = '<option value="">Select Station</option>';
    stations.forEach(s => {
      select.innerHTML += `<option value="${s.station_id}">${s.station_name} (${s.location})</option>`;
    });
  } catch (e) {}
}

// Format date for display
function formatDate(dateStr) {
  if (!dateStr) return '';
  return new Date(dateStr).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
}

// Status badge HTML
function statusBadge(status) {
  const cls = status === 'Confirmed' ? 'badge-confirmed' : status === 'Cancelled' ? 'badge-cancelled' : 'badge-success';
  return `<span class="badge ${cls}">${status}</span>`;
}
