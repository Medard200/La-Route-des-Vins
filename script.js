// ==========================================
// LA ROUTE DES VINS - JAVASCRIPT
// ==========================================

document.addEventListener('DOMContentLoaded', function() {
  
  // ==========================================
  // NAVIGATION
  // ==========================================
  const navbar = document.getElementById('navbar');
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  const mobileIcon = mobileMenuBtn?.querySelector('.material-symbols-outlined');

  // Navbar scroll effect
  window.addEventListener('scroll', () => {
    if (window.scrollY > 100) {
      navbar.classList.add('bg-bg-dark/95', 'backdrop-blur-lg', 'border-b', 'border-primary/20');
      navbar.classList.remove('bg-transparent');
    } else {
      navbar.classList.remove('bg-bg-dark/95', 'backdrop-blur-lg', 'border-b', 'border-primary/20');
      navbar.classList.add('bg-transparent');
    }
  });

  // Mobile menu toggle
  if (mobileMenuBtn && mobileMenu) {
    mobileMenuBtn.addEventListener('click', () => {
      const isHidden = mobileMenu.classList.contains('hidden');
      mobileMenu.classList.toggle('hidden');
      if (mobileIcon) {
        mobileIcon.textContent = isHidden ? 'close' : 'menu';
      }
    });

    // Close mobile menu when clicking a link
    mobileMenu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        mobileMenu.classList.add('hidden');
        if (mobileIcon) mobileIcon.textContent = 'menu';
      });
    });
  }

  // ==========================================
  // SMOOTH SCROLL
  // ==========================================
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        window.scrollTo({
          top: target.offsetTop - 80,
          behavior: 'smooth'
        });
      }
    });
  });

  // ==========================================
  // SECTION REVEAL ON SCROLL
  // ==========================================
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('section-visible');
        entry.target.classList.remove('section-hidden');
      }
    });
  }, observerOptions);

  document.querySelectorAll('.section-hidden').forEach(el => observer.observe(el));

  // ==========================================
  // REVEAL CARDS ON SCROLL
  // ==========================================
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.classList.add('active');
        }, index * 100); // Stagger animation
      }
    });
  }, {
    threshold: 0.1
  });

  document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

  // ==========================================
  // MENU TABS (if present)
  // ==========================================
  window.showMenuCategory = function(category) {
    document.querySelectorAll('.menu-category').forEach(cat => cat.classList.add('hidden'));
    const targetCategory = document.getElementById(`menu-${category}`);
    if (targetCategory) {
      targetCategory.classList.remove('hidden');
    }
    
    document.querySelectorAll('.menu-tab-btn').forEach(btn => {
      btn.classList.remove('active', 'bg-primary', 'text-white');
      btn.classList.add('bg-bg-card', 'text-text-secondary');
    });
    
    const activeBtn = document.querySelector(`[data-category="${category}"]`);
    if (activeBtn) {
      activeBtn.classList.add('active', 'bg-primary', 'text-white');
      activeBtn.classList.remove('bg-bg-card', 'text-text-secondary');
    }
  };

  // Initialize menu tabs styling
  document.querySelectorAll('.menu-tab-btn').forEach(btn => {
    if (!btn.classList.contains('active')) {
      btn.classList.add('bg-bg-card', 'text-text-secondary');
    } else {
      btn.classList.add('bg-primary', 'text-white');
    }
  });

  // ==========================================
  // FORMULAIRE DE RÉSERVATION
  // ==========================================
  const form = document.getElementById('reservationForm');
  if (form) {
    // Set minimum date to today
    const dateInput = form.querySelector('input[type="date"]');
    if (dateInput) {
      const today = new Date().toISOString().split('T')[0];
      dateInput.min = today;
    }
    
    // Handle form submission
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      
      // Show success notification
      showNotification('Réservation reçue !', 'Nous vous confirmerons par téléphone.', 'success');
      
      // Reset form
      form.reset();
    });
  }

  // ==========================================
  // NOTIFICATION SYSTEM
  // ==========================================
  function showNotification(title, message, type = 'success') {
    const notification = document.createElement('div');
    notification.className = `fixed top-24 right-4 bg-${type === 'success' ? 'primary' : 'red-600'} text-white px-6 py-4 rounded-lg shadow-2xl z-50 animate-fade-in`;
    notification.innerHTML = `
      <div class="flex items-center gap-3">
        <span class="material-symbols-outlined text-2xl">
          ${type === 'success' ? 'check_circle' : 'error'}
        </span>
        <div>
          <p class="font-bold">${title}</p>
          <p class="text-sm">${message}</p>
        </div>
      </div>
    `;
    
    document.body.appendChild(notification);
    
    // Remove after 5 seconds
    setTimeout(() => {
      notification.style.opacity = '0';
      setTimeout(() => notification.remove(), 300);
    }, 5000);
  }

  // ==========================================
  // PARALLAX EFFECT (optional)
  // ==========================================
  const parallaxElements = document.querySelectorAll('[data-parallax]');
  
  window.addEventListener('scroll', () => {
    parallaxElements.forEach(el => {
      const speed = el.getAttribute('data-parallax') || 0.5;
      const yPos = -(window.pageYOffset * speed);
      el.style.transform = `translateY(${yPos}px)`;
    });
  });

  // ==========================================
  // IMAGE LAZY LOADING (optional enhancement)
  // ==========================================
  const images = document.querySelectorAll('img[data-src]');
  
  const imageObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const img = entry.target;
        img.src = img.getAttribute('data-src');
        img.removeAttribute('data-src');
        imageObserver.unobserve(img);
      }
    });
  });
  
  images.forEach(img => imageObserver.observe(img));

  // ==========================================
  // CONSOLE LOG (branding)
  // ==========================================
  console.log('%c🍷 La Route des Vins', 'font-size: 24px; font-weight: bold; color: #8B1538;');
  console.log('%cWebsite by La Route des Vins', 'font-size: 12px; color: #D4AF37;');

  // ==========================================
  // PREVENT CONTEXT MENU ON IMAGES (optional)
  // ==========================================
  document.querySelectorAll('img').forEach(img => {
    img.addEventListener('contextmenu', (e) => {
      // Uncomment to prevent right-click on images
      // e.preventDefault();
    });
  });

  // ==========================================
  // ANIMATION ON BUTTON CLICK
  // ==========================================
  document.querySelectorAll('.btn-animate').forEach(btn => {
    btn.addEventListener('click', function(e) {
      const ripple = document.createElement('span');
      ripple.classList.add('ripple-effect');
      
      const rect = this.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height);
      const x = e.clientX - rect.left - size / 2;
      const y = e.clientY - rect.top - size / 2;
      
      ripple.style.width = ripple.style.height = size + 'px';
      ripple.style.left = x + 'px';
      ripple.style.top = y + 'px';
      
      this.appendChild(ripple);
      
      setTimeout(() => ripple.remove(), 600);
    });
  });

  // ==========================================
  // WINE/MENU FILTER (if needed later)
  // ==========================================
  window.filterItems = function(filterType) {
    const items = document.querySelectorAll('[data-filter]');
    
    items.forEach(item => {
      if (filterType === 'all' || item.getAttribute('data-filter') === filterType) {
        item.style.display = 'block';
        setTimeout(() => item.classList.add('active'), 10);
      } else {
        item.classList.remove('active');
        setTimeout(() => item.style.display = 'none', 300);
      }
    });
  };

  // ==========================================
  // PRELOADER (optional - add if needed)
  // ==========================================
  window.addEventListener('load', () => {
    const preloader = document.getElementById('preloader');
    if (preloader) {
      preloader.style.opacity = '0';
      setTimeout(() => preloader.remove(), 500);
    }
  });

});