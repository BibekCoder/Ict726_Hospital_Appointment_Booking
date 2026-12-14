const doctors = [
    { id: 'michael', name: 'Dr. Michael Perera', specialty: 'General Surgeon', qualifications: 'MBBS, PhD, FRACS', available: '2027-01-05' },
    { id: 'samuel', name: 'Dr. Samuel Tang', specialty: 'General Physician', qualifications: 'MBBS, MD, FRACP', available: '2027-01-12' },
    { id: 'raya', name: 'Dr. Raya Grishina Gun', specialty: 'Cardiologist', qualifications: 'MBBS, MD, FRACP', available: '2026-12-19' }
];
const times = ['09:30', '10:00', '10:30', '12:30', '13:30', '14:30', '15:30', '16:00', '16:30'];
const demoDate = '2026-12-12';
const storageKey = 'appointment-booker-demo-v1';
const sampleAppointments = [
    { id: 'a1', doctor: 'michael', date: '2026-12-14', time: '16:00', status: 'Confirmed' },
    { id: 'a2', doctor: 'samuel', date: '2026-12-20', time: '13:00', status: 'Confirmed' },
    { id: 'a3', doctor: 'raya', date: '2026-11-28', time: '12:30', status: 'Completed' },
    { id: 'a4', doctor: 'samuel', date: '2026-11-20', time: '12:00', status: 'Completed' },
    { id: 'a5', doctor: 'raya', date: '2026-11-14', time: '16:00', status: 'Completed' },
    { id: 'a6', doctor: 'michael', date: '2026-11-10', time: '16:00', status: 'Completed' },
    { id: 'a7', doctor: 'raya', date: '2026-11-02', time: '10:30', status: 'Completed' }
];
const get = id => document.getElementById(id);
const getDoctor = id => doctors.find(doctor => doctor.id === id);
const dateLabel = value => new Date(value + 'T12:00:00').toLocaleDateString('en-AU', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' });
const timeLabel = value => {
    const [hour, minute] = value.split(':').map(Number);
    return (hour % 12 || 12) + ':' + String(minute).padStart(2, '0') + (hour < 12 ? ' AM' : ' PM');
};
function validDate(value) {
    if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
    const parsed = new Date(value + 'T00:00:00Z');
    return !Number.isNaN(parsed.getTime()) && parsed.toISOString().slice(0, 10) === value;
}
function readAppointments() {
    try {
        const data = JSON.parse(localStorage.getItem(storageKey));
        if (Array.isArray(data) && data.every(a => a && typeof a.id === 'string' && /^[a-z0-9-]+$/.test(a.id) && getDoctor(a.doctor) && validDate(a.date) && typeof a.time === 'string' && /^([01]\d|2[0-3]):[0-5]\d$/.test(a.time) && ['Confirmed','Completed','Cancelled'].includes(a.status))) return data;
    } catch (error) { /* Storage may be unavailable in private browsing. */ }
    return sampleAppointments.map(a => ({ ...a }));
}
let appointments = readAppointments();
function saveAppointments(next) {
    try {
        localStorage.setItem(storageKey, JSON.stringify(next));
        appointments = next;
        return true;
    } catch (error) {
        return false;
    }
}
function upcoming(a) { return a.status === 'Confirmed' && a.date >= demoDate; }
function appointmentOrder(a, b) { return (a.date + a.time).localeCompare(b.date + b.time); }
function card(a) {
    return `<article class="appointment-card"><h3>${getDoctor(a.doctor).name}</h3><p><time datetime="${a.date}">${dateLabel(a.date)}</time></p><p><time datetime="${a.time}">${timeLabel(a.time)}</time></p><span class="status ${upcoming(a) ? '' : 'past'}">${a.status}</span></article>`;
}
function appointmentRow(a) {
    return `<article class="appointment-row"><div class="date-block"><strong><time datetime="${a.date}">${dateLabel(a.date)}</time></strong></div><div class="row-details"><h2>${getDoctor(a.doctor).name}</h2><p><time datetime="${a.time}">${timeLabel(a.time)}</time> · ${getDoctor(a.doctor).specialty}</p><span class="status ${upcoming(a) ? '' : 'past'}">${a.status}</span></div>${upcoming(a) ? `<div class="row-actions"><button class="button outline cancel-appointment" type="button" data-id="${a.id}" aria-label="Cancel appointment with ${getDoctor(a.doctor).name} on ${dateLabel(a.date)}">Cancel</button></div>` : ''}</article>`;
}
function renderAppointments() {
    const current = appointments.filter(upcoming).sort(appointmentOrder);
    const past = appointments.filter(a => !upcoming(a)).sort((a, b) => appointmentOrder(b, a));
    if (get('home-current')) get('home-current').innerHTML = current.slice(0, 4).map(card).join('') || '<p>No upcoming appointments.</p>';
    if (get('home-history')) get('home-history').innerHTML = past.slice(0, 4).map(card).join('') || '<p>No appointment history.</p>';
    if (get('current-list')) get('current-list').innerHTML = current.map(appointmentRow).join('') || '<p>No upcoming appointments. Book a new appointment to get started.</p>';
    if (get('history-list')) get('history-list').innerHTML = past.map(appointmentRow).join('') || '<p>No appointment history.</p>';
}
renderAppointments();
if (get('current-list')) {
    get('current-list').addEventListener('click', event => {
        const button = event.target.closest('.cancel-appointment');
        if (!button) return;
        if (!window.confirm('Cancel this demonstration appointment?')) return;
        const next = readAppointments().map(a => a.id === button.dataset.id ? { ...a, status: 'Cancelled' } : a);
        if (saveAppointments(next)) {
            renderAppointments();
            get('appointment-message').textContent = 'Appointment cancelled. You can find it in History.';
            get('appointment-message').tabIndex = -1;
            get('appointment-message').focus();
        } else get('appointment-message').textContent = 'Unable to save changes. Please enable browser storage.';
    });
}
if (get('reset-demo')) {
    get('reset-demo').addEventListener('click', () => {
        if (!window.confirm('Reset all demo appointments to the original examples?')) return;
        try {
            localStorage.removeItem(storageKey);
            get('reset-message').textContent = 'Demo appointments reset.';
        } catch (error) { get('reset-message').textContent = 'Browser storage could not be cleared.'; }
    });
}
if (get('booking-search')) {
    const form = get('booking-search');
    const dateInput = get('search-date');
    const doctorInput = get('search-doctor');
    const results = get('booking-results');
    const message = get('booking-message');
    const query = new URLSearchParams(location.search);
    const requestedDate = query.get('date');
    const requestedDoctor = query.get('doctor') || '';
    if (validDate(requestedDate) && requestedDate >= demoDate) dateInput.value = requestedDate;
    doctorInput.value = (getDoctor(requestedDoctor)?.name || requestedDoctor).slice(0, 80);
    let pending = null;
    let previousButton = null;
    let resultDate = dateInput.value;
    function taken(doctor, date, time) {
        return appointments.some(a => a.doctor === doctor && a.date === date && a.time === time && a.status === 'Confirmed');
    }
    function doctorCard(doctor, date) {
        const options = times.map(time => `<label class="time-option"><input type="radio" name="slot-${doctor.id}" value="${time}" ${taken(doctor.id, date, time) ? 'disabled' : ''}><span>${time}</span></label>`).join('');
        return `<article class="result-card" data-doctor="${doctor.id}"><div class="result-top"><div><h3>${doctor.name}</h3><p class="specialty">${doctor.specialty}</p><p>${doctor.qualifications}</p></div><img class="portrait" src="images/${doctor.id}.svg" alt="" width="68" height="68"></div><fieldset><legend>Available times (24-hour)</legend><div class="time-grid">${options}</div></fieldset><p class="small">${times.filter(time => !taken(doctor.id, date, time)).length} time slots remaining</p><button class="button outline select-booking" type="button" aria-label="Book with ${doctor.name}" ${times.every(time => taken(doctor.id, date, time)) ? 'disabled' : ''}>Book</button></article>`;
    }
    function searchDoctors() {
        if (!form.reportValidity()) return;
        pending = null;
        get('confirmation').hidden = true;
        appointments = readAppointments();
        resultDate = dateInput.value;
        const keyword = doctorInput.value.trim().toLowerCase();
        const matched = doctors.filter(d => (d.name + ' ' + d.specialty).toLowerCase().includes(keyword) && resultDate >= d.available);
        get('results-status').textContent = `${matched.length} doctor${matched.length === 1 ? '' : 's'} available`;
        results.innerHTML = `<h3><time datetime="${resultDate}">${dateLabel(resultDate)}</time></h3>` + (matched.length ? `<div class="result-grid">${matched.map(d => doctorCard(d, resultDate)).join('')}</div>` : '<p>No doctors match your search for this date. Try a different doctor, specialty or later date.</p>');
    }
    form.addEventListener('submit', event => {
        event.preventDefault();
        message.textContent = '';
        searchDoctors();
    });
    form.addEventListener('input', () => {
        pending = null;
        get('confirmation').hidden = true;
        results.innerHTML = '<p>Press Search to view appointments for your updated preferences.</p>';
        get('results-status').textContent = '';
        message.textContent = '';
    });
    results.addEventListener('click', event => {
        const button = event.target.closest('.select-booking');
        if (!button) return;
        const card = button.closest('.result-card');
        const selected = card.querySelector('input:checked');
        if (!selected) {
            message.textContent = 'Please choose an available time before booking.';
            card.querySelector('input:not(:disabled)')?.focus();
            return;
        }
        previousButton = button;
        pending = { doctor: card.dataset.doctor, date: resultDate, time: selected.value, status: 'Confirmed' };
        get('confirm-details').textContent = `${getDoctor(pending.doctor).name} — ${dateLabel(pending.date)} at ${timeLabel(pending.time)}`;
        message.textContent = '';
        get('confirmation').hidden = false;
        get('confirm-heading').focus();
    });
    get('cancel-review').addEventListener('click', () => {
        pending = null;
        get('confirmation').hidden = true;
        previousButton?.focus();
    });
    get('confirm-booking').addEventListener('click', () => {
        if (!pending) return;
        appointments = readAppointments();
        if (taken(pending.doctor, pending.date, pending.time)) {
            searchDoctors();
            message.textContent = 'That time is already booked. Please choose another time.';
            return;
        }
        const next = [...appointments, { ...pending, id: 'booking-' + Date.now() }];
        if (!saveAppointments(next)) {
            message.textContent = 'Unable to save your booking. Please enable browser storage or run the site using a local server.';
            return;
        }
        searchDoctors();
        message.textContent = 'Demo appointment confirmed. View it on the Appointments page.';
        message.tabIndex = -1;
        message.focus();
    });
    searchDoctors();
}
