// CraveX General Utilities & Toast Notification Manager

const Utils = {
  // Format price helper
  formatCurrency: function(amount) {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(amount);
  },

  // Create and show Toast notifications
  showToast: function(message, type = 'success', duration = 3000) {
    let container = document.getElementById('toast-container');
    if (!container) {
      container = document.createElement('div');
      container.id = 'toast-container';
      document.body.appendChild(container);
    }

    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    
    // Choose icons based on toast type
    let iconClass = 'fa-check-circle';
    if (type === 'danger') iconClass = 'fa-exclamation-circle';
    if (type === 'info') iconClass = 'fa-info-circle';
    
    toast.innerHTML = `
      <i class="fas ${iconClass}" style="color: ${type === 'success' ? 'var(--success-color)' : type === 'danger' ? 'var(--danger-color)' : 'var(--primary-color)'}; font-size: 1.1rem;"></i>
      <span class="toast-message">${message}</span>
      <span class="toast-close"><i class="fas fa-times"></i></span>
    `;

    container.appendChild(toast);

    // Close button click listener
    toast.querySelector('.toast-close').addEventListener('click', () => {
      toast.style.animation = 'slideInRight 0.3s ease reverse forwards';
      setTimeout(() => toast.remove(), 300);
    });

    // Auto remove toast
    setTimeout(() => {
      if (toast.parentNode) {
        toast.style.animation = 'slideInRight 0.3s ease reverse forwards';
        setTimeout(() => toast.remove(), 300);
      }
    }, duration);
  },

  // Form Validation helper
  validateEmail: function(email) {
    const re = /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
    return re.test(String(email).toLowerCase());
  },

  validatePhone: function(phone) {
    const re = /^\+?[0-9]{10,13}$/;
    return re.test(String(phone));
  },

  validatePincode: function(pin) {
    const re = /^[0-9]{5,6}$/;
    return re.test(String(pin));
  },

  // Scroll utilities
  scrollToTop: function() {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  }
};
