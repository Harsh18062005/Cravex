// CraveX Shopping Cart State Manager

const Cart = {
  getCart: function() {
    return JSON.parse(localStorage.getItem('cravex-cart')) || [];
  },

  saveCart: function(cart) {
    localStorage.setItem('cravex-cart', JSON.stringify(cart));
    this.updateBadges();
    // Dispatch cart updated event
    document.dispatchEvent(new CustomEvent('cartUpdated', { detail: cart }));
  },

  addItem: function(itemData) {
    let cart = this.getCart();
    
    // Check if the item with the exact same customizations already exists
    const existingIndex = cart.findIndex(c => 
      c.id === Number(itemData.id) && 
      JSON.stringify(c.customizations) === JSON.stringify(itemData.customizations)
    );

    if (existingIndex > -1) {
      cart[existingIndex].quantity += Number(itemData.quantity || 1);
    } else {
      cart.push({
        id: Number(itemData.id),
        name: itemData.name,
        image: itemData.image,
        basePrice: Number(itemData.basePrice),
        customizedPrice: Number(itemData.customizedPrice),
        customizations: itemData.customizations || {},
        quantity: Number(itemData.quantity || 1)
      });
    }

    this.saveCart(cart);
    Utils.showToast(`${itemData.name} added to cart`, 'success');
  },

  removeItem: function(id, customizationsJson) {
    let cart = this.getCart();
    const index = cart.findIndex(c => 
      c.id === Number(id) && 
      JSON.stringify(c.customizations) === customizationsJson
    );

    if (index > -1) {
      const name = cart[index].name;
      cart.splice(index, 1);
      this.saveCart(cart);
      Utils.showToast(`${name} removed from cart`, 'info');
    }
  },

  updateQuantity: function(id, customizationsJson, newQty) {
    if (newQty <= 0) {
      this.removeItem(id, customizationsJson);
      return;
    }

    let cart = this.getCart();
    const index = cart.findIndex(c => 
      c.id === Number(id) && 
      JSON.stringify(c.customizations) === customizationsJson
    );

    if (index > -1) {
      cart[index].quantity = Number(newQty);
      this.saveCart(cart);
    }
  },

  clearCart: function() {
    this.saveCart([]);
    localStorage.removeItem('cravex-coupon');
  },

  updateBadges: function() {
    const cart = this.getCart();
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    const badges = document.querySelectorAll('.cart-badge');
    badges.forEach(badge => {
      badge.textContent = totalItems;
      badge.style.display = totalItems > 0 ? 'flex' : 'none';
    });
  },

  // Math totals calculation
  getTotals: function() {
    const cart = this.getCart();
    const subtotal = cart.reduce((sum, item) => sum + (item.customizedPrice * item.quantity), 0);
    
    // Tax: 18% GST
    const gst = subtotal * 0.18;
    
    // Delivery fee rule: Free if subtotal > 30, else flat 5.00. 0 if cart is empty.
    const deliveryFee = subtotal > 30 || subtotal === 0 ? 0.00 : 5.00;
    
    // Coupon discount logic
    let discount = 0;
    const appliedCoupon = JSON.parse(localStorage.getItem('cravex-coupon'));
    
    if (appliedCoupon && subtotal >= appliedCoupon.minSpend) {
      if (appliedCoupon.discountType === 'percentage') {
        discount = subtotal * (appliedCoupon.value / 100);
      } else {
        discount = appliedCoupon.value;
      }
    } else if (appliedCoupon) {
      // Spent threshold not met, remove coupon
      localStorage.removeItem('cravex-coupon');
      setTimeout(() => {
        Utils.showToast(`Coupon removed. Minimum spend is ${Utils.formatCurrency(appliedCoupon.minSpend)}`, 'danger');
        document.dispatchEvent(new CustomEvent('couponRemoved'));
      }, 0);
    }
    
    const grandTotal = Math.max(0, subtotal + gst + deliveryFee - discount);

    return {
      subtotal,
      gst,
      deliveryFee,
      discount,
      grandTotal,
      coupon: appliedCoupon
    };
  },

  applyCoupon: function(codeStr) {
    const code = codeStr.trim().toUpperCase();
    const coupon = CRAVEX_DATA.coupons.find(c => c.code === code);
    
    if (!coupon) {
      Utils.showToast("Invalid Coupon Code", "danger");
      return false;
    }

    const subtotal = this.getCart().reduce((sum, item) => sum + (item.customizedPrice * item.quantity), 0);
    if (subtotal < coupon.minSpend) {
      Utils.showToast(`Minimum spend of ${Utils.formatCurrency(coupon.minSpend)} required`, "danger");
      return false;
    }

    localStorage.setItem('cravex-coupon', JSON.stringify(coupon));
    this.saveCart(this.getCart()); // trigger updates
    Utils.showToast("Coupon Applied Successfully!", "success");
    return true;
  },

  removeCoupon: function() {
    localStorage.removeItem('cravex-coupon');
    this.saveCart(this.getCart()); // trigger updates
    Utils.showToast("Coupon Removed", "info");
  }
};

// Initialize badges on load
document.addEventListener('DOMContentLoaded', () => {
  Cart.updateBadges();
});
