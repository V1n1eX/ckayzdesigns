const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');

toggle?.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  toggle.setAttribute('aria-expanded', String(open));
});

nav?.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
  nav.classList.remove('open');
  toggle?.setAttribute('aria-expanded', 'false');
}));

const work = {
  branding: { label: 'Branding', files: ['1786439042605.png', '1786439042612.jpg', '1786439407415.png', '1786439407463.png', '1786441222310.png', '1786441222325.jpg'] },
  flyers: { label: 'Flyers', files: ['1786439242075.png', '1786439407394.jpg', '1786439407406.png', '1786439407427.png', '1786439407485.png', 'Betterman.png', 'Cave002.png', 'SHEESHA.png'] },
  event: { label: 'Event posters', folder: 'event poster', files: ['1786439407473.jpg', '1786439407510.png', 'Vachigumba.png'] },
  song: { label: 'Song covers', folder: 'song covers', files: ['1786439407437.jpg', '1786441222289.jpg', '1786441222299.jpg', 'ckay rhino-.png', 'ckyzh.png', 'SO SIMPLE BY VINCOO.png', 'vincoo ep.png', 'Zochita.png'] },
  birthday: { label: 'Birthday flyers', folder: 'birthday flyres', files: ['birthday nyix.jpg', 'Tahleo.png'] },
  logos: { label: 'Logos', files: ['1786439042620.jpg', 'toLinks logo.png'] },
  others: { label: 'Other work', files: ['1786439407499.png', '1786441222318.jpg', 'chaos joker.png', 'DSC_0876 copy.jpg'] },
};

const gallery = document.querySelector('#portfolio-gallery');
const assetPath = (category, file) => `assets/${encodeURIComponent(work[category].folder || category)}/${encodeURIComponent(file)}`;

function renderGallery(filter = 'all') {
  const categories = filter === 'all' ? Object.keys(work) : [filter];
  gallery.innerHTML = categories.flatMap((category) => work[category].files.map((file, index) => `
    <button class="gallery-card ${category}" type="button" data-image="${assetPath(category, file)}" data-label="${work[category].label} · ${String(index + 1).padStart(2, '0')}">
      <img src="${assetPath(category, file)}" alt="${work[category].label} design ${index + 1}" loading="lazy" />
      <div><span>${work[category].label}</span><span>${String(index + 1).padStart(2, '0')}</span></div>
    </button>`)).join('');
}

document.querySelectorAll('[data-filter]').forEach((button) => button.addEventListener('click', () => {
  document.querySelector('[data-filter].active')?.classList.remove('active');
  button.classList.add('active');
  renderGallery(button.dataset.filter);
}));

renderGallery();

const lightbox = document.querySelector('#lightbox');
const lightboxImage = lightbox.querySelector('img');
const lightboxCaption = lightbox.querySelector('figcaption');
let activeImage = 0;

const galleryItems = () => [...gallery.querySelectorAll('.gallery-card')];
function showImage(index) {
  const items = galleryItems();
  activeImage = (index + items.length) % items.length;
  const item = items[activeImage];
  lightboxImage.src = item.dataset.image;
  lightboxImage.alt = item.querySelector('img').alt;
  lightboxCaption.textContent = item.dataset.label;
}
function openLightbox(index) {
  showImage(index);
  lightbox.showModal();
}

gallery.addEventListener('click', (event) => {
  const card = event.target.closest('.gallery-card');
  if (card) openLightbox(galleryItems().indexOf(card));
});
lightbox.querySelector('.lightbox-close').addEventListener('click', () => lightbox.close());
lightbox.querySelector('.lightbox-prev').addEventListener('click', () => showImage(activeImage - 1));
lightbox.querySelector('.lightbox-next').addEventListener('click', () => showImage(activeImage + 1));
lightbox.addEventListener('click', (event) => { if (event.target === lightbox) lightbox.close(); });
document.addEventListener('keydown', (event) => {
  if (!lightbox.open) return;
  if (event.key === 'ArrowLeft') showImage(activeImage - 1);
  if (event.key === 'ArrowRight') showImage(activeImage + 1);
});
