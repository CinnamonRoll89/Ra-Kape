/* ============================================
   RA KAPE — Main JavaScript
   SRS-compliant: Cart, Auth, Navigation, Orders
   ============================================ */

'use strict';

// ---- State Management ----
const State = {
  cart: JSON.parse(localStorage.getItem('rakape_cart') || '[]'),
  user: JSON.parse(localStorage.getItem('rakape_user') || 'null'),
  users: JSON.parse(localStorage.getItem('rakape_users') || '[]'),
  currentPage: 'home',

  saveCart() {
    localStorage.setItem('rakape_cart', JSON.stringify(this.cart));
    UI.updateCartCount();
  },

  saveUser() {
    localStorage.setItem('rakape_user', JSON.stringify(this.user));
  },

  saveUsers() {
    localStorage.setItem('rakape_users', JSON.stringify(this.users));
  }
};

// ---- Product Data (SRS: Menu Module - Coffee, Non-Coffee, Snacks) ----
const Products = {
  data: [
    // Coffee Category
    { id: 1, category: 'coffee', name: 'Classic Espresso', desc: 'Bold, concentrated shot pulled from premium single-origin beans.', price: 110, image: 'https://plus.unsplash.com/premium_photo-1669687924558-386bff1a0469?q=80&w=688&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', badge: 'Best Seller' },
    { id: 2, category: 'coffee', name: 'Caramel Macchiato', desc: 'Velvety steamed milk layered with vanilla syrup and rich espresso.', price: 165, image: 'https://dinnerthendessert.com/wp-content/uploads/2023/10/Caramel-Macchiato-10.jpg', badge: null },
    { id: 3, category: 'coffee', name: 'Cold Brew', desc: 'Steeped 18 hours for a smooth, low-acid flavor you can sip all day.', price: 175, image: 'https://images.unsplash.com/photo-1517701604599-bb29b565090c?w=800', badge: 'New' },
    { id: 4, category: 'coffee', name: 'Flat White', desc: 'Double ristretto with micro-foam milk, smooth and intense.', price: 150, image: 'https://images.unsplash.com/photo-1577968897966-3d4325b36b61?w=800', badge: null },
    { id: 5, category: 'coffee', name: 'Vietnamese Drip', desc: 'Traditional slow-drip coffee served over ice with condensed milk.', price: 140, image: 'https://crazycoffeecrave.com/wp-content/uploads/2023/08/vietnam-style-drip-coffee-with-condensed-milk-bottom-add-sweetness.jpg', badge: null },
    { id: 6, category: 'coffee', name: 'Café Latte', desc: 'Silky espresso with lightly steamed whole milk and a delicate froth.', price: 155, image: 'https://images.unsplash.com/photo-1541167760496-1628856ab772?w=800', badge: null },
    { id: 7, category: 'coffee', name: 'Iced Americano', desc: 'Two shots of espresso over ice, bold and refreshing.', price: 130, image: 'https://images.unsplash.com/photo-1680327284937-1e1cb66c3ac7?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', badge: null },
    { id: 8, category: 'coffee', name: 'Mocha Frappe', desc: 'Blended chocolate, espresso, ice, and whipped cream.', price: 185, image: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=800', badge: 'Popular' },

    // Non-Coffee Category
    { id: 9, category: 'non-coffee', name: 'Matcha Latte', desc: 'Ceremonial-grade matcha whisked with steamed oat milk.', price: 175, image: 'https://images.unsplash.com/photo-1536256263959-770b48d82b0a?w=800', badge: 'Vegan' },
    { id: 10, category: 'non-coffee', name: 'Strawberry Milk Tea', desc: 'Fresh strawberry puree blended with creamy milk tea and pearls.', price: 165, image: 'https://takestwoeggs.com/wp-content/uploads/2022/05/Strawberry-Milk-Tea-Takestwoeggs-Final-PHotography-sq.jpg', badge: 'Popular' },
    { id: 11, category: 'non-coffee', name: 'Mango Smoothie', desc: 'Real Carabao mangoes blended with yogurt and honey.', price: 155, image: 'https://lovingitvegan.com/wp-content/uploads/2016/10/Mango-Smoothie-2.jpg', badge: null },
    { id: 12, category: 'non-coffee', name: 'Taro Milk Tea', desc: 'Creamy taro root blended with milk tea and tapioca pearls.', price: 170, image: 'https://i.pinimg.com/736x/16/79/56/167956f684d7d00e0bbf7f28d1cf30ec.jpg', badge: 'New' },
    { id: 13, category: 'non-coffee', name: 'Lemonade Mint', desc: 'Fresh-squeezed lemonade with muddled garden mint and honey.', price: 130, image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?w=800', badge: null },
    { id: 14, category: 'non-coffee', name: 'Chocolate Milk', desc: 'Premium dark cocoa steamed with whole milk, pure comfort.', price: 140, image: 'https://images.unsplash.com/photo-1586195831800-24f14c992cea?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', badge: null },

    // Snacks Category
    { id: 15, category: 'snacks', name: 'Croffles', desc: 'Croissant waffles with butter and caramel drizzle — crispy outside, flaky inside.', price: 125, image: 'https://tse2.mm.bing.net/th/id/OIP.YY_BN5e2L0__za6ERiofkAHaHa?rs=1&pid=ImgDetMain&o=7&rm=3', badge: 'Fan Fave' },
    { id: 16, category: 'snacks', name: 'Ensaymada', desc: 'Soft buttery Filipino brioche topped with grated cheese and sugar.', price: 85, image: 'https://as1.ftcdn.net/v2/jpg/09/63/58/78/1000_F_963587807_X0N6BwZiPPXnwn4kr4UScqbU6PITrWOs.jpg', badge: null },
    { id: 17, category: 'snacks', name: 'Pandesal Sandwich', desc: 'Classic Filipino rolls filled with garlic butter and your choice of filling.', price: 95, image: 'https://assets.unileversolutions.com/v1/132209069.jpg', badge: 'Local' },
    { id: 18, category: 'snacks', name: 'Banana Bread Loaf', desc: 'Moist banana bread with walnuts, baked fresh daily.', price: 115, image: 'https://natashaskitchen.com/wp-content/uploads/2018/05/Banana-Bread-Recipe-6.jpg', badge: null },
    { id: 19, category: 'snacks', name: 'Cheese Danish', desc: 'Flaky pastry filled with sweetened cream cheese and fruit jam.', price: 110, image: 'https://littlesunnykitchen.com/wp-content/uploads/2023/04/Cheese-Danish-1.jpg', badge: null },
    { id: 20, category: 'snacks', name: 'Cookies & Cream Bar', desc: 'Brownie base with Oreo crust and white chocolate drizzle.', price: 105, image: 'https://krollskorner.com/wp-content/uploads/2021/10/OREOBARS_BLOG_12.jpg', badge: 'New' },
  ]
};

// ---- UI Helpers ----
const UI = {
  updateCartCount() {
    const count = State.cart.reduce((sum, i) => sum + i.qty, 0);
    document.querySelectorAll('.cart-count').forEach(el => {
      el.textContent = count;
      el.style.display = count > 0 ? 'flex' : 'none';
    });
  },

  toast(msg, type = 'default') {
    const container = document.getElementById('toastContainer');
    if (!container) return;
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    const icons = { default: '☕', success: '✅', error: '❌' };
    toast.innerHTML = `<span>${icons[type] || '☕'}</span><span>${msg}</span>`;
    container.appendChild(toast);
    setTimeout(() => {
      toast.style.animation = 'none';
      toast.style.opacity = '0';
      toast.style.transform = 'translateX(100%)';
      toast.style.transition = 'all 0.3s ease';
      setTimeout(() => toast.remove(), 300);
    }, 3000);
  },

  updateAuthNav() {
    const loginLink = document.getElementById('navLoginLink');
    const userMenu = document.getElementById('navUserMenu');
    const userName = document.getElementById('navUserName');
    if (State.user) {
      if (loginLink) loginLink.style.display = 'none';
      if (userMenu) { userMenu.style.display = 'flex'; }
      if (userName) userName.textContent = State.user.username;
    } else {
      if (loginLink) loginLink.style.display = '';
      if (userMenu) userMenu.style.display = 'none';
    }
  },

  formatPrice(n) {
    return `₱${n.toLocaleString('en-PH', { minimumFractionDigits: 0 })}`;
  }
};

// ---- Cart Module ----
const Cart = {
  selectedType: 'pickup',

  add(productId) {
    const product = Products.data.find(p => p.id === productId);
    if (!product) return;
    
    const existing = State.cart.find(i => i.id === productId);
    if (existing) {
      existing.qty++;
    } else {
      State.cart.push({
        id: productId,
        name: product.name,
        price: product.price,
        image: product.image,
        category: product.category,
        qty: 1
      });
    }
    State.saveCart();
    UI.toast(`${product.name} added to cart!`);
    Cart.renderCart();
  },

  remove(productId) {
    State.cart = State.cart.filter(i => i.id !== productId);
    State.saveCart();
    Cart.renderCart();
  },

  updateQty(productId, delta) {
    const item = State.cart.find(i => i.id === productId);
    if (!item) return;
    item.qty = Math.max(0, item.qty + delta);
    if (item.qty === 0) {
      Cart.remove(productId);
    } else {
      State.saveCart();
      Cart.renderCart();
    }
  },

  getSubtotal() {
    return State.cart.reduce((sum, i) => sum + (i.price * i.qty), 0);
  },

  getDeliveryFee(type) {
    return type === 'delivery' ? 50 : 0;
  },

  getTotal() {
    return Cart.getSubtotal() + Cart.getDeliveryFee(Cart.selectedType);
  },

  renderCart() {
    const emptyEl = document.getElementById('cartEmpty');
    const contentEl = document.getElementById('cartContent');
    const tbody = document.getElementById('cartTableBody');
    
    if (!emptyEl || !contentEl || !tbody) return;

    if (State.cart.length === 0) {
      emptyEl.classList.remove('hidden');
      contentEl.classList.add('hidden');
      return;
    }

    emptyEl.classList.add('hidden');
    contentEl.classList.remove('hidden');

    tbody.innerHTML = State.cart.map(item => `
      <tr>
        <td>
          <div class="cart-item-info">
            <div class="cart-item-thumb">
                <img src="${item.image}"
                     alt="${item.name}">
            </div>
            <div>
              <div class="cart-item-name">${item.name}</div>
              <div class="cart-item-cat">${item.category.replace('-', ' ')}</div>
            </div>
          </div>
        </td>
        <td>${UI.formatPrice(item.price)}</td>
        <td>
          <div class="qty-control">
            <button class="qty-btn" onclick="Cart.updateQty(${item.id}, -1)">-</button>
            <span class="qty-val">${item.qty}</span>
            <button class="qty-btn" onclick="Cart.updateQty(${item.id}, 1)">+</button>
          </div>
        </td>
        <td style="font-weight:600;color:var(--espresso);">${UI.formatPrice(item.price * item.qty)}</td>
        <td>
          <button class="btn-delete" onclick="Cart.remove(${item.id})" aria-label="Remove item">❌</button>
        </td>
      </tr>
    `).join('');

    Cart.updateSummary();
  },

  setType(type) {
    Cart.selectedType = type;
    document.querySelectorAll('.order-type-btn').forEach(b => {
      b.classList.toggle('active', b.dataset.type === type);
    });
    Cart.updateSummary();
  },

  updateSummary() {
    const sub = Cart.getSubtotal();
    const del = Cart.getDeliveryFee(Cart.selectedType);
    const tot = sub + del;

    const subEl = document.getElementById('summarySubtotal');
    const delEl = document.getElementById('summaryDelivery');
    const totEl = document.getElementById('summaryTotal');
    const delRow = document.getElementById('deliveryRow');

    if (subEl) subEl.textContent = UI.formatPrice(sub);
    if (delEl) delEl.textContent = UI.formatPrice(del);
    if (totEl) totEl.textContent = UI.formatPrice(tot);
    if (delRow) delRow.style.display = Cart.selectedType === 'delivery' ? 'flex' : 'none';
  },

  checkout() {
    if (State.cart.length === 0) {
      UI.toast('Your cart is empty.', 'error');
      return;
    }
    if (!State.user) {
      UI.toast('Please log in to place an order.', 'error');
      setTimeout(() => Pages.show('login'), 1200);
      return;
    }
    const orderId = 'RK-' + Date.now().toString().slice(-6);
    const order = {
      id: orderId,
      items: [...State.cart],
      total: Cart.getTotal(),
      type: Cart.selectedType,
      status: 'Pending',
      date: new Date().toLocaleDateString('en-PH', { month: 'short', day: 'numeric', year: 'numeric' }),
      customer: State.user.username
    };

    const orders = JSON.parse(localStorage.getItem('rakape_orders') || '[]');
    orders.unshift(order);
    localStorage.setItem('rakape_orders', JSON.stringify(orders));

    State.cart = [];
    State.saveCart();
    Cart.renderCart();
    UI.toast(`Order #${orderId} placed! Thank you, ${State.user.username}! 🎉`, 'success');
    setTimeout(() => Pages.show('home'), 2000);
  }
};

// ---- Auth Module ----
const Auth = {
  login(username, password) {
    if (!username || !password) return false;
    const users = State.users;
    const user = users.find(u => u.username.toLowerCase() === username.toLowerCase() && u.password === password);
    if (user) {
      State.user = user;
      State.saveUser();
      UI.updateAuthNav();
      return true;
    }
    return false;
  },

  register(username, email, password, needsDelivery, address) {
    if (!username || !email || !password) return 'Please fill in all required fields.';
    if (username.length < 3) return 'Username must be at least 3 characters.';
    if (password.length < 4) return 'Password must be at least 4 characters.';
    if (needsDelivery && !address.trim()) return 'Please provide a delivery address.';

    const exists = State.users.some(u => u.username.toLowerCase() === username.toLowerCase());
    if (exists) return 'Username is already taken.';

    const newUser = { username, email, password, needsDelivery, address };
    State.users.push(newUser);
    State.saveUsers();
    State.user = newUser;
    State.saveUser();
    UI.updateAuthNav();
    return true;
  },

  logout() {
    State.user = null;
    State.saveUser();
    UI.updateAuthNav();
    UI.toast('Logged out successfully.');
    Pages.show('home');
  }
};

// ---- Menu Module ----
const Menu = {
  activeCategory: 'all',

  init() {
    Menu.renderFeatured();
    Menu.renderMenu();
  },

  renderFeatured() {
    const container = document.getElementById('featuredProducts');
    if (!container) return;
    const featured = Products.data.filter(p => p.badge !== null).slice(0, 4);
    
    container.innerHTML = featured.map(p => `
      <div class="product-card fade-in">
        <div class="product-img-wrap">
            <img src="${p.image}"
                 alt="${p.name}"
                 loading="lazy">
          ${p.badge ? `<span class="product-badge">${p.badge}</span>` : ''}
        </div>
        <div class="product-info">
          <div class="product-category">${p.category.replace('-', ' ')}</div>
          <div class="product-name">${p.name}</div>
          <div class="product-desc">${p.desc}</div>
          <div class="product-footer">
            <div class="product-price">${UI.formatPrice(p.price)} <span>/ item</span></div>
            <button class="btn btn-primary btn-sm" onclick="Cart.add(${p.id})"> + Add </button>
          </div>
        </div>
      </div>
    `).join('');
  },

  renderMenu() {
    const container = document.getElementById('productsGrid');
    if (!container) return;
    const category = Menu.activeCategory;
    const filtered = category === 'all' ? Products.data : Products.data.filter(p => p.category === category);

    container.innerHTML = filtered.map(p => `
      <div class="product-card fade-in">
        <div class="product-img-wrap">
            <img src="${p.image}"
                 alt="${p.name}"
                 loading="lazy">
          ${p.badge ? `<span class="product-badge">${p.badge}</span>` : ''}
        </div>
        <div class="product-info">
          <div class="product-category">${p.category.replace('-', ' ')}</div>
          <div class="product-name">${p.name}</div>
          <div class="product-desc">${p.desc}</div>
          <div class="product-footer">
            <div class="product-price">${UI.formatPrice(p.price)} <span>/ item</span></div>
            <button class="btn btn-primary btn-sm" onclick="Cart.add(${p.id})"> + Add </button>
          </div>
        </div>
      </div>
    `).join('');

    setTimeout(() => {
      container.querySelectorAll('.fade-in').forEach((el, i) => {
        setTimeout(() => el.classList.add('visible'), i * 60);
      });
    }, 50);
  },

  setCategory(cat) {
    Menu.activeCategory = cat;
    document.querySelectorAll('.tab-btn').forEach(b => {
      b.classList.toggle('active', b.dataset.cat === cat);
    });
    Menu.renderMenu();
  }
};

// ---- Interactive Components & Scroll Animation Observer ----
const NavbarInit = () => {
  const nav = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 20) {
      nav.classList.add('scrolled');
    } else {
      nav.classList.remove('scrolled');
    }
    const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = (window.scrollY / (totalHeight || 1)) * 100;
    const progressEl = document.getElementById('scrollProgress');
    if (progressEl) progressEl.style.width = `${progress}%`;
  });
};

