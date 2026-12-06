/* =====================================================
   MENÚ (barra superior)
   ===================================================== */
const header = document.querySelector('header');
const menuBtn = document.getElementById('menuBtn');
const navMenu = document.getElementById('navMenu');

function setMenu(open){
  navMenu.classList.toggle('open', open);
  header.classList.toggle('menu-open', open);
  menuBtn.setAttribute('aria-expanded', String(open));
  menuBtn.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
  menuBtn.classList.toggle('active', open);
}

menuBtn.addEventListener('click', () => setMenu(!navMenu.classList.contains('open')));

// Cerrar al tocar cualquier link del menú
navMenu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setMenu(false)));

// Cerrar al tocar fuera del menú o con Escape
document.addEventListener('click', e => {
  if (navMenu.classList.contains('open') && !navMenu.contains(e.target) && !menuBtn.contains(e.target)) setMenu(false);
});
document.addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });

// Si se agranda la pantalla, resetear el estado
window.addEventListener('resize', () => { if (window.innerWidth > 1180) setMenu(false); });

// Cápsula flotante -> barra completa al hacer scroll
function onScroll(){ header.classList.toggle('scrolled', window.scrollY > 40); }
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();


/* =====================================================
   SELECTOR DE GRUPO MUSCULAR
   =====================================================
   ⚠️ Editá acá los profesores y horarios REALES.
   Santino / Espalda / 18:00 hs es el ejemplo que ya tenías;
   el resto son datos de ejemplo.

   El botón de reservar SIEMPRE lleva al mismo WhatsApp que
   "Quiero sumarme" (sin nombre de profesor ni horario).
   Para cambiar el número o el mensaje, editá WHATSAPP_URL.
   ===================================================== */
const WHATSAPP_URL = 'https://wa.me/5493517668913?text=Hola%2C%20me%20gustar%C3%ADa%20sumarme%20a%20ResetPro';

const muscleData = {
  pecho: {
    label: 'Pecho',
    trainer: 'Lucas Fernández',
    shortName: 'Lucas',
    specialty: 'Fuerza e hipertrofia de tren superior',
    slots: ['16:30 hs', '18:00 hs', '20:00 hs']
  },
  espalda: {
    label: 'Espalda',
    trainer: 'Santino',
    shortName: 'Santino',
    specialty: 'Especialista en espalda y postura',
    slots: ['17:00 hs', '18:00 hs', '19:30 hs']
  },
  piernas: {
    label: 'Piernas',
    trainer: 'Valentina Ruiz',
    shortName: 'Valentina',
    specialty: 'Potencia y biomecánica de tren inferior',
    slots: ['17:30 hs', '19:00 hs', '20:30 hs']
  },
  hombros: {
    label: 'Hombros',
    trainer: 'Mateo Díaz',
    shortName: 'Mateo',
    specialty: 'Estabilidad escapular y deltoides',
    slots: ['16:00 hs', '18:30 hs', '19:30 hs']
  },
  brazos: {
    label: 'Brazos',
    trainer: 'Camila Peralta',
    shortName: 'Camila',
    specialty: 'Aislamiento muscular y tensión mecánica',
    slots: ['17:00 hs', '18:30 hs', '20:00 hs']
  }
};

let selectedMuscleKey = 'espalda';
let selectedSlotIndex = 1; // 18:00 hs por defecto

const muscleGrid = document.getElementById('muscleGrid');
const timeSlots = document.getElementById('timeSlots');
const widgetCta = document.getElementById('widgetCta');

function renderMuscleGrid(){
  muscleGrid.innerHTML = '';
  Object.entries(muscleData).forEach(([key, item]) => {
    const active = key === selectedMuscleKey;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'muscle-chip' + (active ? ' active' : '');
    btn.setAttribute('role', 'radio');
    btn.setAttribute('aria-checked', String(active));
    btn.textContent = item.label;
    btn.addEventListener('click', () => {
      selectedMuscleKey = key;
      selectedSlotIndex = 1;
      renderAll();
    });
    muscleGrid.appendChild(btn);
  });
}

function renderTrainerCard(){
  const current = muscleData[selectedMuscleKey];
  document.getElementById('trainerAvatar').textContent = current.shortName.charAt(0);
  document.getElementById('trainerName').textContent = current.trainer;
  document.getElementById('trainerSpecialty').textContent = current.specialty;

  timeSlots.innerHTML = '';
  current.slots.forEach((slot, idx) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'slot' + (idx === selectedSlotIndex ? ' active' : '');
    btn.textContent = slot;
    btn.addEventListener('click', () => {
      selectedSlotIndex = idx;
      renderTrainerCard();
    });
    timeSlots.appendChild(btn);
  });

  const time = current.slots[selectedSlotIndex];
  document.getElementById('widgetCtaText').textContent = `Reservar con ${current.shortName} · ${time}`;

  // Siempre el mismo destino que "Quiero sumarme"
  widgetCta.href = WHATSAPP_URL;
}

function renderAll(){
  renderMuscleGrid();
  renderTrainerCard();
}

renderAll();
