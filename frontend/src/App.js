import { listDoctors } from './api.js';

function App() {
  return `
    <div class="container">
      <h1>Doctor Appointment Booking</h1>
      <div id="doctors"></div>
    </div>
  `;
}

// load doctors
(async function init(){
  const doctors = await listDoctors();
  const container = document.getElementById('doctors');
  if(!doctors) { container.innerHTML = '<p>Error loading</p>'; return; }
  container.innerHTML = doctors.map(d => {
    return `<div class="card">
      <h3>${d.name} <small>(${d.specialization||''})</small></h3>
      <button data-id="${d.id}" class="view-slots">View Slots</button>
    </div>`;
  }).join('');
  document.querySelectorAll('.view-slots').forEach(btn=>{
    btn.addEventListener('click', (e)=>{
      const id = e.target.dataset.id;
      // navigate to the static slots page
      window.location.href = '/slots.html?doctor=' + id;
    });
  });
})();

export default App;
