document.addEventListener('DOMContentLoaded', () => {
    const filterToggle = document.getElementById('filter-toggle');
    const filterPanel = document.getElementById('filter-panel');
    const filterToggleIcon = document.getElementById('filter-toggle-icon');
    const sortToggle = document.getElementById('sort-toggle');
    const sortOptions = document.getElementById('sort-options');
    const sortCurrent = document.getElementById('sort-current');
    const sortOptionItems = document.querySelectorAll('.sort-option');
    const favoriteButtons = document.querySelectorAll('.favorite-btn');
    const scrollTopButton = document.getElementById('scroll-top');

    filterToggle?.addEventListener('click', () => {
        const isOpen = filterPanel.classList.toggle('active');
        filterToggle.setAttribute('aria-expanded', String(isOpen));
        filterToggleIcon.textContent = isOpen ? 'expand_less' : 'expand_more';
    });

    sortToggle?.addEventListener('click', (event) => {
        event.stopPropagation();
        sortOptions.classList.toggle('active');
    });

    sortOptionItems.forEach((item) => {
        item.addEventListener('click', () => {
            sortOptionItems.forEach((option) => option.classList.remove('active'));
            item.classList.add('active');
            sortCurrent.textContent = item.textContent;
            sortOptions.classList.remove('active');
        });
    });

    favoriteButtons.forEach((button) => {
        button.addEventListener('click', () => {
            const icon = button.querySelector('.material-symbols-outlined');
            icon.textContent = icon.textContent === 'favorite' ? 'favorite_border' : 'favorite';
        });
    });

    scrollTopButton?.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    document.addEventListener('click', () => {
        sortOptions?.classList.remove('active');
    });
});