const ObserverInit = () => {
  const options = { threshold: 0.1, rootMargin: '0px 0px -50px 0px' };
  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, options);

  document.querySelectorAll('.fade-in, .stagger').forEach(el => observer.observe(el));
};

const MobileNavInit = () => {
  const burger = document.getElementById('hamburger');
  const mobileNav = document.getElementById('mobileNav');
  if (!burger || !mobileNav) return;

  burger.addEventListener('click', () => {
    burger.classList.toggle('open');
    mobileNav.classList.toggle('open');
  });

  mobileNav.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      burger.classList.remove('open');
      mobileNav.classList.remove('open');
    });
  });
};

// ---- Form Handlers ----
const FormHandlers = {
  initLogin() {
    const form = document.getElementById('loginForm');
    if (!form) return;
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const userVal = document.getElementById('loginUser').value.trim();
      const passVal = document.getElementById('loginPass').value;
      const errorEl = document.getElementById('loginError');

      errorEl.style.display = 'none';
      if (Auth.login(userVal, passVal)) {
        UI.toast(`Welcome back, ${State.user.username}! ☕`, 'success');
        form.reset();
        setTimeout(() => Pages.show('home'), 1000);
      } else {
        errorEl.textContent = 'Invalid username or password.';
        errorEl.style.display = 'block';
      }
    });
  },

  initRegister() {
    const form = document.getElementById('registerForm');
    if (!form) return;

    // Toggle address field visibility based on the checkbox
    const deliveryOpt = document.getElementById('regDeliveryOpt');
    const addressGroup = document.getElementById('regAddressGroup');
    if (deliveryOpt && addressGroup) {
      deliveryOpt.addEventListener('change', (e) => {
        addressGroup.style.display = e.target.checked ? 'block' : 'none';
      });
    }

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const userVal = document.getElementById('regUser').value.trim();
      const emailVal = document.getElementById('regEmail').value.trim();
      const passVal = document.getElementById('regPass').value;
      const needsDelivery = document.getElementById('regDeliveryOpt').checked;
      const addressVal = document.getElementById('regAddress').value.trim();
      const errorEl = document.getElementById('registerError');

      errorEl.style.display = 'none';
      const result = Auth.register(userVal, emailVal, passVal, needsDelivery, addressVal);
      
      if (result === true) {
        UI.toast('Account registered and logged in successfully! 🎉', 'success');
        form.reset();
        if(addressGroup) addressGroup.style.display = 'none';
        setTimeout(() => Pages.show('home'), 1000);
      } else {
        errorEl.textContent = result;
        errorEl.style.display = 'block';
      }
    });
  },

  initContact() {
    const form = document.getElementById('contactForm');
    if (!form) return;
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      UI.toast('Message sent! We\'ll get back to you soon. ☕', 'success');
      form.reset();
    });
  }
};

