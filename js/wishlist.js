// CraveX Wishlist State Manager

const Wishlist = {
  getWishlist: function() {
    return JSON.parse(localStorage.getItem('cravex-wishlist')) || [];
  },

  toggleItem: function(id) {
    let wishlist = this.getWishlist();
    const index = wishlist.indexOf(Number(id));
    let isAdded = false;

    if (index === -1) {
      wishlist.push(Number(id));
      isAdded = true;
      Utils.showToast("Added to Wishlist", "success");
    } else {
      wishlist.splice(index, 1);
      Utils.showToast("Removed from Wishlist", "info");
    }

    localStorage.setItem('cravex-wishlist', JSON.stringify(wishlist));
    this.updateBadges();
    this.syncCardButtons(id, isAdded);
    
    // Custom trigger event
    document.dispatchEvent(new CustomEvent('wishlistUpdated', { detail: { id, isAdded } }));
  },

  isInWishlist: function(id) {
    return this.getWishlist().includes(Number(id));
  },

  updateBadges: function() {
    const wishlist = this.getWishlist();
    const badges = document.querySelectorAll('.wishlist-badge');
    badges.forEach(badge => {
      badge.textContent = wishlist.length;
      badge.style.display = wishlist.length > 0 ? 'flex' : 'none';
    });
  },

  syncCardButtons: function(id, isActive) {
    const buttons = document.querySelectorAll(`.wishlist-btn[data-id="${id}"]`);
    buttons.forEach(btn => {
      if (isActive) {
        btn.classList.add('active');
        btn.querySelector('i').classList.remove('far');
        btn.querySelector('i').classList.add('fas');
      } else {
        btn.classList.remove('active');
        btn.querySelector('i').classList.remove('fas');
        btn.querySelector('i').classList.add('far');
      }
    });
  },

  initializeCards: function() {
    const wishlist = this.getWishlist();
    wishlist.forEach(id => {
      this.syncCardButtons(id, true);
    });
  }
};

// Listen for wishlist load
document.addEventListener('DOMContentLoaded', () => {
  Wishlist.updateBadges();
});
