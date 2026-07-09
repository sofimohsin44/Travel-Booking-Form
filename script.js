document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('booking-form');
  const msg = document.getElementById('form-message');

  function showMessage(text, success = true) {
    msg.hidden = false;
    msg.textContent = text;
    msg.style.background = success ? 'rgba(34,197,94,0.08)' : 'rgba(254,204,21,0.08)';
    msg.style.color = success ? '#065f46' : '#92400e';
    setTimeout(() => { msg.hidden = true; }, 5000);
  }

  function validateDates(dep, ret) {
    if (!dep || !ret) return false;
    const d1 = new Date(dep);
    const d2 = new Date(ret);
    return d2 >= d1;
  }

  function getFormData() {
    const fd = new FormData(form);
    const obj = {};
    for (const [k, v] of fd.entries()) obj[k] = v;
    return obj;
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    // simple constraint validation
    if (!form.checkValidity()) {
      showMessage('Please complete the required fields correctly.', false);
      return;
    }
    const dep = form.departure.value;
    const ret = form.return.value;
    if (!validateDates(dep, ret)) {
      showMessage('Return date must be the same or after the departure date.', false);
      return;
    }

    const data = getFormData();
    // Persist draft locally so the user can come back
    localStorage.setItem('travelBookingDraft', JSON.stringify(data));

    // Show success message
    showMessage('Booking saved locally.');
  });

  // populate draft if present
  const draft = localStorage.getItem('travelBookingDraft');
  if (draft) {
    try {
      const obj = JSON.parse(draft);
      for (const key of Object.keys(obj)) {
        const el = form.elements[key];
        if (!el) continue;
        el.value = obj[key];
      }
      showMessage('Draft loaded from localStorage.');
    } catch (err) {
      console.warn('Failed to parse draft', err);
    }
  }
});
