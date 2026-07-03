/* ===== SCREEN NAVIGATION ===== */
function showScreen(id) {
  document.querySelectorAll('.screen').forEach(s => s.style.display = 'none');
  var target = document.getElementById(id);
  if (target) target.style.display = 'block';
  window.scrollTo(0, 0);
}

function scrollTo2(id) {
  var el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: 'smooth' });
}

function toggleMobile() {
  document.getElementById('mobileMenu').classList.toggle('active');
}

/* ===== PRODUCT DATA (No Rice) ===== */
function getProducts() {
  var stored = localStorage.getItem('ph_products');
  if (stored) return JSON.parse(stored);
  var defaults = [
    { id:'p1', name:'Meat Lovers', category:'pizza', price:85000, emoji:'\u{1F355}' },
    { id:'p2', name:'Super Supreme', category:'pizza', price:92000, emoji:'\u{1F355}' },
    { id:'p3', name:'Chicken BBQ', category:'pizza', price:78000, emoji:'\u{1F355}' },
    { id:'p4', name:'Pepperoni Classic', category:'pizza', price:75000, emoji:'\u{1F355}' },
    { id:'p5', name:'Hawaiian', category:'pizza', price:72000, emoji:'\u{1F355}' },
    { id:'p6', name:'Tuna & Corn', category:'pizza', price:68000, emoji:'\u{1F355}' },
    { id:'p7', name:'Spicy Chicken Fire', category:'pizza', price:82000, emoji:'\u{1F355}' },
    { id:'p8', name:'Veggie Delight', category:'pizza', price:65000, emoji:'\u{1F355}' },
    { id:'pa1', name:'Spaghetti Bolognese', category:'pasta', price:45000, emoji:'\u{1F35D}' },
    { id:'pa2', name:'Fettuccine Carbonara', category:'pasta', price:48000, emoji:'\u{1F35D}' },
    { id:'c1', name:'Chicken Wings (6 pcs)', category:'chicken', price:42000, emoji:'\u{1F357}' },
    { id:'c2', name:'Chicken Strips', category:'chicken', price:38000, emoji:'\u{1F357}' },
    { id:'s1', name:'Garlic Bread', category:'snack', price:25000, emoji:'\u{1F9C4}' },
    { id:'s2', name:'Cheese Sticks', category:'snack', price:28000, emoji:'\u{1F9C0}' },
    { id:'s3', name:'Potato Wedges', category:'snack', price:22000, emoji:'\u{1F954}' },
    { id:'d1', name:'Coca-Cola', category:'drinks', price:15000, emoji:'\u{1F964}' },
    { id:'d2', name:'Fresh Orange Juice', category:'drinks', price:22000, emoji:'\u{1F9C3}' },
    { id:'de1', name:'Lava Cake', category:'dessert', price:28000, emoji:'\u{1F370}' },
    { id:'de2', name:'Ice Cream Sundae', category:'dessert', price:20000, emoji:'\u{1F368}' }
  ];
  localStorage.setItem('ph_products', JSON.stringify(defaults));
  return defaults;
}

function formatPrice(n) {
  return 'Rp ' + n.toLocaleString('id-ID');
}

/* ===== CUSTOMER LOGIN / LOGOUT ===== */
var currentUser = null;
var cart = [];

function getRegisteredCustomers() {
  var data = localStorage.getItem('ph_customers');
  return data ? JSON.parse(data) : [];
}

function toggleCustForm(mode) {
  if (mode === 'register') {
    document.getElementById('custLoginForm').style.display = 'none';
    document.getElementById('custRegisterForm').style.display = 'block';
    document.getElementById('custLoginError').style.display = 'none';
  } else {
    document.getElementById('custLoginForm').style.display = 'block';
    document.getElementById('custRegisterForm').style.display = 'none';
    document.getElementById('custRegError').style.display = 'none';
  }
}

