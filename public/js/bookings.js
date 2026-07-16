document.getElementById('logout-btn').addEventListener('click', async function () {
    await fetch('/api/logout', { method: 'POST' });
    window.location.href = '/login.html';
  });
  
  async function loadBookings() {
    const alertBox = document.getElementById('alert-box');
    const tableContainer = document.getElementById('table-container');
  
    try {
      const res = await fetch('/api/bookings');
      const data = await res.json();
  
      if (!data.success) {
        alertBox.innerHTML = `<div class="alert alert-error">${data.message || 'Could not load bookings.'}</div>`;
        return;
      }
  
      if (data.bookings.length === 0) {
        tableContainer.innerHTML = `
          <div class="table-wrap">
            <div class="empty-state">No bookings yet. Once a ticket is booked, it'll show up here.</div>
          </div>`;
        return;
      }
  
      const rows = data.bookings
        .map(function (b) {
          const date = new Date(b.booking_date).toLocaleDateString();
          return `
            <tr>
              <td>#${b.id}</td>
              <td>${b.customer_name}</td>
              <td>${b.email}</td>
              <td>${b.movie_name}</td>
              <td>${b.seats}</td>
              <td>${date}</td>
            </tr>`;
        })
        .join('');
  
      tableContainer.innerHTML = `
        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Booking ID</th>
                <th>Customer Name</th>
                <th>Email</th>
                <th>Movie Name</th>
                <th>Seats</th>
                <th>Booking Date</th>
              </tr>
            </thead>
            <tbody>${rows}</tbody>
          </table>
        </div>`;
    } catch (err) {
      alertBox.innerHTML = `<div class="alert alert-error">Could not reach the server. Please try again.</div>`;
    }
  }
  
  loadBookings();