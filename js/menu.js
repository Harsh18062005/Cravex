// CraveX Menu rendering, filters, sorting, and Customization Modal Popup

let activeFilters = {
  query: '',
  category: 'all',
  maxPrice: 30,
  sortBy: 'rating',
  vegOnly: false
};

// Selected Food item for customization modal
let selectedFoodItem = null;
let modalQuantity = 1;
let selectedSize = 'Medium';
let selectedExtras = [];

const MenuPage = {
  init: function() {
    this.gridContainer = document.getElementById('menu-grid');
    if (!this.gridContainer) return; // Not on menu page

    this.searchInput = document.getElementById('search-input');
    this.priceSlider = document.getElementById('price-slider');
    this.priceValue = document.getElementById('price-val');
    this.sortSelect = document.getElementById('sort-select');
    this.vegCheckbox = document.getElementById('veg-only');
    this.categoryBtns = document.querySelectorAll('.cat-chip');
    this.menuCount = document.getElementById('menu-count');

    // Parse category query parameter from URL (e.g. ?cat=burger)
    const urlParams = new URLSearchParams(window.location.search);
    const categoryParam = urlParams.get('cat');
    if (categoryParam) {
      activeFilters.category = categoryParam;
      this.categoryBtns.forEach(btn => {
        if (btn.getAttribute('data-category') === categoryParam) {
          btn.classList.add('active');
        } else {
          btn.classList.remove('active');
        }
      });
    }

    this.setupListeners();
    this.renderMenu();
  },

  setupListeners: function() {
    // Live Search input
    this.searchInput.addEventListener('input', (e) => {
      activeFilters.query = e.target.value;
      this.renderMenu();
    });

    // Category chips click
    this.categoryBtns.forEach(btn => {
      btn.addEventListener('click', (e) => {
        const chip = e.target.closest('.cat-chip');
        if (!chip) return;
        
        this.categoryBtns.forEach(b => b.classList.remove('active'));
        chip.classList.add('active');
        activeFilters.category = chip.getAttribute('data-category');
        this.renderMenu();
      });
    });

    // Price range slider
    this.priceSlider.addEventListener('input', (e) => {
      this.priceValue.textContent = Utils.formatCurrency(e.target.value);
      activeFilters.maxPrice = Number(e.target.value);
      this.renderMenu();
    });

    // Sort select
    this.sortSelect.addEventListener('change', (e) => {
      activeFilters.sortBy = e.target.value;
      this.renderMenu();
    });

    // Veg-only toggle
    this.vegCheckbox.addEventListener('change', (e) => {
      activeFilters.vegOnly = e.target.checked;
      this.renderMenu();
    });

    // Card click event delegation (Opens Customization Modal or Toggles Wishlist)
    this.gridContainer.addEventListener('click', (e) => {
      const card = e.target.closest('.food-card');
      const wishlistBtn = e.target.closest('.wishlist-btn');
      const addToCartBtn = e.target.closest('.btn-add-cart');

      if (!card) return;
      const foodId = Number(card.getAttribute('data-id'));

      if (wishlistBtn) {
        e.stopPropagation();
        Wishlist.toggleItem(foodId);
        return;
      }

      if (addToCartBtn) {
        e.stopPropagation();
        // Clicking "Add to Cart" directly opens modal for premium details selection
        this.openCustomizationModal(foodId);
        return;
      }

      // Default card click opens details modal
      this.openCustomizationModal(foodId);
    });

    // Close Modal listeners
    const modal = document.getElementById('food-detail-modal');
    if (modal) {
      modal.querySelector('.modal-close').addEventListener('click', () => {
        this.closeModal();
      });
      
      window.addEventListener('click', (e) => {
        if (e.target === modal) this.closeModal();
      });
    }

    // Modal forms controls
    const qtyMinus = document.getElementById('modal-qty-minus');
    const qtyPlus = document.getElementById('modal-qty-plus');
    if (qtyMinus && qtyPlus) {
      qtyMinus.addEventListener('click', () => {
        if (modalQuantity > 1) {
          modalQuantity--;
          this.updateModalPrice();
        }
      });
      
      qtyPlus.addEventListener('click', () => {
        modalQuantity++;
        this.updateModalPrice();
      });
    }

    // Modal size options selection
    const sizeOptions = document.querySelectorAll('.size-option');
    sizeOptions.forEach(opt => {
      opt.addEventListener('click', () => {
        sizeOptions.forEach(o => o.classList.remove('active'));
        opt.classList.add('active');
        selectedSize = opt.getAttribute('data-size');
        this.updateModalPrice();
      });
    });

    // Add To Cart button inside Modal
    const modalAddBtn = document.getElementById('modal-add-btn');
    if (modalAddBtn) {
      modalAddBtn.addEventListener('click', () => {
        this.addSelectedItemToCart();
      });
    }
  },

  renderMenu: function() {
    const filteredFoods = Search.filter(CRAVEX_DATA.foods, activeFilters);
    
    // Update count in UI
    if (this.menuCount) {
      this.menuCount.textContent = `${filteredFoods.length} items found`;
    }

    const skeletonMarkup = Array(6).fill(0).map(() => `
      <div class="glass-card food-card skeleton-card" style="height: 380px;">
        <div class="skeleton" style="height: 180px; border-radius: 16px 16px 0 0;"></div>
        <div style="padding: 20px;">
          <div class="skeleton" style="height: 20px; width: 60%; margin-bottom: 15px;"></div>
          <div class="skeleton" style="height: 14px; width: 90%; margin-bottom: 10px;"></div>
          <div class="skeleton" style="height: 14px; width: 40%; margin-bottom: 20px;"></div>
          <div style="display: flex; justify-content: space-between;">
            <div class="skeleton" style="height: 25px; width: 30%;"></div>
            <div class="skeleton" style="height: 35px; width: 40%; border-radius: 20px;"></div>
          </div>
        </div>
      </div>
    `).join('');

    Animations.simulateLoading(this.gridContainer, skeletonMarkup, () => {
      if (filteredFoods.length === 0) {
        this.gridContainer.innerHTML = `
          <div class="no-results" style="grid-column: 1/-1; text-align: center; padding: 50px 0;">
            <i class="fas fa-search" style="font-size: 3rem; color: var(--text-muted); margin-bottom: 20px;"></i>
            <h3>No Food Items Match Your Filters</h3>
            <p style="color: var(--text-secondary);">Try clearing your search query or expanding the price range.</p>
          </div>
        `;
        return;
      }

      this.gridContainer.innerHTML = filteredFoods.map(f => {
        const isFav = Wishlist.isInWishlist(f.id);
        const vegBadge = f.veg ? `<span class="badge badge-veg"><i class="fas fa-leaf"></i> Veg</span>` : `<span class="badge badge-nonveg"><i class="fas fa-drumstick-bite"></i> Non-Veg</span>`;
        
        return `
          <div class="glass-card food-card reveal" data-id="${f.id}" style="animation: fadeIn 0.5s ease forwards;">
            <div class="food-card-img img-hover-zoom">
              <img src="${f.image}" alt="${f.name}" loading="lazy">
              <button class="wishlist-btn action-btn ${isFav ? 'active' : ''}" data-id="${f.id}">
                <i class="${isFav ? 'fas' : 'far'} fa-heart"></i>
              </button>
              <div class="food-badges">
                ${vegBadge}
              </div>
            </div>
            
            <div class="food-card-body">
              <div class="food-meta">
                <span class="rating"><i class="fas fa-star" style="color: var(--rating-color)"></i> ${f.rating}</span>
                <span class="calories"><i class="fas fa-fire"></i> ${f.calories} kcal</span>
                <span class="time"><i class="far fa-clock"></i> ${f.deliveryTime} mins</span>
              </div>
              <h3 class="food-title">${f.name}</h3>
              <p class="food-desc">${f.description}</p>
              
              <div class="food-card-footer">
                <span class="food-price">${Utils.formatCurrency(f.price)}</span>
                <button class="btn btn-primary btn-add-cart">
                  <i class="fas fa-plus"></i> Add
                </button>
              </div>
            </div>
          </div>
        `;
      }).join('');
      
      // Initialize active states for newly rendered wishlist buttons
      Wishlist.initializeCards();
    }, 400);
  },

  openCustomizationModal: function(id) {
    const food = CRAVEX_DATA.foods.find(f => f.id === id);
    if (!food) return;

    selectedFoodItem = food;
    modalQuantity = 1;
    selectedSize = 'Medium';
    selectedExtras = [];

    // Select nodes inside modal
    const modal = document.getElementById('food-detail-modal');
    if (!modal) return;

    modal.querySelector('.modal-image img').src = food.image;
    modal.querySelector('.modal-food-name').textContent = food.name;
    modal.querySelector('.modal-food-desc').textContent = food.description;
    modal.querySelector('.modal-calories').textContent = `${food.calories} kcal`;
    modal.querySelector('.modal-rating').innerHTML = `<i class="fas fa-star" style="color: var(--rating-color)"></i> ${food.rating}`;
    modal.querySelector('.modal-ingredients').textContent = food.ingredients.join(', ');

    // Size Selection Setup
    const sizes = modal.querySelectorAll('.size-option');
    sizes.forEach(s => {
      s.classList.remove('active');
      if (s.getAttribute('data-size') === 'Medium') s.classList.add('active');
    });

    // Extras checkbox dynamic generation
    const extrasContainer = modal.querySelector('.modal-extras-list');
    extrasContainer.innerHTML = '';
    
    if (food.extras && food.extras.length > 0) {
      food.extras.forEach(extra => {
        const itemEl = document.createElement('label');
        itemEl.className = 'extra-item';
        itemEl.innerHTML = `
          <input type="checkbox" class="extra-checkbox" data-name="${extra.name}" data-price="${extra.price}">
          <span class="checkmark-box"></span>
          <span class="extra-name">${extra.name}</span>
          <span class="extra-price">+${Utils.formatCurrency(extra.price)}</span>
        `;
        
        // Listen checkbox change
        itemEl.querySelector('input').addEventListener('change', (e) => {
          const name = e.target.getAttribute('data-name');
          const price = Number(e.target.getAttribute('data-price'));
          
          if (e.target.checked) {
            selectedExtras.push({ name, price });
          } else {
            selectedExtras = selectedExtras.filter(ex => ex.name !== name);
          }
          this.updateModalPrice();
        });
        
        extrasContainer.appendChild(itemEl);
      });
    } else {
      extrasContainer.innerHTML = '<p style="color: var(--text-muted); font-size: 0.9rem;">No customizable extras available.</p>';
    }

    this.updateModalPrice();
    modal.classList.add('visible');
  },

  closeModal: function() {
    const modal = document.getElementById('food-detail-modal');
    if (modal) modal.classList.remove('visible');
  },

  updateModalPrice: function() {
    if (!selectedFoodItem) return;

    let singlePrice = selectedFoodItem.price;

    // Apply Size Multiplier
    if (selectedSize === 'Small') singlePrice -= 1.50; // Discount for small
    if (selectedSize === 'Large') singlePrice += 2.50;  // Premium for large

    // Add Extras cost
    const extrasCost = selectedExtras.reduce((sum, ext) => sum + ext.price, 0);
    singlePrice += extrasCost;

    const totalPrice = singlePrice * modalQuantity;

    // Render in UI
    const qtyVal = document.getElementById('modal-qty-val');
    const priceDisplay = document.getElementById('modal-total-price');
    
    if (qtyVal) qtyVal.textContent = modalQuantity;
    if (priceDisplay) priceDisplay.textContent = Utils.formatCurrency(totalPrice);
  },

  addSelectedItemToCart: function() {
    if (!selectedFoodItem) return;

    let singlePrice = selectedFoodItem.price;
    if (selectedSize === 'Small') singlePrice -= 1.50;
    if (selectedSize === 'Large') singlePrice += 2.50;

    const extrasCost = selectedExtras.reduce((sum, ext) => sum + ext.price, 0);
    const customizedPrice = singlePrice + extrasCost;

    const cartItem = {
      id: selectedFoodItem.id,
      name: selectedFoodItem.name,
      image: selectedFoodItem.image,
      basePrice: selectedFoodItem.price,
      customizedPrice: customizedPrice,
      customizations: {
        size: selectedSize,
        extras: selectedExtras.map(ex => ex.name)
      },
      quantity: modalQuantity
    };

    Cart.addItem(cartItem);
    this.closeModal();
  }
};

// Initialize Menu logic
document.addEventListener('DOMContentLoaded', () => {
  MenuPage.init();
});