function customerRegister() {
  var name = document.getElementById('custRegName').value.trim();
  var phone = document.getElementById('custRegPhone').value.trim();
  var pass = document.getElementById('custRegPass').value;
  var errEl = document.getElementById('custRegError');
  if (!name || !phone || !pass) {
    errEl.textContent = 'Semua field harus diisi!';
    errEl.style.display = 'block';
    return;
  }
  if (pass.length < 6) {
    errEl.textContent = 'Password minimal 6 karakter!';
    errEl.style.display = 'block';
    return;
  }
  var customers = getRegisteredCustomers();
  var exists = customers.find(function(c) { return c.phone === phone; });
  if (exists) {
    errEl.textContent = 'Nomor HP sudah terdaftar!';
    errEl.style.display = 'block';
    return;
  }
  customers.push({ name: name, phone: phone, password: pass });
  localStorage.setItem('ph_customers', JSON.stringify(customers));
  errEl.style.display = 'none';
  alert('Akun berhasil dibuat! Silakan login.');
  toggleCustForm('login');
  document.getElementById('custLoginPhone').value = phone;
}

function customerLogin() {
  var phone = document.getElementById('custLoginPhone').value.trim();
  var pass = document.getElementById('custLoginPass').value;
  var errEl = document.getElementById('custLoginError');
  if (!phone || !pass) {
    errEl.textContent = 'Isi nomor HP dan password!';
    errEl.style.display = 'block';
    return;
  }
  var customers = getRegisteredCustomers();
  var found = customers.find(function(c) { return c.phone === phone && c.password === pass; });
  if (!found) {
    errEl.textContent = 'Nomor HP atau password salah!';
    errEl.style.display = 'block';
    return;
  }
  errEl.style.display = 'none';
  currentUser = { name: found.name, phone: found.phone };
  localStorage.setItem('ph_customer', JSON.stringify(currentUser));
  document.getElementById('navUserName').textContent = '\u{1F464} ' + found.name;
  showScreen('screenCustomer');
  renderProducts(getProducts());
}

function customerLogout() {
  localStorage.removeItem('ph_customer');
  currentUser = null;
  cart = [];
  document.getElementById('custLoginPhone').value = '';
  document.getElementById('custLoginPass').value = '';
  document.getElementById('custLoginError').style.display = 'none';
  showScreen('screenCustomerLogin');
}

/* ===== ADMIN LOGIN / LOGOUT ===== */
var ADMIN_EMAIL = 'admin@pizzahut.co.id';
var ADMIN_PASS = 'admin123';

function adminLogin() {
  var email = document.getElementById('adminLoginEmail').value.trim();
  var pass = document.getElementById('adminLoginPass').value;
  var errEl = document.getElementById('adminLoginError');
  if (email === ADMIN_EMAIL && pass === ADMIN_PASS) {
    errEl.style.display = 'none';
    showScreen('screenAdmin');
    adminNav('dashboard', document.querySelector('.admin-nav-item[data-page="dashboard"]'));
  } else {
    errEl.style.display = 'block';
  }
}

function adminLogout() {
  document.getElementById('adminLoginEmail').value = '';
  document.getElementById('adminLoginPass').value = '';
  document.getElementById('adminLoginError').style.display = 'none';
  showScreen('screenCustomerLogin');
}

function adminBackToStore() {
  if (currentUser) { showScreen('screenCustomer'); }
  else { showScreen('screenCustomerLogin'); }
}

/* ===== CUSTOMER: RENDER PRODUCTS ===== */
function renderProducts(list) {
  var grid = document.getElementById('productsGrid');
  if (!grid) return;
  grid.innerHTML = list.map(function(p) {
    return '<div class="product-card">' +
      '<div class="product-card-image">' + p.emoji + '</div>' +
      '<div class="product-card-body">' +
        '<h3>' + p.name + '</h3>' +
        '<p class="desc">' + p.category.charAt(0).toUpperCase() + p.category.slice(1) + '</p>' +
        '<div class="product-card-footer">' +
          '<span class="product-price">' + formatPrice(p.price) + '</span>' +
          '<button class="btn-add-cart" onclick="addToCart(\'' + p.id + '\')">\u{1F6D2} Tambah</button>' +
        '</div></div></div>';
  }).join('');
}

