// Utilidades pequeñas y legibles

// Acordeones: mostrar/ocultar secciones
function setupAccordions() {
  const buttons = document.querySelectorAll('.accordion');
  buttons.forEach(btn => {
    btn.addEventListener('click', () => {
      const expanded = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', String(!expanded));
      const panel = document.getElementById(btn.getAttribute('aria-controls'));
      panel.classList.toggle('open', !expanded);
    });
  });
}

// Resaltado de habilidades al pasar el mouse (ya hay hover en CSS).
// Aquí añadimos un efecto de "enfoque" que atenúa las demás etiquetas.
function setupSkillFocus() {
  const containers = [document.getElementById('skills-tech'), document.getElementById('skills-soft')];
  containers.forEach(ul => {
    if (!ul) return;
    ul.addEventListener('mouseover', (e) => {
      if (e.target.classList.contains('tag')) {
        ul.querySelectorAll('.tag').forEach(tag => {
          if (tag !== e.target) tag.style.opacity = '0.45';
        });
      }
    });
    ul.addEventListener('mouseout', () => {
      ul.querySelectorAll('.tag').forEach(tag => tag.style.opacity = '');
    });
  });
}

// Año en el footer
function setupYear() {
  const y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();
}

// Inicialización
document.addEventListener('DOMContentLoaded', () => {
  setupAccordions();
  setupSkillFocus();
  setupYear();
});

