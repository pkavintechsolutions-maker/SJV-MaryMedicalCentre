const lightbox = document.getElementById('lightbox');

for (const link of document.querySelectorAll('[data-photo]')) {
  link.addEventListener('click', (event) => {
    if (!lightbox?.showModal || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;

    event.preventDefault();
    const image = lightbox.querySelector('img');
    image.src = link.href;
    image.alt = link.querySelector('img').alt;
    lightbox.querySelector('figcaption').textContent = link.closest('figure').querySelector('figcaption').textContent;
    lightbox.showModal();
  });
}