function filterCat(cat, el) {
  document.querySelectorAll('.category-card').forEach(function(c) { c.classList.remove('active'); });
  if (el) el.classList.add('active');
  var products = getProducts();
  if (cat === 'all') { renderProducts(products); return; }
  renderProducts(products.filter(function(p) { return p.category === cat; }));
  scrollTo2('menu');
}

/* ===== CUSTOMER: CART ===== */
function addToCart(id) {
  var products = getProducts();
  var product = products.find(function(p) { return p.id === id; });
  if (!product) return;
  var existing = cart.find(function(c) { return c.id === id; });
  if (existing) { existing.qty++; } else { cart.push(Object.assign({}, product, { qty: 1 })); }
  updateCartBadge();
  openCart();
}

function removeFromCart(id) {
  cart = cart.filter(function(c) { return c.id !== id; });
  updateCartBadge();
  renderCart();
}

function updateQty(id, delta) {
  var item = cart.find(function(c) { return c.id === id; });
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) { removeFromCart(id); return; }
  renderCart();
  updateCartBadge();
}

function updateCartBadge() {
  var total = cart.reduce(function(s, c) { return s + c.qty; }, 0);
  var el = document.getElementById('cartCount');
  if (el) el.textContent = total;
}

function getCartTotal() {
  return cart.reduce(function(s, c) { return s + (c.price * c.qty); }, 0);
}

function openCart() {
  document.getElementById('cartOverlay').classList.add('active');
  renderCart();
}

function closeCart() {
  document.getElementById('cartOverlay').classList.remove('active');
}

function renderCart() {
  var container = document.getElementById('cartItems');
  var footer = document.getElementById('cartFooter');
  if (cart.length === 0) {
    container.innerHTML = '<div style="text-align:center;padding:40px 0;color:var(--gray-400);"><div style="font-size:3rem;margin-bottom:12px;">\u{1F6D2}</div><p>Keranjang masih kosong</p></div>';
    footer.innerHTML = '';
    return;
  }
  var html = '';
  cart.forEach(function(item) {
    html += '<div class="cart-item">' +
      '<div class="cart-item-emoji">' + item.emoji + '</div>' +
      '<div class="cart-item-info">' +
        '<div class="cart-item-top"><strong>' + item.name + '</strong><button onclick="removeFromCart(\'' + item.id + '\')">&times;</button></div>' +
        '<div class="cart-item-price">' + formatPrice(item.price) + '</div>' +
        '<div class="cart-item-qty">' +
          '<button onclick="updateQty(\'' + item.id + '\',-1)">-</button>' +
          '<span>' + item.qty + '</span>' +
          '<button onclick="updateQty(\'' + item.id + '\',1)">+</button>' +
        '</div></div></div>';
  });
  container.innerHTML = html;
  footer.innerHTML = '<div class="cart-total-row"><span>Total</span><strong>' + formatPrice(getCartTotal()) + '</strong></div>' +
    '<button class="btn-checkout" onclick="openCheckout()">Checkout \u2192</button>';
}

/* ===== CUSTOMER: CHECKOUT ===== */
var paymentVerified = false;

