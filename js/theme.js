// CraveX Theme Management (Dark Mode Default)

const Theme = {
  init: function() {
    // We default to dark theme as required by the design spec.
    const savedTheme = localStorage.getItem('cravex-theme') || 'dark';
    document.documentElement.setAttribute('data-theme', savedTheme);
    this.updateThemeUI(savedTheme);
  },

  toggle: function() {
    const currentTheme = document.documentElement.getAttribute('data-theme') || 'dark';
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('cravex-theme', newTheme);
    this.updateThemeUI(newTheme);
    
    // Notify user with a toast
    Utils.showToast(`Switched to ${newTheme === 'dark' ? 'Dark Theme' : 'Light Theme'} Mode`, 'info');
  },

  updateThemeUI: function(theme) {
    const themeIcons = document.querySelectorAll('.theme-toggle-icon');
    themeIcons.forEach(icon => {
      if (theme === 'dark') {
        icon.classList.remove('fa-moon');
        icon.classList.add('fa-sun');
      } else {
        icon.classList.remove('fa-sun');
        icon.classList.add('fa-moon');
      }
    });

    // Toggle body dark/light flags if needed for secondary styles
    if (theme === 'dark') {
      document.body.classList.add('dark-theme');
      document.body.classList.remove('light-theme');
    } else {
      document.body.classList.add('light-theme');
      document.body.classList.remove('dark-theme');
    }
  }
};

// Initialize theme on load
document.addEventListener('DOMContentLoaded', () => {
  Theme.init();
});
