let clases = [];
let filtroActual = 'all';
let claseSeleccionada = null;

const listEl = document.getElementById('schedule-list');
const modal = document.getElementById('booking-modal');
const form = document.getElementById('booking-form');
const resultEl = document.getElementById('booking-result');

async function cargarClases() {
  try {
    const res = await fetch('api/api/listar.php');
    const data = await res.json();
    if (!data.ok) throw new Error(data.error);
    clases = data.clases;
  } catch (err) {
    // Respaldo si abres el HTML sin servidor PHP/MySQL activo
    clases = [
      { id: 1, hora: '07:00 AM', tipo: 'HIIT', nombre: 'KINETIC BURN 45', coach: 'Sofía M.', cupos: 4 },
      { id: 2, hora: '08:30 AM', tipo: 'Box', nombre: 'HEAVY BAG CLUB', coach: 'Mateo R.', cupos: 2 },
      { id: 3, hora: '06:00 PM', tipo: 'Fuerza', nombre: 'POWER LIFT', coach: 'Andrés V.', cupos: 0 },
      { id: 4, hora: '07:15 PM', tipo: 'HIIT', nombre: 'NIGHT SWEAT', coach: 'Sofía M.', cupos: 6 }
    ];
  }
  renderClases();
}

function renderClases() {
  const filtradas = filtroActual === 'all' ? clases : clases.filter(c => c.tipo === filtroActual);

  listEl.innerHTML = filtradas.map(c => `
    <article class="class-card">
      <div>
        <h3>${c.hora} — ${c.nombre} <span class="badge-type">${c.tipo}</span></h3>
        <p class="meta">Coach ${c.coach} · 45 min</p>
      </div>
      <div class="class-actions">
        <span class="spots ${c.cupos === 0 ? 'full' : ''}">${c.cupos > 0 ? `${c.cupos} cupos` : 'Lleno'}</span>
        <button class="btn-primary btn-sm" ${c.cupos === 0 ? 'disabled' : ''} onclick="abrirModal(${c.id})">Reservar</button>
      </div>
    </article>
  `).join('');
}

document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelector('.filter-btn.active').classList.remove('active');
    btn.classList.add('active');
    filtroActual = btn.dataset.type;
    renderClases();
  });
});

window.abrirModal = (id) => {
  claseSeleccionada = clases.find(c => c.id === id);
  document.getElementById('modal-class-title').textContent = claseSeleccionada.nombre;
  document.getElementById('modal-class-meta').textContent = `${claseSeleccionada.hora} · Coach ${claseSeleccionada.coach}`;
  form.hidden = false;
  resultEl.hidden = true;
  form.reset();
  modal.hidden = false;
};

document.getElementById('close-modal').addEventListener('click', () => { modal.hidden = true; });
modal.addEventListener('click', (e) => { if (e.target === modal) modal.hidden = true; });

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  if (!claseSeleccionada || claseSeleccionada.cupos <= 0) return;

  const payload = {
    clase_id: claseSeleccionada.id,
    nombre: document.getElementById('client-name').value.trim(),
    email: document.getElementById('client-email').value.trim()
  };

  try {
    const res = await fetch('api/api/reservar.php', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    const data = await res.json();

    if (!data.ok) {
      alert(data.error || 'Sin cupos disponibles');
      await cargarClases();
      modal.hidden = true;
      return;
    }

    form.hidden = true;
    resultEl.hidden = false;
    resultEl.innerHTML = `<strong>¡Cupo confirmado!</strong><br>Código de acceso: <b>${data.codigo}</b>`;
    await cargarClases(); // Refresca los cupos reales desde MySQL
  } catch (err) {
    claseSeleccionada.cupos -= 1;
    const codigoDemo = 'KIN-' + Math.floor(1000 + Math.random() * 9000);
    form.hidden = true;
    resultEl.hidden = false;
    resultEl.innerHTML = `<strong>¡Cupo confirmado!</strong><br>Código: <b>${codigoDemo}</b>`;
    renderClases();
  }
});

cargarClases();