function openCheckout() {
  closeCart();
  paymentVerified = false;
  var body = document.getElementById('checkoutBody');
  var itemsHtml = cart.map(function(c) {
    return '<div class="checkout-item"><span>' + c.emoji + ' ' + c.name + ' x' + c.qty + '</span><strong>' + formatPrice(c.price * c.qty) + '</strong></div>';
  }).join('');
  body.innerHTML =
    '<div class="checkout-items">' + itemsHtml + '</div>' +
    '<div class="checkout-total"><span>Total Bayar</span><strong>' + formatPrice(getCartTotal()) + '</strong></div>' +
    '<div class="checkout-payment"><h4>Pilih Pembayaran</h4>' +
      '<label class="payment-option"><input type="radio" name="payMethod" value="QRIS" checked onchange="updatePayUI()"><span>\u{1F4F1} QRIS</span></label>' +
      '<label class="payment-option"><input type="radio" name="payMethod" value="DANA" onchange="updatePayUI()"><span>\u{1F499} DANA</span></label>' +
      '<label class="payment-option"><input type="radio" name="payMethod" value="GoPay" onchange="updatePayUI()"><span>\u{1F49A} GoPay</span></label>' +
    '</div>' +
    '<div id="paymentStepArea"></div>' +
    '<button class="btn-admin-login" style="width:100%;margin-top:16px;" id="btnPayNow" onclick="processPayment()">Lanjutkan Pembayaran</button>';
  document.getElementById('checkoutModal').classList.add('active');
  updatePayUI();
}

function generateQRCode() {
  var size = 12;
  var pattern = [];
  for (var r = 0; r < size; r++) {
    pattern[r] = [];
    for (var c = 0; c < size; c++) {
      // Corner patterns (QR-like)
      if ((r < 3 && c < 3) || (r < 3 && c >= size-3) || (r >= size-3 && c < 3)) {
        pattern[r][c] = 1;
      } else if ((r < 4 && c < 4) || (r < 4 && c >= size-4) || (r >= size-4 && c < 4)) {
        pattern[r][c] = (r === 0 || r === 3 || c === 0 || c === 3 || c === size-1 || c === size-4) ? 1 : 0;
      } else {
        pattern[r][c] = Math.random() > 0.5 ? 1 : 0;
      }
    }
  }
  var svg = '<svg class="qr-code-svg" viewBox="0 0 ' + size + ' ' + size + '" xmlns="http://www.w3.org/2000/svg">';
  for (var r = 0; r < size; r++) {
    for (var c = 0; c < size; c++) {
      if (pattern[r][c]) {
        svg += '<rect x="' + c + '" y="' + r + '" width="1" height="1" fill="#1A1A1A"/>';
      }
    }
  }
  svg += '</svg>';
  return svg;
}

function updatePayUI() {
  var method = document.querySelector('input[name="payMethod"]:checked').value;
  var area = document.getElementById('paymentStepArea');
  var btn = document.getElementById('btnPayNow');
  paymentVerified = false;
  if (method === 'QRIS') {
    area.innerHTML =
      '<div style="text-align:center;margin-top:16px;">' +
        '<p style="font-weight:600;margin-bottom:4px;">Scan QR Code untuk membayar</p>' +
        '<p style="color:var(--gray-500);font-size:.85rem;margin-bottom:12px;">Buka aplikasi e-wallet dan scan QR ini</p>' +
        '<div class="qr-code-box">' + generateQRCode() + '</div>' +
        '<p class="qr-scan-status pending" id="qrScanStatus">\u{23F3} Menunggu scan...</p>' +
        '<button class="btn-scan-qr" id="btnScanQR" onclick="simulateScanQR()">\u{1F4F1} Simulasi Scan QR</button>' +
      '</div>';
    btn.textContent = 'Konfirmasi Pembayaran';
    btn.disabled = true;
    btn.style.background = 'var(--gray-400)';
  } else {
    var walletName = method;
    var icon = method === 'DANA' ? '\u{1F499}' : '\u{1F49A}';
    area.innerHTML =
      '<div class="ewallet-phone-box">' +
        '<div style="font-size:2rem;margin-bottom:8px;">' + icon + '</div>' +
        '<label>Tautkan Nomor ' + walletName + '</label>' +
        '<p style="color:var(--gray-500);font-size:.8rem;margin-bottom:12px;">Masukkan nomor HP terdaftar di ' + walletName + '</p>' +
        '<input type="tel" id="ewalletPhone" placeholder="08xxxxxxxxxx">' +
        '<button class="btn-link-phone" onclick="linkEwalletPhone(\'' + method + '\')">Tautkan Nomor</button>' +
        '<div id="phoneLinkedStatus"></div>' +
      '</div>';
    btn.textContent = 'Bayar Sekarang';
    btn.disabled = true;
    btn.style.background = 'var(--gray-400)';
  }
}

