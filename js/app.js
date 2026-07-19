// CraveX Shared Initializations (Navbar, Footer, Scrollers, Base Handlers)

document.addEventListener('DOMContentLoaded', () => {
  // 1. Sticky Header Scroll Effect
  const header = document.querySelector('.header');
  if (header) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 50) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
    });
  }

  // 2. Mobile Responsive Nav Menu Drawer
  const navToggle = document.querySelector('.nav-toggle');
  const navMenu = document.querySelector('.nav-menu');
  if (navToggle && navMenu) {
    navToggle.addEventListener('click', (e) => {
      e.stopPropagation();
      navToggle.classList.toggle('open');
      navMenu.classList.toggle('open');
    });

    // Close menu when clicking links
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        navToggle.classList.remove('open');
        navMenu.classList.remove('open');
      });
    });

    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
      if (!navMenu.contains(e.target) && !navToggle.contains(e.target)) {
        navToggle.classList.remove('open');
        navMenu.classList.remove('open');
      }
    });
  }

  // 3. Back To Top Button Handler
  const backToTopBtn = document.getElementById('back-to-top');
  if (backToTopBtn) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 400) {
        backToTopBtn.classList.add('visible');
      } else {
        backToTopBtn.classList.remove('visible');
      }
    });

    backToTopBtn.addEventListener('click', () => {
      Utils.scrollToTop();
    });
  }

  // 4. Initial Badges sync
  Cart.updateBadges();
  Wishlist.updateBadges();

  // 5. Global Cart / Wishlist State change listeners to update UI
  document.addEventListener('cartUpdated', () => {
    Cart.updateBadges();
  });

  document.addEventListener('wishlistUpdated', () => {
    Wishlist.updateBadges();
  });

  // 6. Theme toggle buttons setup
  const themeToggles = document.querySelectorAll('.theme-toggle-btn');
  themeToggles.forEach(toggle => {
    toggle.addEventListener('click', (e) => {
      e.preventDefault();
      Theme.toggle();
    });
  });

  // 7. Active Page Link highlighting
  const currentPath = window.location.pathname;
  const pageName = currentPath.substring(currentPath.lastIndexOf('/') + 1);
  const links = document.querySelectorAll('.nav-link');
  
  links.forEach(link => {
    const href = link.getAttribute('href');
    if (pageName === href || (pageName === '' && href === 'index.html')) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });

  // 8. Setup newsletter subscription listeners
  const newsletterForm = document.querySelector('.newsletter-form');
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const input = newsletterForm.querySelector('input[type="email"]');
      if (input && input.value.trim() !== '') {
        if (Utils.validateEmail(input.value)) {
          Utils.showToast("Subscribed successfully! Welcome to CraveX.", "success");
          input.value = '';
        } else {
          Utils.showToast("Please enter a valid email address.", "danger");
        }
      }
    });
  }

  // 9. Dynamic Login / Signup Modal triggers
  const loginBtns = document.querySelectorAll('.btn-login');
  loginBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      AuthModal.open();
    });
  });
});

