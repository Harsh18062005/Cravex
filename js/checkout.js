// CraveX Checkout, Payments, and Success Animations Handler

const CheckoutPage = {
  init: function() {
    this.form = document.getElementById('checkout-form');
    if (!this.form) return; // Not on checkout page

    this.orderItemsContainer = document.getElementById('checkout-items');
    this.checkoutSummary = document.getElementById('checkout-summary');
    this.placeOrderBtn = document.getElementById('btn-place-order');
    this.paymentOptions = document.querySelectorAll('.payment-option');
    this.paymentDetails = document.querySelectorAll('.payment-fields');
    this.successModal = document.getElementById('order-success-modal');

    this.selectedPayment = 'cod'; // Default method

    this.setupListeners();
    this.renderSummary();
  },

  setupListeners: function() {
    // Payment method tabs
    this.paymentOptions.forEach(opt => {
      opt.addEventListener('click', () => {
        this.paymentOptions.forEach(o => o.classList.remove('active'));
        opt.classList.add('active');
        
        this.selectedPayment = opt.getAttribute('data-payment');
        
        // Toggle input fields visual panels
        this.paymentDetails.forEach(field => {
          field.classList.remove('active');
          if (field.id === `payment-${this.selectedPayment}`) {
            field.classList.add('active');
          }
        });
      });
    });

    // Form submit / order creation
    this.form.addEventListener('submit', (e) => {
      e.preventDefault();
      this.processOrder();
    });
  },

  renderSummary: function() {
    const cart = Cart.getCart();
    if (cart.length === 0) {
      Utils.showToast("Your cart is empty. Redirecting to menu...", "danger");
      setTimeout(() => {
        window.location.href = "menu.html";
      }, 1500);
      return;
    }

    // Render items list inside summary
    this.orderItemsContainer.innerHTML = cart.map(item => {
      const customs = [];
      if (item.customizations.size) customs.push(`Size: ${item.customizations.size}`);
      if (item.customizations.extras && item.customizations.extras.length > 0) {
        customs.push(`Extras: ${item.customizations.extras.join(', ')}`);
      }
      const customsText = customs.length > 0 ? `<p class="item-customs">${customs.join(' | ')}</p>` : '';

      return `
        <div class="checkout-item">
          <div class="item-details">
            <h4>${item.name} <span class="item-qty">x${item.quantity}</span></h4>
            ${customsText}
          </div>
          <span class="item-price">${Utils.formatCurrency(item.customizedPrice * item.quantity)}</span>
        </div>
      `;
    }).join('');

    // Fetch totals calculations
    const totals = Cart.getTotals();
    
    // Build breakdown
    this.checkoutSummary.innerHTML = `
      <div class="summary-row">
        <span>Subtotal</span>
        <span>${Utils.formatCurrency(totals.subtotal)}</span>
      </div>
      <div class="summary-row">
        <span>GST (18%)</span>
        <span>${Utils.formatCurrency(totals.gst)}</span>
      </div>
      <div class="summary-row">
        <span>Delivery Fee</span>
        <span>${totals.deliveryFee === 0 ? 'FREE' : Utils.formatCurrency(totals.deliveryFee)}</span>
      </div>
      ${totals.discount > 0 ? `
        <div class="summary-row discount">
          <span>Discount (${totals.coupon.code})</span>
          <span>-${Utils.formatCurrency(totals.discount)}</span>
        </div>
      ` : ''}
      <hr class="summary-divider">
      <div class="summary-row total">
        <span>Grand Total</span>
        <span>${Utils.formatCurrency(totals.grandTotal)}</span>
      </div>
    `;
  },

  processOrder: function() {
    // Form Inputs Validation
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const address = document.getElementById('address').value.trim();
    const city = document.getElementById('city').value.trim();
    const state = document.getElementById('state').value.trim();
    const pincode = document.getElementById('pincode').value.trim();

    if (!name || !email || !phone || !address || !city || !state || !pincode) {
      Utils.showToast("All fields are required", "danger");
      return;
    }

    if (!Utils.validateEmail(email)) {
      Utils.showToast("Please enter a valid email address", "danger");
      return;
    }

    if (!Utils.validatePhone(phone)) {
      Utils.showToast("Please enter a valid 10-13 digit phone number", "danger");
      return;
    }

    if (!Utils.validatePincode(pincode)) {
      Utils.showToast("Please enter a valid 5 or 6 digit pincode", "danger");
      return;
    }

    // Payment validation if credit card is selected
    if (this.selectedPayment === 'card') {
      const cardNum = document.getElementById('card-number').value.trim();
      const cardExpiry = document.getElementById('card-expiry').value.trim();
      const cardCvv = document.getElementById('card-cvv').value.trim();
      
      if (!cardNum || !cardExpiry || !cardCvv) {
        Utils.showToast("Please complete your card details", "danger");
        return;
      }
    }

    // Payment validation if upi is selected
    if (this.selectedPayment === 'upi') {
      const upiId = document.getElementById('upi-id').value.trim();
      if (!upiId || !upiId.includes('@')) {
        Utils.showToast("Please enter a valid UPI ID (e.g. name@okhdfc)", "danger");
        return;
      }
    }

    // If validated, trigger Order Success modal animation
    this.showSuccessAnimation();
  },

  showSuccessAnimation: function() {
    if (this.successModal) {
      this.successModal.classList.add('visible');
      
      // Start confetti particles
      this.launchConfetti();

      // Clear the user cart and coupon state
      Cart.clearCart();

      // Auto redirect back to home page after 5 seconds
      setTimeout(() => {
        window.location.href = "index.html";
      }, 5000);
    }
  },

  launchConfetti: function() {
    const canvas = document.getElementById('confetti-canvas');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const colors = ['#FF8C32', '#FF6B00', '#fff', '#4CAF50', '#00BCD4'];
    const particles = [];

    // Create 120 confetti particles
    for (let i = 0; i < 120; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height - canvas.height,
        r: Math.random() * 6 + 4,
        d: Math.random() * canvas.height,
        color: colors[Math.floor(Math.random() * colors.length)],
        tilt: Math.random() * 10 - 5,
        tiltAngleIncremental: Math.random() * 0.07 + 0.02,
        tiltAngle: 0
      });
    }

    function draw() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      particles.forEach((p, idx) => {
        p.tiltAngle += p.tiltAngleIncremental;
        p.y += (Math.cos(p.d) + 3 + p.r / 2) / 2;
        p.x += Math.sin(p.tiltAngle);
        p.tilt = Math.sin(p.tiltAngle - idx/3) * 15;

        ctx.beginPath();
        ctx.lineWidth = p.r;
        ctx.strokeStyle = p.color;
        ctx.moveTo(p.x + p.tilt + p.r/2, p.y);
        ctx.lineTo(p.x + p.tilt, p.y + p.tilt + p.r/2);
        ctx.stroke();
      });

      requestAnimationFrame(draw);
    }

    draw();
  }
};

// Initialize Checkout
document.addEventListener('DOMContentLoaded', () => {
  CheckoutPage.init();
});
