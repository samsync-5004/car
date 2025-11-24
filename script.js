(() => {
  const modal = document.getElementById('productModal');
  const backdrop = document.getElementById('modalBackdrop');
  const closeBtn = document.getElementById('modalClose');
  const galleryImage = document.getElementById('galleryImage');
  const modalName = document.getElementById('modalName');
  const modalPrice = document.getElementById('modalPrice');
  const prevBtn = document.getElementById('prevBtn');
  const nextBtn = document.getElementById('nextBtn');
  const thumbnailStrip = document.getElementById('thumbnailStrip');
  const navToggle = document.getElementById('navToggle');
  const mobileSidebar = document.getElementById('mobileSidebar');
  const closeSidebar = document.getElementById('closeSidebar');
  const heroTitle = document.getElementById('heroTitle');

  let images = [];
  let index = 0;
  let autoplayInterval = null;
  const AUTOPLAY_DELAY = 3000; // ms

  // hero rotator
  const rotatorTexts = [
    'Quality Cars & Properties',
    'Trusted — Verified Listings',
    'Hassle-free Buying & Transport'
  ];
  let rotIndex = 0;

  function startHeroRotator(){
    const textEl = heroTitle.querySelector('.rotator-text');
    if(!textEl) return;
    textEl.style.opacity = 0;
    setTimeout(()=>{ textEl.textContent = rotatorTexts[rotIndex]; textEl.style.opacity = 1; },300);
    rotIndex = (rotIndex+1)%rotatorTexts.length;
  }
  startHeroRotator();
  setInterval(startHeroRotator,4000);

  function openModal(imgs, name, price) {
    images = imgs || [];
    index = 0;
    galleryImage.src = images[index] || '';
    modalName.textContent = name || '';
    modalPrice.textContent = price || '';
    modal.setAttribute('aria-hidden', 'false');
    renderThumbnails();
    startAutoplay();
  }

  function closeModal() {
    modal.setAttribute('aria-hidden', 'true');
    galleryImage.src = '';
    images = [];
    index = 0;
  }

  function showIndex(i) {
    if (!images.length) return;
    index = ((i % images.length) + images.length) % images.length;
    galleryImage.src = images[index];
    highlightThumbnail();
  }

  document.querySelectorAll('.view-details').forEach(btn => {
    btn.addEventListener('click', () => {
      try {
        const imgs = JSON.parse(btn.dataset.images || '[]');
        const name = btn.dataset.name || '';
        const price = btn.dataset.price || '';
        openModal(imgs, name, price);
      } catch (e) {
        console.error('Invalid images data', e);
      }
    });
  });

  closeBtn.addEventListener('click', closeModal);
  backdrop.addEventListener('click', closeModal);

  prevBtn.addEventListener('click', () => showIndex(index - 1));
  nextBtn.addEventListener('click', () => showIndex(index + 1));

  window.addEventListener('keydown', (e) => {
    if (modal.getAttribute('aria-hidden') === 'false') {
      if (e.key === 'Escape') closeModal();
      if (e.key === 'ArrowLeft') showIndex(index - 1);
      if (e.key === 'ArrowRight') showIndex(index + 1);
    }
  });

  // Thumbnail rendering and interaction
  function renderThumbnails(){
    if(!thumbnailStrip) return;
    thumbnailStrip.innerHTML = '';
    images.forEach((src, i)=>{
      const img = document.createElement('img');
      img.src = src;
      img.alt = 'thumb-'+i;
      img.addEventListener('click', ()=>{ showIndex(i); });
      img.addEventListener('mouseenter', pauseAutoplay);
      img.addEventListener('mouseleave', startAutoplay);
      thumbnailStrip.appendChild(img);
    });
    highlightThumbnail();
  }

  function highlightThumbnail(){
    if(!thumbnailStrip) return;
    const imgs = Array.from(thumbnailStrip.querySelectorAll('img'));
    imgs.forEach((el, i)=> el.classList.toggle('active', i===index));
  }

  // Autoplay controls
  function startAutoplay(){
    stopAutoplay();
    autoplayInterval = setInterval(()=>{ showIndex(index+1); }, AUTOPLAY_DELAY);
  }
  function stopAutoplay(){ if(autoplayInterval){ clearInterval(autoplayInterval); autoplayInterval = null; } }
  function pauseAutoplay(){ stopAutoplay(); }

  // Pause when hovering main image
  galleryImage.addEventListener('mouseenter', pauseAutoplay);
  galleryImage.addEventListener('mouseleave', startAutoplay);

  // mobile nav toggle
  if(navToggle && mobileSidebar){
    navToggle.addEventListener('click', ()=> mobileSidebar.setAttribute('aria-hidden','false'));
    closeSidebar.addEventListener('click', ()=> mobileSidebar.setAttribute('aria-hidden','true'));
  }

  // Set year in footer
  const yearEl = document.getElementById('year'); if(yearEl) yearEl.textContent = new Date().getFullYear();
})();