function simulateScanQR() {
  var btn = document.getElementById('btnScanQR');
  var status = document.getElementById('qrScanStatus');
  btn.disabled = true;
  btn.textContent = 'Memproses...';
  setTimeout(function() {
    status.className = 'qr-scan-status scanned';
    status.textContent = '\u2705 QR Berhasil di-scan!';
    btn.textContent = '\u2705 Scan Berhasil';
    btn.style.background = 'var(--green)';
    paymentVerified = true;
    var payBtn = document.getElementById('btnPayNow');
    payBtn.disabled = false;
    payBtn.style.background = '#0F172A';
  }, 1500);
}

function linkEwalletPhone(method) {
  var phone = document.getElementById('ewalletPhone').value.trim();
  var statusEl = document.getElementById('phoneLinkedStatus');
  if (!phone || phone.length < 10) {
    statusEl.innerHTML = '<p style="color:var(--red);font-size:.85rem;margin-top:8px;">Masukkan nomor HP yang valid!</p>';
    return;
  }
  statusEl.innerHTML = '<p style="color:var(--gray-500);font-size:.85rem;margin-top:8px;">Menghubungkan ke ' + method + '...</p>';
  setTimeout(function() {
    statusEl.innerHTML = '<p class="phone-linked">\u2705 Nomor ' + phone + ' berhasil ditautkan ke ' + method + '</p>';
    paymentVerified = true;
    var payBtn = document.getElementById('btnPayNow');
    payBtn.disabled = false;
    payBtn.style.background = '#0F172A';
  }, 1200);
}

function processPayment() {
  if (!paymentVerified) return;
  submitOrder();
}

function closeCheckout() {
  document.getElementById('checkoutModal').classList.remove('active');
}

function submitOrder() {
  var payMethod = document.querySelector('input[name="payMethod"]:checked').value;
  var orderId = 'PH-' + Math.random().toString(36).substr(2, 6).toUpperCase();
  var order = {
    id: orderId,
    name: currentUser.name,
    phone: currentUser.phone,
    payment: payMethod,
    items: cart.map(function(c) { return { name: c.name, qty: c.qty, price: c.price }; }),
    total: getCartTotal(),
    status: 'Menunggu Pembayaran',
    time: new Date().toLocaleString('id-ID')
  };
  var orders = JSON.parse(localStorage.getItem('ph_orders') || '[]');
  orders.unshift(order);
  localStorage.setItem('ph_orders', JSON.stringify(orders));
  closeCheckout();
  showPaymentSuccess(order);
  cart = [];
  updateCartBadge();
}

function showPaymentSuccess(order) {
  var el = document.getElementById('paymentDetails');
  el.innerHTML =
    '<div class="payment-success-icon">\u2714</div>' +
    '<h3 style="margin:16px 0 8px;text-align:center;">Pesanan Berhasil!</h3>' +
    '<p style="color:var(--gray-500);margin-bottom:20px;text-align:center;">Simpan Order ID untuk melacak pesanan</p>' +
    '<div class="payment-detail-box">' +
      '<div class="payment-detail-row"><span>Order ID</span><strong>' + order.id + '</strong></div>' +
      '<div class="payment-detail-row"><span>Nama</span><strong>' + order.name + '</strong></div>' +
      '<div class="payment-detail-row"><span>Pembayaran</span><strong>' + order.payment + '</strong></div>' +
      '<div class="payment-detail-row"><span>Waktu</span><strong>' + order.time + '</strong></div>' +
      order.items.map(function(i) { return '<div class="payment-detail-row"><span>' + i.name + ' x' + i.qty + '</span><strong>' + formatPrice(i.price * i.qty) + '</strong></div>'; }).join('') +
      '<div class="payment-detail-row payment-detail-total"><span>Total Bayar</span><strong>' + formatPrice(order.total) + '</strong></div>' +
    '</div>' +
    '<button class="btn-cust-login" style="width:100%;margin-top:20px;" onclick="closePaymentAndTrack(\'' + order.id + '\')">Lacak Pesanan</button>';
  document.getElementById('paymentModal').classList.add('active');
}

