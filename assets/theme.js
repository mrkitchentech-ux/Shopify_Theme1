// Theme JavaScript - Basic functionality for the Shopify theme

// Global theme object
window.theme = window.theme || {};

// Utility functions
theme.utils = {
  // Debounce function
  debounce: function(func, wait, immediate) {
    let timeout;
    return function executedFunction() {
      const context = this;
      const args = arguments;
      const later = function() {
        timeout = null;
        if (!immediate) func.apply(context, args);
      };
      const callNow = immediate && !timeout;
      clearTimeout(timeout);
      timeout = setTimeout(later, wait);
      if (callNow) func.apply(context, args);
    };
  },

  // Throttle function
  throttle: function(func, limit) {
    let inThrottle;
    return function() {
      const args = arguments;
      const context = this;
      if (!inThrottle) {
        func.apply(context, args);
        inThrottle = true;
        setTimeout(() => inThrottle = false, limit);
      }
    };
  },

  // Format money
  formatMoney: function(cents, format) {
    if (typeof cents === 'string') {
      cents = cents.replace('.', '');
    }
    let value = '';
    const placeholderRegex = /\{\{\s*(\w+)\s*\}\}/;
    const formatString = (format || this.money_format);

    function formatWithDelimiters(number, precision, thousands, decimal) {
      thousands = thousands || ',';
      decimal = decimal || '.';

      if (isNaN(number) || number === null) {
        return 0;
      }

      number = (number / 100.0).toFixed(precision);

      const parts = number.split('.');
      const dollarsAmount = parts[0].replace(/(\d)(?=(\d\d\d)+(?!\d))/g, '$1' + thousands);
      const centsAmount = parts[1] ? (decimal + parts[1]) : '';

      return dollarsAmount + centsAmount;
    }

    switch (formatString.match(placeholderRegex)[1]) {
      case 'amount':
        value = formatWithDelimiters(cents, 2);
        break;
      case 'amount_no_decimals':
        value = formatWithDelimiters(cents, 0);
        break;
      case 'amount_with_comma_separator':
        value = formatWithDelimiters(cents, 2, '.', ',');
        break;
      case 'amount_no_decimals_with_comma_separator':
        value = formatWithDelimiters(cents, 0, '.', ',');
        break;
      case 'amount_no_decimals_with_space_separator':
        value = formatWithDelimiters(cents, 0, ' ');
        break;
      case 'amount_with_apostrophe_separator':
        value = formatWithDelimiters(cents, 2, "'");
        break;
    }

    return formatString.replace(placeholderRegex, value);
  }
};

