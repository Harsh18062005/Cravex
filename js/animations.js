// CraveX Scroll Reveals, Animated Counters, and Skeleton Loader Setup

const Animations = {
  // Init page loading screen
  initLoader: function() {
    const loader = document.getElementById('page-loader');
    if (loader) {
      window.addEventListener('load', () => {
        setTimeout(() => {
          loader.classList.add('fade-out');
          // Start elements animations once loaded
          Animations.initScrollReveals();
        }, 600); // Small premium delay
      });
    } else {
      // Fallback
      document.addEventListener('DOMContentLoaded', () => {
        Animations.initScrollReveals();
      });
    }
  },

  // Setup scroll observer for animations
  initScrollReveals: function() {
    const revealElements = document.querySelectorAll('.reveal');
    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('active');
            
            // If it contains count-up stat, trigger it
            if (entry.target.classList.contains('counter-value')) {
              Animations.animateCounter(entry.target);
            }
            
            // Stop observing once animation triggers
            observer.unobserve(entry.target);
          }
        });
      }, {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
      });

      revealElements.forEach(el => observer.observe(el));
    } else {
      // Fallback: immediately activate
      revealElements.forEach(el => el.classList.add('active'));
    }
  },

  // Animate count values (counters)
  animateCounter: function(el) {
    const target = Number(el.getAttribute('data-target'));
    const suffix = el.getAttribute('data-suffix') || '';
    const duration = 2000; // 2s duration
    const stepTime = 30;
    const steps = duration / stepTime;
    const increment = target / steps;
    let current = 0;

    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        el.textContent = Math.floor(target) + suffix;
        clearInterval(timer);
      } else {
        el.textContent = Math.floor(current) + suffix;
      }
    }, stepTime);
  },

  // Skeleton Loader Simulation
  simulateLoading: function(gridContainerEl, skeletonMarkup, renderCallback, delay = 800) {
    if (!gridContainerEl) return;
    
    // Fill container with skeletons
    gridContainerEl.innerHTML = skeletonMarkup;
    
    // Wait and render
    setTimeout(() => {
      renderCallback();
    }, delay);
  },

  // Add click ripple effect
  setupButtonRipples: function() {
    document.addEventListener('click', (e) => {
      const btn = e.target.closest('.btn');
      if (!btn) return;

      const circle = document.createElement('div');
      const d = Math.max(btn.clientWidth, btn.clientHeight);
      
      circle.style.width = circle.style.height = d + 'px';
      
      const rect = btn.getBoundingClientRect();
      circle.style.left = e.clientX - rect.left - d / 2 + 'px';
      circle.style.top = e.clientY - rect.top - d / 2 + 'px';
      circle.classList.add('ripple');
      
      // Remove old ripples
      const oldRipple = btn.querySelector('.ripple');
      if (oldRipple) oldRipple.remove();

      btn.appendChild(circle);
    });
  }
};

// Initialize
Animations.initLoader();
document.addEventListener('DOMContentLoaded', () => {
  Animations.setupButtonRipples();
});
