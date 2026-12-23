const slides = [
  { image: 'images/restaurant.jpg', caption: '栖禾 · 用餐空间' },
  { image: 'images/interior.jpg', caption: '栖禾 · 餐厅一隅' },
  { image: 'images/table.jpg', caption: '栖禾 · 餐桌时光' }
];
let currentSlide = 0;
const photo = document.querySelector('.hero-photo');
function showSlide(index) {
  currentSlide = (index + slides.length) % slides.length;
  const slide = slides[currentSlide];
  photo.style.backgroundImage = `url('${slide.image}')`;
  document.querySelector('#slide-count').textContent = `${String(currentSlide + 1).padStart(2, '0')} / 03`;
  document.querySelector('#hero-caption').textContent = slide.caption;
}
document.querySelector('#prev').addEventListener('click', () => showSlide(currentSlide - 1));
document.querySelector('#next').addEventListener('click', () => showSlide(currentSlide + 1));

const nav = document.querySelector('.main-nav');
const toggle = document.querySelector('.menu-toggle');
function closeNav() {
  nav.classList.remove('open');
  toggle.setAttribute('aria-expanded', 'false');
  toggle.setAttribute('aria-label', '打开导航');
}
toggle.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  toggle.setAttribute('aria-expanded', String(open));
  toggle.setAttribute('aria-label', open ? '关闭导航' : '打开导航');
});
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.querySelectorAll('a').forEach(item => item.classList.toggle('active', item === link));
  closeNav();
}));

const dialog = document.querySelector('#reservation');
const form = document.querySelector('#booking-form');
const date = form.elements.date;
const today = new Date();
date.min = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;
document.querySelectorAll('[data-reserve]').forEach(button => button.addEventListener('click', () => {
  const detail = document.querySelector('#dish-detail');
  if (detail.open) detail.close();
  document.querySelector('#booking-message').textContent = '';
  dialog.showModal();
}));
dialog.querySelector('.close').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => {
  if (event.target === dialog) {
    const bounds = dialog.getBoundingClientRect();
    if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) dialog.close();
  }
});

const dishes = [
  { name: '田园鲜蔬沙拉', image: 'images/vegetables.jpg', description: '搭配牛油果、番茄与当季鲜蔬，佐以清爽酱汁。' },
  { name: '香煎三文鱼', image: 'images/salmon.jpg', description: '香煎三文鱼搭配时蔬与谷物，鲜香而清爽。' },
  { name: '鲜虾汤面', image: 'images/noodles.jpg', description: '鲜虾、溏心蛋与时蔬搭配汤面，汤鲜味浓。' }
];
const detail = document.querySelector('#dish-detail');
document.querySelectorAll('[data-dish]').forEach(button => button.addEventListener('click', () => {
  const dish = dishes[Number(button.dataset.dish)];
  detail.querySelector('.detail-photo').style.backgroundImage = `url('${dish.image}')`;
  detail.querySelector('h2').textContent = dish.name;
  detail.querySelector('p').textContent = dish.description;
  detail.showModal();
}));
detail.querySelector('.close').addEventListener('click', () => detail.close());
form.addEventListener('submit', event => {
  event.preventDefault();
  const booking = Object.fromEntries(new FormData(form));
  try {
    localStorage.setItem('qihe-booking-draft', JSON.stringify(booking));
    document.querySelector('#booking-message').textContent = '预约信息已保存在此设备。请联系餐厅确认订位。';
  } catch {
    document.querySelector('#booking-message').textContent = '无法保存预约信息，请联系餐厅确认订位。';
  }
});