// Cart functionality
theme.cart = {
  init: function() {
    this.bindEvents();
  },

  bindEvents: function() {
    // Add to cart forms
    document.addEventListener('submit', function(e) {
      if (e.target.matches('form[action*="/cart/add"]')) {
        e.preventDefault();
        theme.cart.addItem(e.target);
      }
    });

    // Quantity updates
    document.addEventListener('click', function(e) {
      if (e.target.matches('.cart__item-quantity-button[name="minus"]')) {
        e.preventDefault();
        theme.cart.updateQuantity(e.target, -1);
      }
      if (e.target.matches('.cart__item-quantity-button[name="plus"]')) {
        e.preventDefault();
        theme.cart.updateQuantity(e.target, 1);
      }
    });

    // Quantity input changes
    document.addEventListener('change', function(e) {
      if (e.target.matches('.cart__item-quantity-input')) {
        theme.cart.updateQuantityFromInput(e.target);
      }
    });
  },

  addItem: function(form) {
    const formData = new FormData(form);
    const button = form.querySelector('[type="submit"]');
    const originalText = button.textContent;

    // Disable button and show loading state
    button.disabled = true;
    button.textContent = 'Adding...';

    fetch('/cart/add.js', {
      method: 'POST',
      body: formData
    })
    .then(response => response.json())
    .then(data => {
      // Update cart count
      theme.cart.updateCartCount();
      
      // Show success message
      theme.cart.showNotification('Item added to cart!', 'success');
      
      // Reset button
      button.disabled = false;
      button.textContent = originalText;
    })
    .catch(error => {
      console.error('Error:', error);
      theme.cart.showNotification('Error adding item to cart', 'error');
      
      // Reset button
      button.disabled = false;
      button.textContent = originalText;
    });
  },

  updateQuantity: function(button, change) {
    const input = button.parentNode.querySelector('.cart__item-quantity-input');
    const currentValue = parseInt(input.value);
    const newValue = Math.max(0, currentValue + change);
    
    input.value = newValue;
    this.updateQuantityFromInput(input);
  },

  updateQuantityFromInput: function(input) {
    const quantity = parseInt(input.value);
    const cartItem = input.closest('.cart__item');
    const key = cartItem.dataset.key;

    if (quantity === 0) {
      this.removeItem(key);
    } else {
      this.updateCartItem(key, quantity);
    }
  },

  updateCartItem: function(key, quantity) {
    fetch('/cart/change.js', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        id: key,
        quantity: quantity
      })
    })
    .then(response => response.json())
    .then(data => {
      // Reload the page to update the cart
      window.location.reload();
    })
    .catch(error => {
      console.error('Error:', error);
      theme.cart.showNotification('Error updating cart', 'error');
    });
  },

  removeItem: function(key) {
    fetch('/cart/change.js', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        id: key,
        quantity: 0
      })
    })
    .then(response => response.json())
    .then(data => {
      // Reload the page to update the cart
      window.location.reload();
    })
    .catch(error => {
      console.error('Error:', error);
      theme.cart.showNotification('Error removing item', 'error');
    });
  },

  updateCartCount: function() {
    fetch('/cart.js')
    .then(response => response.json())
    .then(data => {
      const cartCountElements = document.querySelectorAll('[data-cart-count]');
      cartCountElements.forEach(element => {
        element.textContent = data.item_count;
      });
    });
  },

  showNotification: function(message, type) {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `cart-notification cart-notification--${type}`;
    notification.textContent = message;
    
    // Style the notification
    notification.style.cssText = `
      position: fixed;
      top: 20px;
      right: 20px;
      padding: 15px 20px;
      background: ${type === 'success' ? '#4CAF50' : '#f44336'};
      color: white;
      border-radius: 4px;
      z-index: 9999;
      font-size: 14px;
      box-shadow: 0 2px 10px rgba(0,0,0,0.2);
    `;
    
    // Add to page
    document.body.appendChild(notification);
    
    // Remove after 3 seconds
    setTimeout(() => {
      notification.remove();
    }, 3000);
  }
};