function closePaymentAndTrack(orderId) {
  document.getElementById('paymentModal').classList.remove('active');
  document.getElementById('trackOrderId').value = orderId;
  document.getElementById('trackPhone').value = currentUser.phone;
  scrollTo2('lacak');
  trackOrder();
}

/* ===== CUSTOMER: TRACK ORDER ===== */
function trackOrder() {
  var orderId = document.getElementById('trackOrderId').value.trim();
  var phone = document.getElementById('trackPhone').value.trim();
  var result = document.getElementById('trackResult');
  if (!orderId || !phone) { result.innerHTML = '<p style="color:var(--red);">Isi Order ID dan Nomor HP!</p>'; return; }
  var orders = JSON.parse(localStorage.getItem('ph_orders') || '[]');
  var order = orders.find(function(o) { return o.id === orderId && o.phone === phone; });
  if (!order) {
    result.innerHTML = '<div class="track-not-found">Pesanan tidak ditemukan.</div>';
    return;
  }
  var steps = ['Menunggu Pembayaran', 'Dikonfirmasi', 'Sedang Disiapkan', 'Dikirim', 'Selesai'];
  var currentIdx = steps.indexOf(order.status);
  var timelineHtml = steps.map(function(s, i) {
    var cls = i <= currentIdx ? 'track-step-done' : 'track-step-pending';
    return '<div class="track-step ' + cls + '"><div class="track-step-dot"></div><div class="track-step-label">' + s + '</div></div>';
  }).join('');
  result.innerHTML =
    '<div class="track-result-box">' +
      '<div class="track-result-header"><span>\u2714 Pesanan Ditemukan</span></div>' +
      '<div class="track-result-info">' +
        '<div><strong>Order ID:</strong> ' + order.id + '</div>' +
        '<div><strong>Pembayaran:</strong> ' + order.payment + '</div>' +
        '<div><strong>Total:</strong> ' + formatPrice(order.total) + '</div>' +
        '<div><strong>Waktu:</strong> ' + order.time + '</div>' +
      '</div>' +
      '<div class="track-timeline">' + timelineHtml + '</div>' +
    '</div>';
}

function updateOrderStatus(orderId) {
  var selectEl = document.getElementById('adminStatus_' + orderId);
  if (!selectEl) return;
  var newStatus = selectEl.value;
  var orders = JSON.parse(localStorage.getItem('ph_orders') || '[]');
  var order = orders.find(function(o) { return o.id === orderId; });
  if (order) {
    order.status = newStatus;
    localStorage.setItem('ph_orders', JSON.stringify(orders));
    renderAdminOrders();
  }
}

/* ===== ADMIN: NAVIGATION ===== */
function adminNav(page, el) {
  document.querySelectorAll('.admin-nav-item').forEach(function(n) { n.classList.remove('active'); });
  if (el) el.classList.add('active');
  var titles = { dashboard: 'Dashboard', products: 'Kelola Menu', orders: 'Pesanan Masuk' };
  document.getElementById('adminPageTitle').textContent = titles[page] || 'Dashboard';
  if (page === 'dashboard') renderAdminDashboard();
  else if (page === 'products') renderAdminProducts();
  else if (page === 'orders') renderAdminOrders();
}

