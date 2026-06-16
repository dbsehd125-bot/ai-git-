document.addEventListener('DOMContentLoaded', () => {
  // Tab Switching Logic for Notice & Event
  const tabs = document.querySelectorAll('.tab');
  const tabContents = document.querySelectorAll('.tab-content');

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      // Remove active class from all tabs and contents
      tabs.forEach(t => t.classList.remove('active'));
      tabContents.forEach(c => c.classList.remove('active'));

      // Add active class to clicked tab
      tab.classList.add('active');

      // Add active class to corresponding content
      const targetId = tab.getAttribute('data-target');
      document.getElementById(targetId).classList.add('active');
    });
  });

  // Simple slider drag scroll (optional enhancement)
  const sliders = document.querySelectorAll('.card-slider');
  
  sliders.forEach(slider => {
    let isDown = false;
    let startX;
    let scrollLeft;

    slider.addEventListener('mousedown', (e) => {
      isDown = true;
      startX = e.pageX - slider.offsetLeft;
      scrollLeft = slider.scrollLeft;
      slider.style.cursor = 'grabbing';
    });
    
    slider.addEventListener('mouseleave', () => {
      isDown = false;
      slider.style.cursor = 'grab';
    });
    
    slider.addEventListener('mouseup', () => {
      isDown = false;
      slider.style.cursor = 'grab';
    });
    
    slider.addEventListener('mousemove', (e) => {
      if (!isDown) return;
      e.preventDefault();
      const x = e.pageX - slider.offsetLeft;
      const walk = (x - startX) * 2; // Scroll-fast
      slider.scrollLeft = scrollLeft - walk;
    });
  });

  // Filter Toggle Logic (Filters.html)
  const filterToggle = document.getElementById('filter-toggle');
  const filterContent = document.getElementById('filter-content');
  const filterToggleIcon = document.getElementById('filter-toggle-icon');

  if (filterToggle && filterContent && filterToggleIcon) {
    filterToggle.addEventListener('click', () => {
      if (filterContent.style.display === 'none' || !filterContent.style.display) {
        filterContent.style.display = 'block';
        filterToggleIcon.textContent = 'expand_less';
      } else {
        filterContent.style.display = 'none';
        filterToggleIcon.textContent = 'expand_more';
      }
    });
  }
});
