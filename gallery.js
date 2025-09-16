// Modal logic for Tata Signa 3523.TK
const signaImg = document.getElementById('signa3523-img');
const modal = document.getElementById('signa3523-modal');
const closeBtn = modal.querySelector('.close-btn');

// Open modal with animation
signaImg.addEventListener('click', () => {
  modal.style.display = 'block';
  // Trigger reflow for animation
  modal.querySelector('.modal-content').style.transform = 'scale(0.85)';
  setTimeout(() => {
    modal.querySelector('.modal-content').style.transform = 'scale(1)';
    modal.querySelector('.modal-content').style.opacity = '1';
  }, 10);
});

// Close modal function
function closeModal() {
  const content = modal.querySelector('.modal-content');
  content.style.transform = 'scale(0.85)';
  content.style.opacity = '0';
  setTimeout(() => {
    modal.style.display = 'none';
    content.style.transform = '';
    content.style.opacity = '';
  }, 200);
}

// Close on close button
closeBtn.addEventListener('click', closeModal);
// Close on outside click
window.addEventListener('click', (e) => {
  if (e.target === modal) closeModal();
});
// Optional: Close on ESC key
window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && modal.style.display === 'block') closeModal();
});

// Modal logic for Tata Signa 4825.TK
const signa4825Img = document.getElementById('signa4825-img');
const modal4825 = document.getElementById('signa4825-modal');
const closeBtn4825 = modal4825.querySelector('.close-btn');

signa4825Img.addEventListener('click', () => {
  modal4825.style.display = 'block';
  modal4825.querySelector('.modal-content').style.transform = 'scale(0.85)';
  setTimeout(() => {
    modal4825.querySelector('.modal-content').style.transform = 'scale(1)';
    modal4825.querySelector('.modal-content').style.opacity = '1';
  }, 10);
});

function closeModal4825() {
  const content = modal4825.querySelector('.modal-content');
  content.style.transform = 'scale(0.85)';
  content.style.opacity = '0';
  setTimeout(() => {
    modal4825.style.display = 'none';
    content.style.transform = '';
    content.style.opacity = '';
  }, 200);
}

closeBtn4825.addEventListener('click', closeModal4825);
window.addEventListener('click', (e) => {
  if (e.target === modal4825) closeModal4825();
});
window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && modal4825.style.display === 'block') closeModal4825();
});

// Modal logic for Tata Signa 4830.TK
const signa4830Img = document.getElementById('signa4830-img');
const modal4830 = document.getElementById('signa4830-modal');
const closeBtn4830 = modal4830.querySelector('.close-btn');

signa4830Img.addEventListener('click', () => {
  modal4830.style.display = 'block';
  modal4830.querySelector('.modal-content').style.transform = 'scale(0.85)';
  setTimeout(() => {
    modal4830.querySelector('.modal-content').style.transform = 'scale(1)';
    modal4830.querySelector('.modal-content').style.opacity = '1';
  }, 10);
});

function closeModal4830() {
  const content = modal4830.querySelector('.modal-content');
  content.style.transform = 'scale(0.85)';
  content.style.opacity = '0';
  setTimeout(() => {
    modal4830.style.display = 'none';
    content.style.transform = '';
    content.style.opacity = '';
  }, 200);
}

closeBtn4830.addEventListener('click', closeModal4830);
window.addEventListener('click', (e) => {
  if (e.target === modal4830) closeModal4830();
});
window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && modal4830.style.display === 'block') closeModal4830();
});

// Modal logic for BharatBenz 4828RT
const bharatbenz4828rtImg = document.getElementById('bharatbenz4828rt-img');
const modalBharatbenz4828rt = document.getElementById('bharatbenz4828rt-modal');
const closeBtnBharatbenz4828rt = modalBharatbenz4828rt.querySelector('.close-btn');

bharatbenz4828rtImg.addEventListener('click', () => {
  modalBharatbenz4828rt.style.display = 'block';
  modalBharatbenz4828rt.querySelector('.modal-content').style.transform = 'scale(0.85)';
  setTimeout(() => {
    modalBharatbenz4828rt.querySelector('.modal-content').style.transform = 'scale(1)';
    modalBharatbenz4828rt.querySelector('.modal-content').style.opacity = '1';
  }, 10);
});

function closeModalBharatbenz4828rt() {
  const content = modalBharatbenz4828rt.querySelector('.modal-content');
  content.style.transform = 'scale(0.85)';
  content.style.opacity = '0';
  setTimeout(() => {
    modalBharatbenz4828rt.style.display = 'none';
    content.style.transform = '';
    content.style.opacity = '';
  }, 200);
}

closeBtnBharatbenz4828rt.addEventListener('click', closeModalBharatbenz4828rt);
window.addEventListener('click', (e) => {
  if (e.target === modalBharatbenz4828rt) closeModalBharatbenz4828rt();
});
window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && modalBharatbenz4828rt.style.display === 'block') closeModalBharatbenz4828rt();
}); 