// حفظ واسترجاع وضع النهار/الليل
const root = document.documentElement;
const modeToggle = document.getElementById('modeToggle');
const modeIcon = document.getElementById('modeIcon');
const modeLabel = document.getElementById('modeLabel');

const savedTheme = localStorage.getItem('theme');
if (savedTheme) {
  root.setAttribute('data-theme', savedTheme);
  updateModeUI(savedTheme);
} else {
  // الوضع الافتراضي نهاري
  root.setAttribute('data-theme', 'light');
  updateModeUI('light');
}

modeToggle.addEventListener('click', () => {
  const current = root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
  const next = current === 'dark' ? 'light' : 'dark';
  root.setAttribute('data-theme', next);
  localStorage.setItem('theme', next);
  updateModeUI(next);
});

function updateModeUI(theme) {
  if (theme === 'dark') {
    modeIcon.textContent = '🌙';
    modeLabel.textContent = 'ليلي';
  } else {
    modeIcon.textContent = '☀️';
    modeLabel.textContent = 'نهاري';
  }
}

// تأكيد الحجز (محاكاة بدون باك-إند)
const bookingForm = document.getElementById('bookingForm');
const bookingMsg = document.getElementById('bookingMsg');

bookingForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const data = new FormData(bookingForm);
  const name = data.get('name') || 'ضيف';
  const typeVal = data.get('type');
  const type = typeVal === 'buy' ? 'شراء' : typeVal === 'sell' ? 'بيع' : '—';
  bookingMsg.textContent = `تم إرسال طلب الحجز بنجاح. يا ${name}، نوع العملية: ${type}. سنتواصل معك لتأكيد الموعد قريبًا.`;
  bookingForm.reset();
});

// إبراز الرابط النشط في الناف بار أثناء التصفح
const links = document.querySelectorAll('.nav-links a');
const sections = Array.from(links).map(link => document.querySelector(link.getAttribute('href')));

window.addEventListener('scroll', () => {
  let index = sections.findIndex(sec => sec.getBoundingClientRect().top > 80);
  index = (index === -1) ? sections.length - 1 : Math.max(0, index - 1);
  links.forEach(l => l.classList.remove('active'));
  links[index]?.classList.add('active');
});
