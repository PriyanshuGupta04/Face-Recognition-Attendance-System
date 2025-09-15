export function showToast(message, isError = false) {
  const toast = document.getElementById('toast');
  toast.textContent = message;
  toast.className = `toast show ${isError ? 'bg-red-500' : 'bg-gray-800'}`;
  setTimeout(() => toast.className = toast.className.replace('show', ''), 3000);
}

export function updateAttendanceLogUI(entries) {
  const log = document.getElementById('attendance-log');
  if (entries.length === 0) {
    log.innerHTML = '<p class="text-gray-500">No attendance marked yet.</p>';
    return;
  }
  log.innerHTML = entries.map(e => `
    <div class="log-entry flex justify-between items-center bg-gradient-to-r from-indigo-100 via-sky-100 to-white p-3 rounded-lg cursor-pointer">
      <span class="font-medium text-indigo-700">${e.name}</span>
      <span class="text-sm text-sky-600">${e.timestamp.toLocaleTimeString()}</span>
    </div>`).join('');
}

export function setLoading(show, text='') {
  const overlay = document.getElementById('loading-overlay');
  const status = document.getElementById('loading-status');
  if (show) {
    overlay.style.display = 'flex';
    if (text) status.textContent = text;
  } else {
    overlay.style.display = 'none';
  }
}

export function setAttendanceStatus(active) {
  const status = document.getElementById('attendance-status');
  status.textContent = active ? 'Status: Active' : 'Status: Inactive';
  status.classList.toggle('text-green-600', active);
  status.classList.toggle('text-gray-500', !active);
}