document.addEventListener('DOMContentLoaded', () => {
  // Initialize Lucide Icons
  if (typeof lucide !== 'undefined') {
    lucide.createIcons();
  }

  // 1. Mobile Menu Toggle
  const menuBtn = document.getElementById('menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  const mobileLinks = document.querySelectorAll('.mobile-link');

  if (menuBtn && mobileMenu) {
    menuBtn.addEventListener('click', () => {
      mobileMenu.classList.toggle('hidden');
      const icon = menuBtn.querySelector('i');
      if (icon) {
        if (mobileMenu.classList.contains('hidden')) {
          icon.setAttribute('data-lucide', 'menu');
        } else {
          icon.setAttribute('data-lucide', 'x');
        }
        lucide.createIcons();
      }
    });

    mobileLinks.forEach(link => {
      link.addEventListener('click', () => {
        mobileMenu.classList.add('hidden');
        const icon = menuBtn.querySelector('i');
        if (icon) {
          icon.setAttribute('data-lucide', 'menu');
          lucide.createIcons();
        }
      });
    });
  }

  // 2. Services Filter Logic
  const tabButtons = document.querySelectorAll('.service-tab');
  const serviceCards = document.querySelectorAll('.service-card-item');

  tabButtons.forEach(button => {
    button.addEventListener('click', () => {
      // Remove active class from all buttons
      tabButtons.forEach(btn => btn.classList.remove('active'));
      // Add active class to clicked button
      button.classList.add('active');

      const filter = button.getAttribute('data-filter');

      serviceCards.forEach(card => {
        const categories = card.getAttribute('data-categories').split(' ');
        if (filter === 'all' || categories.includes(filter)) {
          card.style.display = 'block';
          // Force a minor delay to animate beautifully
          setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0) scale(1)';
          }, 50);
        } else {
          card.style.opacity = '0';
          card.style.transform = 'translateY(15px) scale(0.95)';
          setTimeout(() => {
            card.style.display = 'none';
          }, 300);
        }
      });
    });
  });

  // 3. Interactive Bridal Customizer / Package Calculator
  const itemCheckboxes = document.querySelectorAll('.calc-item');
  const totalDisplay = document.getElementById('calc-total');
  const selectCountDisplay = document.getElementById('calc-count');
  const calcInclusions = document.getElementById('calc-inclusions');
  const calcWhatsappBtn = document.getElementById('calc-whatsapp-btn');

  function updateCalculator() {
    let total = 0;
    let count = 0;
    let selectedItems = [];

    itemCheckboxes.forEach(checkbox => {
      if (checkbox.checked) {
        const price = parseInt(checkbox.getAttribute('data-price'));
        const name = checkbox.getAttribute('data-name');
        total += price;
        count++;
        selectedItems.push(name);
      }
    });

    // Update UI elements
    if (totalDisplay) {
      totalDisplay.textContent = 'PKR ' + total.toLocaleString();
    }
    if (selectCountDisplay) {
      selectCountDisplay.textContent = count;
    }

    // Dynamic inclusions list
    if (calcInclusions) {
      if (selectedItems.length === 0) {
        calcInclusions.innerHTML = '<li class="text-sm italic text-gray-400">No customizations selected. Select items on the left to personalize your plan!</li>';
      } else {
        calcInclusions.innerHTML = selectedItems.map(item => `
          <li class="flex items-center text-sm text-[#2C2C2C] font-medium animate-fadeIn">
            <span class="w-2 h-2 rounded-full bg-[#E56A98] mr-2"></span>
            ${item}
          </li>
        `).join('');
      }
    }

    // Update WhatsApp prefilled link
    if (calcWhatsappBtn) {
      if (selectedItems.length === 0) {
        calcWhatsappBtn.classList.add('opacity-50', 'pointer-events-none');
        calcWhatsappBtn.href = '#';
      } else {
        calcWhatsappBtn.classList.remove('opacity-50', 'pointer-events-none');
        
        const message = `Hello Marviz Beauty Lounge, I would like to book a Custom Bridal Package with the following services:\n\n` + 
                        selectedItems.map(item => `• ${item}`).join('\n') + 
                        `\n\nEstimated Package Total: PKR ${total.toLocaleString()}`;
        
        calcWhatsappBtn.href = `https://wa.me/923142884987?text=${encodeURIComponent(message)}`;
      }
    }
  }

  if (itemCheckboxes.length > 0) {
    itemCheckboxes.forEach(checkbox => {
      checkbox.addEventListener('change', updateCalculator);
    });
    // Run once at initialization to set defaults
    updateCalculator();
  }

  // 4. Dynamic Opening Hours / Status Indicator
  const statusIndicator = document.getElementById('salon-status-indicator');
  const statusBadge = document.getElementById('salon-status-badge');

  if (statusIndicator && statusBadge) {
    // Salon Hours: Daily 11:00 AM (11:00) to 8:30 PM (20.5)
    // We check client system hour for feedback
    const now = new Date();
    const currentHour = now.getHours() + (now.getMinutes() / 60);
    const isOpen = currentHour >= 11 && currentHour < 20.5;

    if (isOpen) {
      statusIndicator.textContent = "Open Now (Daily 11 AM - 8:30 PM)";
      statusBadge.className = "inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200 animate-pulse";
      statusBadge.innerHTML = '<span class="w-1.5 h-1.5 rounded-full bg-emerald-500"></span> OPEN NOW';
    } else {
      statusIndicator.textContent = "Closed Now (Opens at 11:00 AM)";
      statusBadge.className = "inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-rose-50 text-rose-700 border border-rose-200";
      statusBadge.innerHTML = '<span class="w-1.5 h-1.5 rounded-full bg-rose-500"></span> CLOSED NOW';
    }
  }

  // 5. Custom WhatsApp Contact Form Submissions
  const contactForm = document.getElementById('salon-contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const name = document.getElementById('contact-name').value;
      const phone = document.getElementById('contact-phone').value;
      const date = document.getElementById('contact-date').value;
      const service = document.getElementById('contact-service').value;
      const notes = document.getElementById('contact-notes').value || "None";

      const baseText = `Hello Marviz Beauty Lounge,\n\nI would like to book a luxury beauty appointment:\n`;
      const details = `• Name: ${name}\n• Phone: ${phone}\n• Date Requested: ${date}\n• Service Requested: ${service}\n• Additional Notes: ${notes}`;
      
      const fullMessage = baseText + details;
      
      const waUrl = `https://wa.me/923142884987?text=${encodeURIComponent(fullMessage)}`;
      window.open(waUrl, '_blank');
    });
  }

  // 6. Intersection Observer Scroll Reveal
  const revealElements = document.querySelectorAll('.reveal-element');
  
  if ('IntersectionObserver' in window && revealElements.length > 0) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
          // Once animated, stop observing this specific element
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    });

    revealElements.forEach(elem => {
      observer.observe(elem);
    });
  } else {
    // Fallback if IntersectionObserver is not supported
    revealElements.forEach(elem => {
      elem.classList.add('active');
    });
  }

  // 7. Interactive Testimonial Hover Details
  const testimonials = document.querySelectorAll('.testimonial-card');
  testimonials.forEach(card => {
    card.addEventListener('mouseenter', () => {
      card.classList.add('scale-[1.02]');
    });
    card.addEventListener('mouseleave', () => {
      card.classList.remove('scale-[1.02]');
    });
  });
});