// ---- Password Toggle ----
const PasswordToggleInit = () => {
  document.querySelectorAll('.toggle-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const input = btn.previousElementSibling;
      if (input && input.type === 'password') {
        input.type = 'text';
        btn.textContent = '🙈';
      } else if (input) {
        input.type = 'password';
        btn.textContent = '👁';
      }
    });
  });
};

// ---- Hash-based routing ----
const RouterInit = () => {
  const hash = window.location.hash.replace('#', '') || 'home';
  const validPages = ['home', 'menu', 'cart', 'about', 'contact', 'login', 'register'];
  
  if (validPages.includes(hash)) {
    // If deep linked directly to one of the sections on page load
    setTimeout(() => {
      Pages.show(hash);
    }, 300);
  }

  window.addEventListener('popstate', () => {
    const h = window.location.hash.replace('#', '') || 'home';
    if (validPages.includes(h)) {
      Pages.show(h);
    }
  });
};

// ---- Replacement Pages Object with Smooth Scroller ----
const Pages = {
    show(page) {
        const section = document.getElementById("page-" + page);

        if (section) {
            section.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
        }
    }
};

// ---- Init on DOM ready ----
document.addEventListener('DOMContentLoaded', () => {
  NavbarInit();
  MobileNavInit();
  ObserverInit();
  FormHandlers.initLogin();
  FormHandlers.initRegister();
  FormHandlers.initContact();
  PasswordToggleInit();
  
  UI.updateAuthNav();
  UI.updateCartCount();
  Menu.init();
  Cart.renderCart();
  
  RouterInit();
});