// Auth Modal Object Injection
const AuthModal = {
  inject: function() {
    if (document.getElementById('auth-modal')) return;

    const modal = document.createElement('div');
    modal.id = 'auth-modal';
    modal.className = 'modal'; // Reuse backdrop blur classes
    modal.innerHTML = `
      <div class="glass-card modal-content" style="max-width: 420px; animation: slideUp 0.4s ease forwards;">
        <span class="modal-close" id="auth-modal-close"><i class="fas fa-times"></i></span>
        <div class="modal-details" style="padding: 40px 30px;">
          <div style="text-align: center; margin-bottom: 25px;">
            <a href="index.html" class="logo" style="justify-content: center; font-size: 2rem; margin-bottom: 8px;">
              <img src="images/icons/logo.svg" alt="CraveX Logo" style="height: 35px;">
              <span>Crave<span>X</span></span>
            </a>
            <p style="color: var(--text-secondary); font-size: 0.8rem; font-weight: 500;">Where Every Craving Finds a Home</p>
          </div>
          
          <!-- Auth Switch Tabs -->
          <div class="size-options" style="margin-bottom: 25px; display: flex; gap: 10px;">
            <button class="size-option active" id="tab-login" style="flex: 1;">Sign In</button>
            <button class="size-option" id="tab-signup" style="flex: 1;">Register</button>
          </div>

          <!-- Sign In Panel -->
          <form id="login-form">
            <div class="form-group" style="margin-bottom: 15px; display: flex; flex-direction: column; gap: 5px;">
              <label for="login-user" style="font-size: 0.8rem; color: var(--text-secondary); font-weight: 500;">Username or Email</label>
              <input type="text" id="login-user" placeholder="harshjuneja" style="background: rgba(255,255,255,0.04); border: 1px solid rgba(255,255,255,0.08); border-radius: var(--border-radius-sm); padding: 12px; font-size: 0.9rem; color: #fff;" required>
            </div>
            <div class="form-group" style="margin-bottom: 15px; display: flex; flex-direction: column; gap: 5px;">
              <label for="login-pass" style="font-size: 0.8rem; color: var(--text-secondary); font-weight: 500;">Password</label>
              <input type="password" id="login-pass" placeholder="••••••••" style="background: rgba(255,255,255,0.04); border: 1px solid rgba(255,255,255,0.08); border-radius: var(--border-radius-sm); padding: 12px; font-size: 0.9rem; color: #fff;" required>
            </div>
            
            <div style="display: flex; justify-content: space-between; align-items: center; font-size: 0.8rem; margin-bottom: 25px;">
              <label class="checkbox-wrap" style="font-size: 0.8rem; display: flex; align-items: center; gap: 8px;">
                <input type="checkbox" id="login-remember">
                <span class="checkbox-custom" style="width: 16px; height: 16px;"></span>
                <span>Remember Me</span>
              </label>
              <a href="#" style="color: var(--primary-color); font-weight: 600;">Forgot Password?</a>
            </div>

            <button type="submit" class="btn btn-primary" style="width: 100%; padding: 12px 0;">Sign In</button>
          </form>

          <!-- Register Panel -->
          <form id="signup-form" style="display: none;">
            <div class="form-group" style="margin-bottom: 12px; display: flex; flex-direction: column; gap: 5px;">
              <label for="signup-name" style="font-size: 0.8rem; color: var(--text-secondary); font-weight: 500;">Full Name</label>
              <input type="text" id="signup-name" placeholder="Harsh Juneja" style="background: rgba(255,255,255,0.04); border: 1px solid rgba(255,255,255,0.08); border-radius: var(--border-radius-sm); padding: 10px; font-size: 0.9rem; color: #fff;" required>
            </div>
            <div class="form-group" style="margin-bottom: 12px; display: flex; flex-direction: column; gap: 5px;">
              <label for="signup-email" style="font-size: 0.8rem; color: var(--text-secondary); font-weight: 500;">Email Address</label>
              <input type="email" id="signup-email" placeholder="junejaharsh1806@gmail.com" style="background: rgba(255,255,255,0.04); border: 1px solid rgba(255,255,255,0.08); border-radius: var(--border-radius-sm); padding: 10px; font-size: 0.9rem; color: #fff;" required>
            </div>
            <div class="form-group" style="margin-bottom: 12px; display: flex; flex-direction: column; gap: 5px;">
              <label for="signup-pass" style="font-size: 0.8rem; color: var(--text-secondary); font-weight: 500;">Password</label>
              <input type="password" id="signup-pass" placeholder="••••••••" style="background: rgba(255,255,255,0.04); border: 1px solid rgba(255,255,255,0.08); border-radius: var(--border-radius-sm); padding: 10px; font-size: 0.9rem; color: #fff;" required>
            </div>
            <div class="form-group" style="margin-bottom: 15px; display: flex; flex-direction: column; gap: 5px;">
              <label for="signup-confirm" style="font-size: 0.8rem; color: var(--text-secondary); font-weight: 500;">Confirm Password</label>
              <input type="password" id="signup-confirm" placeholder="••••••••" style="background: rgba(255,255,255,0.04); border: 1px solid rgba(255,255,255,0.08); border-radius: var(--border-radius-sm); padding: 10px; font-size: 0.9rem; color: #fff;" required>
            </div>

            <label class="checkbox-wrap" style="font-size: 0.8rem; margin-bottom: 20px; display: flex; align-items: center; gap: 8px;">
              <input type="checkbox" id="signup-agree" required>
              <span class="checkbox-custom" style="width: 16px; height: 16px;"></span>
              <span>I agree to the Terms & Conditions</span>
            </label>

            <button type="submit" class="btn btn-primary" style="width: 100%; padding: 12px 0;">Create Account</button>
          </form>
        </div>
      </div>
    `;
    
    document.body.appendChild(modal);

    // Close listeners
    const closeBtn = document.getElementById('auth-modal-close');
    closeBtn.addEventListener('click', () => this.close());
    modal.addEventListener('click', (e) => {
      if (e.target === modal) AuthModal.close();
    });

    // Tab switcher
    const tabLogin = document.getElementById('tab-login');
    const tabSignup = document.getElementById('tab-signup');
    const loginForm = document.getElementById('login-form');
    const signupForm = document.getElementById('signup-form');

    tabLogin.addEventListener('click', () => {
      tabLogin.classList.add('active');
      tabSignup.classList.remove('active');
      loginForm.style.display = 'block';
      signupForm.style.display = 'none';
    });

    tabSignup.addEventListener('click', () => {
      tabSignup.classList.add('active');
      tabLogin.classList.remove('active');
      signupForm.style.display = 'block';
      loginForm.style.display = 'none';
    });

    // Form submissions
    loginForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const user = document.getElementById('login-user').value.trim();
      Utils.showToast(`Welcome back, ${user}!`, 'success');
      AuthModal.close();
    });

    signupForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const pass = document.getElementById('signup-pass').value;
      const confirm = document.getElementById('signup-confirm').value;

      if (pass !== confirm) {
        Utils.showToast("Passwords do not match!", "danger");
        return;
      }

      Utils.showToast("Account created successfully! Please sign in.", "success");
      tabLogin.click();
      signupForm.reset();
    });
  },

  open: function() {
    this.inject();
    const modal = document.getElementById('auth-modal');
    modal.classList.add('visible');
  },

  close: function() {
    const modal = document.getElementById('auth-modal');
    if (modal) modal.classList.remove('visible');
  }
};
