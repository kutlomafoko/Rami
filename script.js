// Shared navigation, gallery filters and booking form demo
document.addEventListener('DOMContentLoaded', () => {
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.nav-links');

  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      const isOpen = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(isOpen));
      toggle.textContent = isOpen ? '×' : '☰';
    });
  }

  document.querySelectorAll('[data-year]').forEach(el => {
    el.textContent = new Date().getFullYear();
  });

  const filterButtons = document.querySelectorAll('.filter-btn');
  const galleryCards = document.querySelectorAll('.gallery-card');

  filterButtons.forEach(button => {
    button.addEventListener('click', () => {
      filterButtons.forEach(item =>
        item.classList.remove('active')
      );

      button.classList.add('active');

      const filter = button.dataset.filter;

      galleryCards.forEach(card => {
        card.hidden =
          filter !== 'all' &&
          card.dataset.category !== filter;
      });
    });
  });

  const dateInput = document.querySelector('#date');

  if (dateInput) {
    const today = new Date();
    const localDate = new Date(
      today.getTime() - today.getTimezoneOffset() * 60000
    ).toISOString().split('T')[0];

    dateInput.min = localDate;
  }

  const bookingForm = document.querySelector('#bookingForm');

  if (bookingForm) {
    bookingForm.addEventListener('submit', event => {
      event.preventDefault();

      const notice = document.querySelector('#formNotice');

      notice.textContent =
        'Your details are ready! This is a demo only — connect a form service to actually receive appointment requests.';

      notice.classList.add('success');
      bookingForm.reset();
    });
  }
});
