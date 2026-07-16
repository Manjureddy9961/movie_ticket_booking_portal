document.getElementById('logout-btn').addEventListener('click', async function () {
    await fetch('/api/logout', { method: 'POST' });
    window.location.href = '/login.html';
  });
  
  document.getElementById('booking-form').addEventListener('submit', async function (e) {
    e.preventDefault();
  
    const alertBox = document.getElementById('alert-box');
    const ticketBox = document.getElementById('ticket-box');
    alertBox.innerHTML = '';
    ticketBox.innerHTML = '';
  
    const payload = {
      customer_name: document.getElementById('customer_name').value,
      email: document.getElementById('email').value,
      movie_name: document.getElementById('movie_name').value,
      seats: document.getElementById('seats').value,
      booking_date: document.getElementById('booking_date').value
    };
  
    try {
      const res = await fetch('/api/booking', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      const data = await res.json();
  
      if (data.success) {
        const b = data.booking;
        ticketBox.innerHTML = `
          <div class="ticket">
            <div class="ticket-head">
              <div class="check">&#10003;</div>
              <h3>Ticket Booked Successfully!</h3>
            </div>
            <div class="perforation"></div>
            <div class="ticket-body">
              <div class="ticket-row"><span class="k">Customer</span><span class="v">${b.customer_name}</span></div>
              <div class="ticket-row"><span class="k">Email</span><span class="v">${b.email}</span></div>
              <div class="ticket-row"><span class="k">Movie</span><span class="v">${b.movie_name}</span></div>
              <div class="ticket-row"><span class="k">Seats</span><span class="v">${b.seats}</span></div>
              <div class="ticket-row"><span class="k">Date</span><span class="v">${b.booking_date}</span></div>
            </div>
          </div>`;
        document.getElementById('booking-form').reset();
        ticketBox.scrollIntoView({ behavior: 'smooth' });
      } else {
        alertBox.innerHTML = `<div class="alert alert-error">${data.message || 'Booking failed.'}</div>`;
      }
    } catch (err) {
      alertBox.innerHTML = `<div class="alert alert-error">Could not reach the server. Please try again.</div>`;
    }
  });