function renderAdminDashboard() {
  var products = getProducts();
  var orders = JSON.parse(localStorage.getItem('ph_orders') || '[]');
  var totalRevenue = orders.reduce(function(s, o) { return s + o.total; }, 0);
  var content = document.getElementById('adminContent');
  content.innerHTML =
    '<div class="admin-stats-grid">' +
      '<div class="admin-stat-card"><div class="admin-stat-label">Total Produk</div><div class="admin-stat-value">' + products.length + '</div></div>' +
      '<div class="admin-stat-card"><div class="admin-stat-label">Total Pesanan</div><div class="admin-stat-value">' + orders.length + '</div></div>' +
      '<div class="admin-stat-card"><div class="admin-stat-label">Total Pendapatan</div><div class="admin-stat-value">' + formatPrice(totalRevenue) + '</div></div>' +
      '<div class="admin-stat-card"><div class="admin-stat-label">Pesanan Pending</div><div class="admin-stat-value">' + orders.filter(function(o) { return o.status === 'Menunggu Pembayaran'; }).length + '</div></div>' +
    '</div>' +
    '<div class="admin-section"><h3>Pesanan Terbaru</h3>' +
      (orders.length === 0 ? '<p style="color:var(--gray-400);">Belum ada pesanan.</p>' :
        '<table class="admin-table"><thead><tr><th>Order ID</th><th>Pelanggan</th><th>Pembayaran</th><th>Total</th><th>Status</th></tr></thead><tbody>' +
        orders.slice(0, 5).map(function(o) {
          return '<tr><td><strong>' + o.id + '</strong></td><td>' + o.name + '</td><td>' + o.payment + '</td><td>' + formatPrice(o.total) + '</td><td><span class="status-badge ' + getStatusClass(o.status) + '">' + o.status + '</span></td></tr>';
        }).join('') +
        '</tbody></table>') +
    '</div>';
}

function renderAdminProducts() {
  var products = getProducts();
  var content = document.getElementById('adminContent');
  content.innerHTML =
    '<div class="admin-section-header"><p>' + products.length + ' produk terdaftar</p><button class="btn-add-menu" onclick="openAddProduct()">+ Tambah Menu</button></div>' +
    '<table class="admin-table"><thead><tr><th>Produk</th><th>Kategori</th><th>Harga</th><th>Aksi</th></tr></thead><tbody>' +
    products.map(function(p) {
      return '<tr>' +
        '<td><div class="product-cell"><span class="product-emoji">' + p.emoji + '</span><strong>' + p.name + '</strong></div></td>' +
        '<td>' + p.category.charAt(0).toUpperCase() + p.category.slice(1) + '</td>' +
        '<td>' + formatPrice(p.price) + '</td>' +
        '<td><div class="action-btns"><button class="btn-icon btn-edit" onclick="openEditProduct(\'' + p.id + '\')">\u270F\uFE0F</button><button class="btn-icon btn-delete" onclick="deleteProduct(\'' + p.id + '\')">\u{1F5D1}\uFE0F</button></div></td>' +
      '</tr>';
    }).join('') +
    '</tbody></table>';
}

