document.addEventListener('DOMContentLoaded', () => {
    
    // --- 1. Переключение темы ---
    const themeToggle = document.getElementById('theme-toggle');
    const htmlElement = document.documentElement;

    const savedTheme = localStorage.getItem('theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

    if (savedTheme === 'dark' || (!savedTheme && prefersDark)) {
        htmlElement.setAttribute('data-theme', 'dark');
    }

    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            const currentTheme = htmlElement.getAttribute('data-theme');
            let newTheme = 'light';
            if (currentTheme !== 'dark') {
                newTheme = 'dark';
            }
            htmlElement.setAttribute('data-theme', newTheme);
            localStorage.setItem('theme', newTheme);
        });
    }

    // --- 2. Мобильное меню ---
    const menuToggle = document.querySelector('.menu-toggle');
    const mainNav = document.getElementById('main-nav');
    const navLinks = mainNav ? mainNav.querySelectorAll('a') : [];

    function toggleMenu() {
        if (!menuToggle || !mainNav) return;
        const isExpanded = menuToggle.getAttribute('aria-expanded') === 'true';
        menuToggle.setAttribute('aria-expanded', !isExpanded);
        mainNav.classList.toggle('active');
    }

    function closeMenu() {
        if (!menuToggle || !mainNav) return;
        menuToggle.setAttribute('aria-expanded', 'false');
        mainNav.classList.remove('active');
    }

    if (menuToggle) {
        menuToggle.addEventListener('click', toggleMenu);
    }

    navLinks.forEach(link => {
        link.addEventListener('click', closeMenu);
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && mainNav && mainNav.classList.contains('active')) {
            closeMenu();
        }
    });

    // --- 3. Фильтрация проектов ---
    const filterButtons = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');
    const noProjectsMsg = document.getElementById('no-projects');

    console.log('Кнопки фильтра найдены:', filterButtons.length);
    console.log('Карточки проектов найдены:', projectCards.length);

    if (filterButtons.length === 0) {
        console.warn('Кнопки фильтра не найдены! Проверьте класс .filter-btn в HTML.');
    }

    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            console.log('Нажата кнопка:', button.getAttribute('data-filter'));

            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');

            const filterValue = button.getAttribute('data-filter');
            let visibleCount = 0;

            projectCards.forEach(card => {
                const cardCategory = card.getAttribute('data-category');
                if (filterValue === 'all' || cardCategory === filterValue) {
                    card.classList.remove('hidden');
                    visibleCount++;
                } else {
                    card.classList.add('hidden');
                }
            });

            if (noProjectsMsg) {
                if (visibleCount === 0) {
                    noProjectsMsg.classList.remove('hidden');
                } else {
                    noProjectsMsg.classList.add('hidden');
                }
            }
        });
    });
});