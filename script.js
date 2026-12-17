document.addEventListener('DOMContentLoaded', () => {
    // 1. Мобильное меню (бургер)
    const burgerBtn = document.getElementById('burgerBtn');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');

    burgerBtn.addEventListener('click', () => {
        navMenu.classList.toggle('active');
    });

    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
        });
    });

    // 2. Фильтрация карточек направлений
    const filterButtons = document.querySelectorAll('.btn-filter');
    const cards = document.querySelectorAll('.card');

    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');

            const filterValue = button.getAttribute('data-filter');

            cards.forEach(card => {
                const category = card.getAttribute('data-category');
                if (filterValue === 'all' || filterValue === category) {
                    card.classList.remove('hidden');
                } else {
                    card.classList.add('hidden');
                }
            });
        });
    });

    // 3. Кнопки «В избранное» (лайк)
    const likeButtons = document.querySelectorAll('.btn-like');

    likeButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            btn.classList.toggle('liked');
            btn.innerHTML = btn.classList.contains('liked') ? '&#9829;' : '&#9825;';
        });
    });

    // 4. Модальное окно с подробностями и бронированием
    const modal = document.getElementById('tourModal');
    const closeModalBtn = document.getElementById('closeModal');
    const detailButtons = document.querySelectorAll('.btn-details');
    const modalTitle = document.getElementById('modalTitle');
    const modalDesc = document.getElementById('modalDesc');
    const modalPrice = document.getElementById('modalPrice');
    const bookingForm = document.getElementById('bookingForm');
    const bookingMessage = document.getElementById('bookingMessage');

    detailButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            modalTitle.textContent = btn.getAttribute('data-title');
            modalDesc.textContent = btn.getAttribute('data-desc');
            modalPrice.textContent = btn.getAttribute('data-price');
            bookingMessage.textContent = '';
            bookingForm.reset();
            modal.classList.add('open');
        });
    });

    closeModalBtn.addEventListener('click', () => {
        modal.classList.remove('open');
    });

    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.classList.remove('open');
        }
    });

    bookingForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('userName').value.trim();
        bookingMessage.textContent = `Спасибо, ${name}! Заявка принята, мы скоро свяжемся с вами.`;
        bookingForm.reset();
    });
});