function renderAdminOrders() {
  var orders = JSON.parse(localStorage.getItem('ph_orders') || '[]');
  var content = document.getElementById('adminContent');
  var steps = ['Menunggu Pembayaran', 'Dikonfirmasi', 'Sedang Disiapkan', 'Dikirim', 'Selesai'];
  content.innerHTML =
    '<div class="admin-section-header"><p>' + orders.length + ' pesanan masuk</p></div>' +
    (orders.length === 0 ? '<p style="color:var(--gray-400);padding:40px;text-align:center;">Belum ada pesanan dari pelanggan.</p>' :
      '<table class="admin-table"><thead><tr><th>Order ID</th><th>Pelanggan</th><th>Item</th><th>Pembayaran</th><th>Total</th><th>Status</th><th>Aksi</th><th>Waktu</th></tr></thead><tbody>' +
      orders.map(function(o) {
        var selectHtml = '<select id="adminStatus_' + o.id + '" class="admin-status-select">' +
          steps.map(function(s) { return '<option value="' + s + '"' + (s === o.status ? ' selected' : '') + '>' + s + '</option>'; }).join('') +
        '</select>' +
        '<button class="btn-update-status" onclick="updateOrderStatus(\'' + o.id + '\')">Update</button>';
        return '<tr>' +
          '<td><strong>' + o.id + '</strong></td>' +
          '<td><div>' + o.name + '</div><div style="color:var(--gray-400);font-size:0.8rem;">' + o.phone + '</div></td>' +
          '<td>' + o.items.map(function(i) { return i.name + ' x' + i.qty; }).join(', ') + '</td>' +
          '<td>' + o.payment + '</td>' +
          '<td><strong>' + formatPrice(o.total) + '</strong></td>' +
          '<td><span class="status-badge ' + getStatusClass(o.status) + '">' + o.status + '</span></td>' +
          '<td>' + selectHtml + '</td>' +
          '<td style="font-size:0.8rem;">' + o.time + '</td>' +
        '</tr>';
      }).join('') +
      '</tbody></table>');
}

function getStatusClass(status) {
  if (status === 'Selesai') return 'status-done';
  if (status === 'Menunggu Pembayaran') return 'status-pending';
  if (status === 'Dikirim') return 'status-shipping';
  return 'status-process';
}

/* ===== ADMIN: PRODUCT CRUD ===== */
function openAddProduct() {
  document.getElementById('adminProductModalTitle').textContent = 'Tambah Menu';
  document.getElementById('apmId').value = '';
  document.getElementById('apmName').value = '';
  document.getElementById('apmCategory').value = 'pizza';
  document.getElementById('apmPrice').value = '';
  document.getElementById('apmEmoji').value = '';
  document.getElementById('adminProductModal').classList.add('active');
}

function openEditProduct(id) {
  var products = getProducts();
  var p = products.find(function(x) { return x.id === id; });
  if (!p) return;
  document.getElementById('adminProductModalTitle').textContent = 'Edit Menu';
  document.getElementById('apmId').value = p.id;
  document.getElementById('apmName').value = p.name;
  document.getElementById('apmCategory').value = p.category;
  document.getElementById('apmPrice').value = p.price;
  document.getElementById('apmEmoji').value = p.emoji;
  document.getElementById('adminProductModal').classList.add('active');
}

function closeAdminProductModal() {
  document.getElementById('adminProductModal').classList.remove('active');
}

function saveAdminProduct() {
  var id = document.getElementById('apmId').value;
  var name = document.getElementById('apmName').value.trim();
  var category = document.getElementById('apmCategory').value;
  var price = parseInt(document.getElementById('apmPrice').value) || 0;
  var emoji = document.getElementById('apmEmoji').value || '\u{1F355}';
  if (!name || price <= 0) { alert('Isi nama dan harga!'); return; }
  var products = getProducts();
  if (id) {
    products = products.map(function(p) { return p.id === id ? Object.assign({}, p, { name: name, category: category, price: price, emoji: emoji }) : p; });
  } else {
    var newId = 'p' + Date.now();
    products.push({ id: newId, name: name, category: category, price: price, emoji: emoji });
  }
  localStorage.setItem('ph_products', JSON.stringify(products));
  closeAdminProductModal();
  renderAdminProducts();
}

function deleteProduct(id) {
  if (!confirm('Hapus produk ini?')) return;
  var products = getProducts();
  products = products.filter(function(p) { return p.id !== id; });
  localStorage.setItem('ph_products', JSON.stringify(products));
  renderAdminProducts();
}

/* ===== INIT ===== */
(function init() {
  var saved = localStorage.getItem('ph_customer');
  if (saved) {
    currentUser = JSON.parse(saved);
    document.getElementById('navUserName').textContent = '\u{1F464} ' + currentUser.name;
    showScreen('screenCustomer');
    renderProducts(getProducts());
    updateCartBadge();
  } else {
    showScreen('screenCustomerLogin');
  }
})();