// Search functionality
theme.search = {
  init: function() {
    this.bindEvents();
  },

  bindEvents: function() {
    const searchForm = document.querySelector('.search-form');
    if (searchForm) {
      searchForm.addEventListener('submit', this.handleSearch.bind(this));
    }
  },

  handleSearch: function(e) {
    const input = e.target.querySelector('.search-form__input');
    const query = input.value.trim();
    
    if (query.length < 2) {
      e.preventDefault();
      this.showNotification('Please enter at least 2 characters', 'error');
    }
  },

  showNotification: function(message, type) {
    // Similar to cart notification
    const notification = document.createElement('div');
    notification.className = `search-notification search-notification--${type}`;
    notification.textContent = message;
    
    notification.style.cssText = `
      position: fixed;
      top: 20px;
      right: 20px;
      padding: 15px 20px;
      background: ${type === 'success' ? '#4CAF50' : '#f44336'};
      color: white;
      border-radius: 4px;
      z-index: 9999;
      font-size: 14px;
      box-shadow: 0 2px 10px rgba(0,0,0,0.2);
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
      notification.remove();
    }, 3000);
  }
};

// Product functionality
theme.product = {
  init: function() {
    this.bindEvents();
  },

  bindEvents: function() {
    // Variant selection
    document.addEventListener('change', function(e) {
      if (e.target.matches('input[name*="option"]')) {
        theme.product.updateVariant();
      }
    });
  },

  updateVariant: function() {
    const form = document.querySelector('form[data-productid]');
    if (!form) return;

    const selectedOptions = Array.from(form.querySelectorAll('input[name*="option"]:checked'))
      .map(input => input.value);

    // Find matching variant
    const productData = window.productData || {};
    const variants = productData.variants || [];
    
    const selectedVariant = variants.find(variant => {
      return variant.options.every((option, index) => option === selectedOptions[index]);
    });

    if (selectedVariant) {
      this.updatePrice(selectedVariant);
      this.updateAvailability(selectedVariant);
    }
  },

  updatePrice: function(variant) {
    const priceElement = document.querySelector('.product__price .price-item--regular');
    if (priceElement && variant.price) {
      priceElement.textContent = theme.utils.formatMoney(variant.price);
    }
  },

  updateAvailability: function(variant) {
    const addToCartButton = document.querySelector('.product__add-to-cart');
    if (!addToCartButton) return;

    if (variant.available) {
      addToCartButton.disabled = false;
      addToCartButton.textContent = 'Add to cart';
    } else {
      addToCartButton.disabled = true;
      addToCartButton.textContent = 'Sold out';
    }
  }
};

// Navigation functionality
theme.navigation = {
  init: function() {
    this.bindEvents();
  },

  bindEvents: function() {
    // Mobile menu toggle
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    if (mobileMenuToggle) {
      mobileMenuToggle.addEventListener('click', this.toggleMobileMenu.bind(this));
    }

    // Close mobile menu when clicking outside
    document.addEventListener('click', function(e) {
      if (!e.target.closest('.header__navigation') && !e.target.closest('.mobile-menu-toggle')) {
        theme.navigation.closeMobileMenu();
      }
    });
  },

  toggleMobileMenu: function() {
    const navigation = document.querySelector('.navigation');
    if (navigation) {
      navigation.classList.toggle('navigation--open');
    }
  },

  closeMobileMenu: function() {
    const navigation = document.querySelector('.navigation');
    if (navigation) {
      navigation.classList.remove('navigation--open');
    }
  }
};

// Hero Banner functionality
theme.heroBanner = {
  init: function() {
    this.bindEvents();
  },

  bindEvents: function() {
    // Smooth scroll for hero banner buttons
    document.addEventListener('click', function(e) {
      if (e.target.matches('.hero-banner__button')) {
        const href = e.target.getAttribute('href');
        if (href && href.startsWith('#')) {
          e.preventDefault();
          const target = document.querySelector(href);
          if (target) {
            target.scrollIntoView({
              behavior: 'smooth',
              block: 'start'
            });
          }
        }
      }
    });
  }
};

// Featured Collection functionality
theme.featuredCollection = {
  init: function() {
    this.bindEvents();
  },

  bindEvents: function() {
    // Add loading states for product images
    const productImages = document.querySelectorAll('.featured-collection__product-image img');
    productImages.forEach(img => {
      img.addEventListener('load', function() {
        this.style.opacity = '1';
      });
      
      // Set initial opacity for loading effect
      img.style.opacity = '0';
      img.style.transition = 'opacity 0.3s ease';
    });

    // Add hover effects for product cards
    const productCards = document.querySelectorAll('.featured-collection__product');
    productCards.forEach(card => {
      card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-0.2rem)';
      });
      
      card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0)';
      });
    });
  }
};

// Rich Text functionality
theme.richText = {
  init: function() {
    this.bindEvents();
  },

  bindEvents: function() {
    // Add smooth scrolling for internal links
    const richTextLinks = document.querySelectorAll('.rich-text__content a');
    richTextLinks.forEach(link => {
      const href = link.getAttribute('href');
      if (href && href.startsWith('#')) {
        link.addEventListener('click', function(e) {
          e.preventDefault();
          const target = document.querySelector(href);
          if (target) {
            target.scrollIntoView({
              behavior: 'smooth',
              block: 'start'
            });
          }
        });
      }
    });
  }
};

// Initialize theme when DOM is ready
document.addEventListener('DOMContentLoaded', function() {
  theme.cart.init();
  theme.search.init();
  theme.product.init();
  theme.navigation.init();
  theme.heroBanner.init();
  theme.featuredCollection.init();
  theme.richText.init();
});

// Export for global access
window.theme = theme;
