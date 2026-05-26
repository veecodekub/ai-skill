/**
 * "Umami & Smoke" - Premium Restaurant Interactive Logic
 * Handles: Scroll effects, Glowing embers particle simulation, Menu filters, Interactive Booking Form
 */

document.addEventListener('DOMContentLoaded', () => {
  initHeaderScroll();
  initEmberSimulation();
  initScrollAnimations();
  initMenuFilters();
  initBookingForm();
});

/**
 * 1. Header scroll visual transformation
 */
function initHeaderScroll() {
  const header = document.getElementById('main-header');
  
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });
}

/**
 * 2. Premium glowing embers particle simulation
 * Generates floating embers moving from bottom to top in the hero background
 */
function initEmberSimulation() {
  const container = document.getElementById('embers-container');
  if (!container) return;

  const emberCount = 35; // Maximum active particles
  
  for (let i = 0; i < emberCount; i++) {
    createEmber(container, true);
  }

  // Continuously spawn fresh embers
  setInterval(() => {
    createEmber(container, false);
  }, 1000);
}

function createEmber(container, isInitial = false) {
  const ember = document.createElement('div');
  ember.classList.add('ember');

  // Random size between 2px and 6px
  const size = Math.random() * 4 + 2;
  ember.style.width = `${size}px`;
  ember.style.height = `${size}px`;

  // Random horizontal start position
  ember.style.left = `${Math.random() * 100}%`;

  // Vary colors slightly between fire red, orange, and amber gold
  const hue = Math.floor(Math.random() * 20) + 15; // 15 to 35
  const brightness = Math.floor(Math.random() * 20) + 50; // 50 to 70
  ember.style.background = `radial-gradient(circle, hsl(${hue}, 100%, ${brightness}%) 0%, transparent 80%)`;
  ember.style.boxShadow = `0 0 10px hsl(${hue}, 100%, 55%)`;

  // Random duration between 6s and 12s
  const duration = Math.random() * 6 + 6;
  ember.style.animationDuration = `${duration}s`;

  // Staggered animation delay
  const delay = isInitial ? -(Math.random() * duration) : 0;
  ember.style.animationDelay = `${delay}s`;

  container.appendChild(ember);

  // Auto clean up after animation completes
  setTimeout(() => {
    ember.remove();
  }, (duration + (isInitial ? 0 : 0)) * 1000);
}

/**
 * 3. Intersection Observer for staggered scroll reveals
 */
function initScrollAnimations() {
  const revealElements = document.querySelectorAll('.reveal');
  
  const observerOptions = {
    root: null, // use viewport
    threshold: 0.15, // trigger when 15% is visible
    rootMargin: '0px 0px -50px 0px'
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        // Unobserve once revealed to keep page performance light
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  revealElements.forEach(el => observer.observe(el));
}

/**
 * 4. Interactive menu categories filter with smooth transition delay
 */
function initMenuFilters() {
  const filterButtons = document.querySelectorAll('.filter-btn');
  const menuItems = document.querySelectorAll('.menu-item');
  const container = document.getElementById('dishes-container');

  if (!filterButtons.length || !menuItems.length) return;

  filterButtons.forEach(button => {
    button.addEventListener('click', () => {
      // 1. Remove active state from current buttons, add to clicked button
      filterButtons.forEach(btn => btn.classList.remove('active'));
      button.classList.add('active');

      const filter = button.getAttribute('data-filter');

      // 2. Start fade-out animation for all items
      menuItems.forEach(item => {
        item.classList.remove('fade-in');
        item.classList.add('fade-out');
      });

      // 3. Wait for fade-out transition to complete (400ms), then reorganize grid and fade-in matching items
      setTimeout(() => {
        menuItems.forEach(item => {
          const categories = item.getAttribute('data-category').split(' ');
          
          if (filter === 'all' || categories.includes(filter)) {
            item.classList.remove('fade-out');
            item.classList.add('fade-in');
            item.style.display = 'flex'; // Restore normal flex display inside grid
          } else {
            item.style.display = 'none'; // Completely collapse un-matched items
          }
        });
      }, 400);
    });
  });
}

/**
 * 5. Advanced interactive booking form with state transitions
 */
function initBookingForm() {
  const form = document.getElementById('restaurant-booking-form');
  const successModal = document.getElementById('booking-success-modal');
  const successCode = document.getElementById('success-code');
  const doneBtn = document.getElementById('btn-booking-done');

  if (!form || !successModal) return;

  // Set minimum date picker input to today's date
  const dateInput = document.getElementById('book-date');
  if (dateInput) {
    const today = new Date();
    const dd = String(today.getDate()).padStart(2, '0');
    const mm = String(today.getMonth() + 1).padStart(2, '0'); // January is 0!
    const yyyy = today.getFullYear();
    dateInput.min = `${yyyy}-${mm}-${dd}`;
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    // Perform basic custom client-side validation
    const name = document.getElementById('book-name').value.trim();
    const phone = document.getElementById('book-phone').value.trim();
    const date = document.getElementById('book-date').value;
    const time = document.getElementById('book-time').value;

    if (!name || !phone || !date || !time) {
      alert('กรุณากรอกข้อมูลที่จำเป็น (*) ให้ครบถ้วน');
      return;
    }

    // Phone number pattern validation (simple Thai format checker)
    const phoneRegex = /^(0\d{1,2}-?\d{3}-?\d{3,4})$|^(0\d{8,9})$/;
    if (!phoneRegex.test(phone.replace(/\s+/g, ''))) {
      alert('กรุณากรอกเบอร์โทรศัพท์ที่ถูกต้อง (เช่น 081-234-5678)');
      return;
    }

    // Generate random premium reservation code (e.g. US-3498)
    const randCode = 'US-' + Math.floor(1000 + Math.random() * 9000);
    if (successCode) successCode.textContent = randCode;

    // Trigger visual success modal overlay
    successModal.classList.add('active');
  });

  // Re-set form and fade-out success modal on close
  if (doneBtn) {
    doneBtn.addEventListener('click', () => {
      successModal.classList.remove('active');
      form.reset();
      
      // Auto-set the zone picker default again
      const firstRadio = form.querySelector('input[name="zone-preference"]');
      if (firstRadio) firstRadio.checked = true;
    });
  }
}
