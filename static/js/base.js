document.documentElement.classList.add('js');
const menu = document.querySelector('.menu');
const navigation = document.getElementById('navigation');
const navGroups = navigation.querySelectorAll('details');
function closeGroups() {
  for (const group of navGroups) group.open = false;
}

menu.addEventListener('click', () => {
  const open = navigation.classList.toggle('open');
  menu.setAttribute('aria-expanded', String(open));
  if (!open) closeGroups();
});
document.addEventListener('click', (event) => {
  if (!navigation.contains(event.target)) closeGroups();
});
document.addEventListener('keydown', (event) => {
  if (event.key !== 'Escape') return;
  const group = navigation.querySelector('details[open]');
  if (group) {
    group.open = false;
    group.querySelector('summary').focus();
  } else if (navigation.classList.contains('open')) {
    menu.click();
    menu.focus();
  }
});
function filterCards(section) {
  const input = section?.querySelector('[data-filter]');
  if (!input) return;
  const cards = [...section.querySelectorAll('.card')];
  input.addEventListener('input', () => {
    const query = input.value.trim().toLowerCase();
    for (const card of cards) card.hidden = !card.textContent.toLowerCase().includes(query);
    section.querySelector('[data-count]').textContent = cards.filter(card => !card.hidden).length + ' results';
  });
}
