/* ===== SCREEN NAVIGATION ===== */
function showScreen(id) {
  document.querySelectorAll('.screen').forEach(s => s.style.display = 'none');
  var target = document.getElementById(id);
  if (target) target.style.display = 'block';
  window.scrollTo(0, 0);
}

function scrollTo2(id, event) {
  if (event) { event.preventDefault(); event.stopPropagation(); }
  var el = document.getElementById(id);
  if (el) {
    var navbarHeight = 64;
    var top = el.getBoundingClientRect().top + window.pageYOffset - navbarHeight;
    window.scrollTo({ top: top, behavior: 'smooth' });
  }
  return false;
}

function toggleMobile() {
  document.getElementById('mobileMenu').classList.toggle('active');
}

function openScheduleModal() {
  var modal = document.getElementById('scheduleModal');
  if (modal) modal.classList.add('active');
}

function closeScheduleModal() {
  var modal = document.getElementById('scheduleModal');
  if (modal) modal.classList.remove('active');
}

function openNearestOutlet() {
  window.open('https://www.google.com/maps/search/Pizza+Hut+terdekat/', '_blank', 'noopener');
}

/* ===== PRODUCT DATA ===== */
function getDefaultProducts() {
  return [
    /* Pizza */
    { id:'p5', name:'Big Box', category:'pizza', price:193000, emoji:'\u{1F355}', image:'images/pizzabigbox.webp' },
    { id:'p7', name:'My Box Duo Pizza', category:'pizza', price:193000, emoji:'\u{1F355}', image:'images/myboxduopizza.webp' },
    { id:'p6', name:'Triple Value Pizza', category:'pizza', price:193000, emoji:'\u{1F355}', image:'images/triplevaluepizza.webp' },
    { id:'p0', name:'Meat Lovers Pizza', category:'pizza', price:89000, emoji:'\u{1F355}', image:'images/meatlovers.webp' },
    { id:'p1', name:'Bacon & Sausage Pizza', category:'pizza', price:65000, emoji:'\u{1F355}', image:'images/baconpizza.webp' },
    { id:'p8', name:'BBQ Chicken Pizza', category:'pizza', price:84000, emoji:'\u{1F355}', image:'images/bbq.webp' },
    { id:'p9', name:'Pepperoni Pizza', category:'pizza', price:84000, emoji:'\u{1F355}', image:'images/peperonipizza.png' },
    { id: 'p10', name:'Carbonara Pizza', category:'pizza', price:75000, emoji:'\u{1F355}', image:'images/carbonarapizza.png' },
    { id: 'p11', name:'Supreme Pizza', category:'pizza', price:75000, emoji:'\u{1F355}', image:'images/supremepizza.webp' },
    { id:'p12', name:'Vege Pizza', category:'pizza', price:75000, emoji:'\u{1F355}', image:'images/vegpizza.webp' },
    { id:'p13', name:'Hawaiian Pizza', category:'pizza', price:75000, emoji:'\u{1F355}', image:'images/hawaianpizza.webp' },
    { id:'p14', name:'Seafood Pizza',  category:'pizza', price:75000, emoji:'\u{1F355}', image:'images/seafoodpizza.webp' },
    { id:'p4', name:'Musangking Crispy', category:'pizza', price:75000, emoji:'\u{1F355}', image:'images/musangkingcrispy.webp' },
    { id:'p2', name:'Royal Musangking Pizza', category:'pizza', price:72000, emoji:'\u{1F355}', image:'images/royalmusangkingpizza.webp' },




    /* Pasta */
    { id:'pa1', name:'Classic Bolognese', category:'pasta', price:75000, emoji:'\u{1F35D}', image:'images/classicbolognese.webp' },
    { id:'pa2', name:'Classic Creamy Fettuccine Chicken', category:'pasta', price:84000, emoji:'\u{1F35D}', image:'images/classicceamyettuccinechicken.webp' },
    { id:'pa3', name:'Classic Creamy Fettuccine Beef', category:'pasta', price:84000, emoji:'\u{1F35D}', image:'images/classiccreamyettuccinebeef.webp' },
    { id:'pa4', name:'Crispy Chicken Fettuccine', category:'pasta', price:87000, emoji:'\u{1F35D}', image:'images/crispychickenfettucine.webp' },
    { id:'pa5', name:'Creamy Baked Lasagna', category:'pasta', price:79000, emoji:'\u{1F35D}', image:'images/creamyakedlasagna.webp' },
    { id:'pa6', name:'Cheese Beef Fusilli', category:'pasta', price:84000, emoji:'\u{1F35D}', image:'images/cheesebeeffusilli.webp' },
    { id:'pa7', name:'Grilled Chicken Teriyaki ', category:'pizza', price:84000, emoji:'\u{1F355}', image:'images/grilledchickenteriyaki.webp' },

    /* Rice */
    { id:'r1', name:'Char Grill Teriyaki Chicken Rice', category:'rice', price:60000, emoji:'\u{1F35A}', image:'images/chargillteriyakichickenrice.webp' },
    { id:'r2', name:'Crispy Chicken Baked Rice', category:'rice', price:71000, emoji:'\u{1F35A}', image:'images/crispychickenbakedrice.webp' },
    /* Chicken */
    { id:'c1', name:'New Orleans Chicken Wings (6 pcs)', category:'chicken', price:54000, emoji:'\u{1F357}', image:'images/neworleanschickenwings.webp' },
    { id:'c2', name:'Chicken Royale', category:'chicken', price:54000, emoji:'\u{1F357}', image:'images/chickenroyale.webp' },
    /* Snack */
    { id:'s1', name:'Garlic Bread', category:'snack', price:39000, emoji:'\u{1F9C4}', image:'images/garlicbread.webp' },
    { id:'s2', name:'Cheese Rolls', category:'snack', price:44000, emoji:'\u{1F9C0}', image:'images/cheeserolls.webp' },
    { id:'s3', name:'Potato Wedges', category:'snack', price:39000, emoji:'\u{1F954}', image:'images/potatowedges.webp' },
    { id:'s4', name:'Garlic Cheese Bread', category:'snack', price:41000, emoji:'\u{1F9C4}', image:'images/garlicsheesebread.webp' },
    { id:'s5', name:'Deluxe Beef Bruschetta', category:'snack', price:41000, emoji:'\u{1F35E}', image:'images/deluxebeefbruschetta.webp' },
    { id:'s6', name:'Puff Pastry Mushroom', category:'snack', price:43000, emoji:'\u{1F344}', image:'images/puffpastrymushroom.webp' },
    /* Soup */
    { id:'so1', name:'Mushroom Soup', category:'soup', price:35000, emoji:'\u{1F372}', image:'images/mushroomsoup.webp' },
    /* Dessert */
    { id:'de1', name:'Snowy Vanilla Shake', category:'dessert', price:25000, emoji:'\u{1F964}', image:'images/snowyvanillashake.webp' },
    { id:'de2', name:'Choco Blast Shake', category:'dessert', price:28000, emoji:'\u{1F964}', image:'images/chocoblastshake.webp' },
    { id:'de3', name:'Strawberry Kiss Shake', category:'dessert', price:28000, emoji:'\u{1F964}', image:'images/strawberykisshake.webp' },
    /* Drinks (paling bawah) */
    { id:'d1', name:'Coca-Cola', category:'drinks', price:22000, emoji:'\u{1F964}', image:'images/cocacola.webp' },
    { id:'d2', name:'Sprite', category:'drinks', price:22000, emoji:'\u{1F964}', image:'images/sprite.webp' },
    { id:'d3', name:'Fresh Tea', category:'drinks', price:22000, emoji:'\u{1F375}', image:'images/frestea.webp' },
    { id:'d4', name:'Blue Ocean', category:'drinks', price:39000, emoji:'\u{1F964}', image:'images/blueocean.webp' },
    { id:'d5', name:'Lychee Sparkle', category:'drinks', price:38000, emoji:'\u{1F964}', image:'images/lycheesparkle.webp' },
    { id:'d6', name:'Lychee Spring', category:'drinks', price:39000, emoji:'\u{1F964}', image:'images/lycheespring.webp' },
    { id:'d7', name:'Iced Lychee Tea', category:'drinks', price:39000, emoji:'\u{1F9CA}', image:'images/Icedlycheetea.webp' },
    { id:'d8', name:'Iced Tea', category:'drinks', price:18000, emoji:'\u{1F9CA}', image:'images/Icedtea.webp' },
    { id:'d9', name:'Aqua Bottle', category:'drinks', price:21000, emoji:'\u{1F4A7}', image:'images/aquabotlle.webp' }
  ];
}

function getFallbackImage(product) {
  var key = (product.name || '').toLowerCase();
  var byName = [
    ['meat', 'images/triplevaluepizza.webp'],
    ['supreme', 'images/triplevaluepizza.webp'],
    ['pepperoni', 'images/panpesonalpizza.webp'],
    ['hawaiian', 'images/panpesonalpizza.webp'],
    ['tuna', 'images/royalmusangkingpizza.webp'],
    ['bbq', 'images/grilledchickenteriyaki.webp'],
    ['bolognese', 'images/classicbolognese.webp'],
    ['carbonara', 'images/classicceamyettuccinechicken.webp'],
    ['fettuccine', 'images/crispychickenfettucine.webp'],
    ['lasagna', 'images/creamyakedlasagna.webp'],
    ['fusilli', 'images/cheesebeeffusilli.webp'],
    ['rice', 'images/crispychickenbakedrice.webp'],
    ['wings', 'images/neworleanschickenwings.webp'],
    ['chicken', 'images/chickenroyale.webp'],
    ['garlic', 'images/garlicbread.webp'],
    ['cheese', 'images/cheeserolls.webp'],
    ['potato', 'images/potatowedges.webp'],
    ['mushroom', 'images/mushroomsoup.webp'],
    ['coca', 'images/cocacola.webp'],
    ['sprite', 'images/sprite.webp'],
    ['fresh tea', 'images/frestea.webp'],
    ['iced lychee tea', 'images/Icedlycheetea.webp'],
    ['iced tea', 'images/Icedtea.webp'],
    ['blue ocean', 'images/blueocean.webp'],
    ['lychee sparkle', 'images/lycheesparkle.webp'],
    ['lychee spring', 'images/lycheespring.webp'],
    ['lychee', 'images/lycheespring.webp'],
    ['tea', 'images/Icedtea.webp'],
    ['aqua', 'images/aquabotlle.webp'],
    ['vanilla', 'images/snowyvanillashake.webp'],
    ['choco', 'images/chocoblastshake.webp'],
    ['strawberry', 'images/strawberykisshake.webp']
  ];
  for (var i = 0; i < byName.length; i++) {
    if (key.indexOf(byName[i][0]) !== -1) return byName[i][1];
  }
  var byCategory = {
    pizza:'images/panpesonalpizza.webp',
    pasta:'images/classicbolognese.webp',
    rice:'images/chargillteriyakichickenrice.webp',
    chicken:'images/neworleanschickenwings.webp',
    snack:'images/potatowedges.webp',
    soup:'images/mushroomsoup.webp',
    drinks:'images/cocacola.webp',
    dessert:'images/snowyvanillashake.webp'
  };
  return byCategory[product.category] || 'images/panpesonalpizza.webp';
}

function hydrateProductImages(products) {
  var defaults = getDefaultProducts();
  return products.map(function(product) {
    var match = defaults.find(function(d) { return d.id === product.id || d.name.toLowerCase() === (product.name || '').toLowerCase(); });
    var merged = match ? Object.assign({}, match, product) : Object.assign({}, product);
    if (!merged.image) merged.image = getFallbackImage(merged);
    return merged;
  });
}

function isRemovedLegacyProduct(product) {
  var key = ((product.name || '') + ' ' + (product.category || '')).toLowerCase();
  var removed = ['tahu', 'tofu', 'cola 1 liter', 'cola 1l', 'orange juice', 'lava cake', 'sundae', 'super supreme', 'hawaiian', 'tuna & corn', 'veggie delight', 'chicken strips', 'cheese sticks'];
  return removed.some(function(word) { return key.indexOf(word) !== -1; });
}

var CATEGORY_ORDER = ['pizza', 'pasta', 'snack', 'chicken', 'rice', 'soup', 'dessert', 'drinks'];

function sortProductsByCategory(products) {
  return products.slice().sort(function(a, b) {
    var aOrder = CATEGORY_ORDER.indexOf(a.category);
    var bOrder = CATEGORY_ORDER.indexOf(b.category);
    if (aOrder === -1) aOrder = CATEGORY_ORDER.length;
    if (bOrder === -1) bOrder = CATEGORY_ORDER.length;
    if (aOrder !== bOrder) return aOrder - bOrder;
    return products.indexOf(a) - products.indexOf(b);
  });
}

function getDeletedProductIds() {
  try {
    var deleted = JSON.parse(localStorage.getItem('ph_deleted_products') || '[]');
    return Array.isArray(deleted) ? deleted : [];
  } catch (e) {
    return [];
  }
}

function saveDeletedProductIds(ids) {
  localStorage.setItem('ph_deleted_products', JSON.stringify(ids));
}

function getProducts() {
  var defaults = getDefaultProducts();
  var deletedIds = getDeletedProductIds();
  var products = defaults.filter(function(product) { return deletedIds.indexOf(product.id) === -1; });
  var saved = localStorage.getItem('ph_products');
  if (saved) {
    try {
      var savedProducts = JSON.parse(saved);
      if (Array.isArray(savedProducts) && savedProducts.length) {
        hydrateProductImages(savedProducts).forEach(function(savedProduct) {
          if (isRemovedLegacyProduct(savedProduct)) return;
          if (deletedIds.indexOf(savedProduct.id) !== -1) return;
          var idx = products.findIndex(function(product) {
            return product.id === savedProduct.id || product.name.toLowerCase() === (savedProduct.name || '').toLowerCase();
          });
          if (idx === -1) products.push(savedProduct);
          else products[idx] = Object.assign({}, products[idx], savedProduct);
        });
      }
    } catch (e) {}
  }
  return sortProductsByCategory(products);
}

function categoryLabel(cat) {
  var labels = { pizza:'Pizza', pasta:'Pasta', snack:'Snack', chicken:'Chicken', rice:'Rice', soup:'Soup', dessert:'Dessert', drinks:'Drink' };
  return labels[cat] || (cat ? cat.charAt(0).toUpperCase() + cat.slice(1) : 'Menu');
}

function productImageHtml(p) {
  if (p.image) {
    return '<img src="' + p.image + '" alt="' + p.name + '" loading="lazy" onerror="this.parentElement.innerHTML=\'' + p.emoji + '\'">';
  }
  return '<span class="product-fallback">' + (p.emoji || '\u{1F355}') + '</span>';
}

function paymentLogo(method) {
  if (method === 'DANA') {
    return '<span class="wallet-logo wallet-logo-dana" aria-label="DANA"><svg viewBox="0 0 96 28" role="img"><rect x="3" y="5" width="18" height="18" rx="9" fill="#118EEA"/><path d="M8 14c2.4-3.8 7.7-3.8 10.2 0-2.5 3.8-7.8 3.8-10.2 0z" fill="#fff"/><text x="29" y="20" font-family="Arial, Helvetica, sans-serif" font-size="19" font-weight="900" fill="#118EEA">DANA</text></svg></span>';
  }
  if (method === 'GoPay') {
    return '<span class="wallet-logo wallet-logo-gopay" aria-label="GoPay"><svg viewBox="0 0 106 28" role="img"><circle cx="14" cy="14" r="11" fill="#00AA13"/><path d="M8 14.2c2.2-4.5 9.6-4.5 12 0-2.4 4.4-9.8 4.4-12 0z" fill="#fff"/><circle cx="14" cy="14" r="3.2" fill="#00AA13"/><text x="31" y="20" font-family="Arial, Helvetica, sans-serif" font-size="18" font-weight="900" fill="#00AA13">gopay</text></svg></span>';
  }
  return '';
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
  var navName = document.getElementById('navUserName');
  if (navName) navName.textContent = '\u{1F464} ' + found.name;
  showScreen('screenCustomer');
  renderProducts(getProducts());
  renderFavorites();
  renderPromos();
}

function customerLogout() {
  if (!confirm('Yakin ingin logout?')) return;
  localStorage.removeItem('ph_customer');
  currentUser = null;
  cart = [];
  var phoneInput = document.getElementById('custLoginPhone');
  var passInput = document.getElementById('custLoginPass');
  var errorEl = document.getElementById('custLoginError');
  if (phoneInput) phoneInput.value = '';
  if (passInput) passInput.value = '';
  if (errorEl) errorEl.style.display = 'none';
  var navName = document.getElementById('navUserName');
  if (navName) navName.textContent = '';
  showScreen('screenCustomer');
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
  if (!confirm('Yakin ingin logout dari dashboard admin?')) return;
  document.getElementById('adminLoginEmail').value = '';
  document.getElementById('adminLoginPass').value = '';
  document.getElementById('adminLoginError').style.display = 'none';
  showScreen('screenCustomer');
}

function adminBackToStore() {
  showScreen('screenCustomer');
}

/* ===== CUSTOMER: RENDER PRODUCTS ===== */
function renderProducts(list) {
  var grid = document.getElementById('productsGrid');
  if (!grid) return;
  grid.innerHTML = list.map(function(p) {
    return '<div class="product-card">' +
      '<button class="product-card-image" type="button" onclick="openProductPhoto(\'' + p.id + '\')" aria-label="Lihat foto ' + p.name + '">' + productImageHtml(p) + '</button>' +
      '<div class="product-card-body">' +
        '<h3>' + p.name + '</h3>' +
        '<p class="desc">' + categoryLabel(p.category) + '</p>' +
        '<div class="product-card-footer">' +
          '<span class="product-price">' + formatPrice(p.price) + '</span>' +
          '<button class="btn-add-cart" onclick="addToCart(\'' + p.id + '\')">\u{1F6D2} Pesan</button>' +
        '</div></div></div>';
  }).join('');
}


function getPromoBundles() {
  return [
    { id:'promo_big_box', name:'Big Box Pizza', tag:'Promo Paket', image:'images/pizzabigbox.webp', price:169000, desc:'Paket pizza untuk makan rame dengan pilihan favorit keluarga.' },
    { id:'promo_duo_pizza', name:'My Box Duo Pizza', tag:'Berdua', image:'images/myboxduopizza.webp', price:149000, desc:'Dua porsi pizza praktis untuk dinikmati bareng.' },
    { id:'promo_triple_value', name:'Triple Value Pizza', tag:'Keluarga', image:'images/triplevaluepizza.webp', price:159000, desc:'Tiga pilihan pizza dalam satu paket yang lebih lengkap.' }
  ];
}

function renderPromos() {
  var grid = document.getElementById('promoGrid');
  if (!grid) return;
  var promos = getPromoBundles();
  grid.innerHTML = promos.map(function(p) {
    return '<div class="promo-card promo-simple-card">' +
      '<button class="promo-card-banner promo-bundle-banner" type="button" onclick="openProductPhoto(\'' + p.id + '\')" aria-label="Lihat foto ' + p.name + '">' +
        '<img class="promo-main-img" src="' + p.image + '" alt="' + p.name + '">' +
      '</button>' +
      '<div class="promo-card-body">' +
        '<span class="promo-tag">' + p.tag + '</span>' +
        '<h3>' + p.name + '</h3>' +
        '<p>' + p.desc + '</p>' +
        '<div class="promo-price-row"><strong>' + formatPrice(p.price) + '</strong></div>' +
        '<button class="btn-promo" onclick="addPromoToCart(\'' + p.id + '\')">Pesan</button>' +
      '</div></div>';
  }).join('');
}

function addPromoToCart(id) {
  var promo = getPromoBundles().find(function(p) { return p.id === id; });
  if (!promo) return;
  var existing = cart.find(function(c) { return c.id === id; });
  if (existing) {
    existing.qty++;
  } else {
    cart.push({ id: promo.id, name: promo.name, category: 'promo', price: promo.price, emoji: '\u{1F381}', image: promo.image, qty: 1 });
  }
  updateCartBadge();
  openCart();
}

function openProductPhoto(id) {
  var product = getProducts().find(function(p) { return p.id === id; }) || getPromoBundles().find(function(p) { return p.id === id; });
  if (!product) return;
  var modal = document.getElementById('productPhotoModal');
  document.getElementById('productPhotoImage').src = product.image || getFallbackImage(product);
  document.getElementById('productPhotoImage').alt = product.name;
  document.getElementById('productPhotoTitle').textContent = product.name;
  document.getElementById('productPhotoMeta').textContent = (product.category ? categoryLabel(product.category) : 'Promo Spesial') + ' - ' + formatPrice(product.price);
  modal.classList.add('active');
}

function closeProductPhoto() {
  document.getElementById('productPhotoModal').classList.remove('active');
}

function renderFavorites() {
  var grid = document.getElementById('favoriteGrid');
  if (!grid) return;
  var favoriteIds = ['p0', 'p3', 'c1'];
  var products = getProducts();
  var defaults = getDefaultProducts();
  var favorites = favoriteIds.map(function(id) {
    return products.find(function(p) { return p.id === id; }) || defaults.find(function(p) { return p.id === id; });
  }).filter(Boolean);
  grid.innerHTML = favorites.map(function(p) {
    return '<div class="favorite-card" role="button" tabindex="0" onclick="openProductPhoto(\'' + p.id + '\')" onkeydown="if(event.key===\'Enter\'||event.key===\' \'){event.preventDefault();openProductPhoto(\'' + p.id + '\')}" aria-label="Lihat foto ' + p.name + '">' +
      '<div class="favorite-image-btn">' + productImageHtml(p) + '</div>' +
      '<div class="favorite-info"><div><h3>' + p.name + '</h3><p>' + categoryLabel(p.category) + ' favorit pelanggan</p><span class="product-price">' + formatPrice(p.price) + '</span></div>' +
      '<button class="btn-add-cart" onclick="event.stopPropagation();addToCart(\'' + p.id + '\')">Pesan</button></div>' +
    '</div>';
  }).join('');
}
function filterCat(cat, el) {
  document.querySelectorAll('.category-card').forEach(function(c) { c.classList.remove('active'); });
  if (el) el.classList.add('active');
  var products = getProducts();
  if (cat === 'all') { renderProducts(products); scrollTo2('menu'); return false; }
  renderProducts(products.filter(function(p) { return p.category === cat; }));
  scrollTo2('menu');
  return false;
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
      '<div class="cart-item-emoji">' + (item.image ? '<img src="' + item.image + '" alt="' + item.name + '">' : item.emoji) + '</div>' +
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
    '<div class="checkout-customer-form">' +
      '<h4>Data Pengiriman</h4>' +
      '<div class="checkout-form-grid">' +
        '<div class="checkout-field"><label>Nama</label><input type="text" id="checkoutName" value=""></div>' +
        '<div class="checkout-field"><label>Nomor Telepon</label><input type="tel" id="checkoutPhone" value=""></div>' +
      '</div>' +
      '<div class="checkout-field"><label>Alamat Lengkap</label><textarea id="checkoutAddress" rows="3"></textarea></div>' +
      '<p class="checkout-form-error" id="checkoutFormError"></p>' +
    '</div>' +
    '<div class="checkout-items">' + itemsHtml + '</div>' +
    '<div class="checkout-total"><span>Total Bayar</span><strong>' + formatPrice(getCartTotal()) + '</strong></div>' +
    '<div class="checkout-payment"><h4>Pilih Pembayaran</h4>' +
      '<label class="payment-option"><input type="radio" name="payMethod" value="QRIS" checked onchange="updatePayUI()"><span>QRIS</span></label>' +
      '<label class="payment-option payment-option-wallet"><input type="radio" name="payMethod" value="DANA" onchange="updatePayUI()">' + paymentLogo('DANA') + '</label>' +
      '<label class="payment-option payment-option-wallet"><input type="radio" name="payMethod" value="GoPay" onchange="updatePayUI()">' + paymentLogo('GoPay') + '</label>' +
    '</div>' +
    '<div id="paymentStepArea"></div>' +
    '<div style="display:flex;gap:12px;margin-top:16px;">' +
      '<button class="btn-cancel-order" style="flex:1;padding:14px;background:var(--gray-100);color:var(--gray-700);border-radius:12px;font-weight:700;font-size:.95rem;transition:background .2s;" onclick="cancelOrder()">Batalkan</button>' +
      '<button class="btn-admin-login" style="flex:2;padding:14px;" id="btnPayNow" onclick="processPayment()">Lanjutkan Pembayaran</button>' +
    '</div>';
  document.getElementById('checkoutModal').classList.add('active');
  updatePayUI();
}

function generateQRCode() {
  var size = 29;
  var svg = '<svg class="qr-code-svg" viewBox="0 0 ' + size + ' ' + size + '" xmlns="http://www.w3.org/2000/svg">';
  svg += '<rect width="' + size + '" height="' + size + '" fill="#fff"/>';
  function finder(x, y) {
    svg += '<rect x="' + x + '" y="' + y + '" width="7" height="7" rx=".6" fill="#111827"/>';
    svg += '<rect x="' + (x + 1) + '" y="' + (y + 1) + '" width="5" height="5" fill="#fff"/>';
    svg += '<rect x="' + (x + 2) + '" y="' + (y + 2) + '" width="3" height="3" rx=".3" fill="#111827"/>';
  }
  finder(2, 2); finder(20, 2); finder(2, 20);
  for (var r = 0; r < size; r++) {
    for (var c = 0; c < size; c++) {
      var inFinder = (r > 0 && r < 10 && c > 0 && c < 10) || (r > 0 && r < 10 && c > 18) || (r > 18 && c > 0 && c < 10);
      if (!inFinder && ((r * 5 + c * 9 + r * c) % 6 === 0 || (r + c) % 8 === 0)) {
        svg += '<rect x="' + c + '" y="' + r + '" width="1" height="1" rx=".12" fill="#111827"/>';
      }
    }
  }
  svg += '<rect x="11" y="12" width="7" height="5" rx=".8" fill="#EE3124"/>';
  svg += '<text x="14.5" y="15.6" text-anchor="middle" font-size="1.8" font-weight="800" fill="#fff" font-family="Arial">SCAN</text>';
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
      '<div class="qr-payment-panel">' +
        '<div class="qr-title">Scan Pembayaran QRIS</div>' +
        '<p>Arahkan kamera atau aplikasi e-wallet ke QRIS ini untuk membayar.</p>' +
        '<div class="qr-code-box"><span class="qr-corner tl"></span><span class="qr-corner tr"></span><span class="qr-corner bl"></span><span class="qr-corner br"></span>' + generateQRCode() + '<span class="qr-scan-line"></span></div>' +
        '<p class="qr-scan-status pending" id="qrScanStatus">Scan QRIS lalu tekan Konfirmasi Pembayaran.</p>' +
      '</div>';
    btn.textContent = 'Konfirmasi Pembayaran';
    btn.disabled = false;
    btn.style.background = '#EE3124';
    paymentVerified = true;
  } else {
    area.innerHTML =
      '<div class="ewallet-phone-box">' +
        '<div class="ewallet-logo-wrap">' + paymentLogo(method) + '</div>' +
        '<label>Tautkan Nomor</label>' +
        '<p style="color:var(--gray-500);font-size:.8rem;margin-bottom:12px;">Masukkan nomor HP terdaftar.</p>' +
        '<input type="tel" id="ewalletPhone">' +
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
    status.textContent = '\u2705 Pembayaran QRIS terkonfirmasi.';
    btn.textContent = '\u2705 Terkonfirmasi';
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

function getCheckoutCustomerInfo() {
  return {
    name: document.getElementById('checkoutName').value.trim(),
    phone: document.getElementById('checkoutPhone').value.trim(),
    address: document.getElementById('checkoutAddress').value.trim(),
    note: document.getElementById('checkoutNote') ? document.getElementById('checkoutNote').value.trim() : ''
  };
}

function validateCheckoutCustomerInfo() {
  var info = getCheckoutCustomerInfo();
  var err = document.getElementById('checkoutFormError');
  if (!info.name || !info.phone || !info.address) {
    err.textContent = 'Isi nama, nomor telepon, dan alamat lengkap terlebih dahulu.';
    err.style.display = 'block';
    return null;
  }
  if (info.phone.length < 10) {
    err.textContent = 'Nomor telepon minimal 10 digit.';
    err.style.display = 'block';
    return null;
  }
  err.style.display = 'none';
  return info;
}

function processPayment() {
  if (!paymentVerified) return;
  var customerInfo = validateCheckoutCustomerInfo();
  if (!customerInfo) return;
  submitOrder(customerInfo);
}

function closeCheckout() {
  document.getElementById('checkoutModal').classList.remove('active');
}

function cancelOrder() {
  if (confirm('Yakin ingin membatalkan pesanan?')) {
    cart = [];
    updateCartBadge();
    closeCheckout();
  }
}

function submitOrder(customerInfo) {
  var payMethod = document.querySelector('input[name="payMethod"]:checked').value;
  var orderId = 'PH-' + Math.random().toString(36).substr(2, 6).toUpperCase();
  var order = {
    id: orderId,
    name: customerInfo.name,
    phone: customerInfo.phone,
    address: customerInfo.address,
    note: customerInfo.note,
    payment: payMethod,
    items: cart.map(function(c) { return { name: c.name, qty: c.qty, price: c.price }; }),
    total: getCartTotal(),
    status: 'Pembayaran Selesai',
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
      '<div class="payment-detail-row"><span>Telepon</span><strong>' + order.phone + '</strong></div>' +
      '<div class="payment-detail-row"><span>Alamat</span><strong>' + order.address + '</strong></div>' +
      (order.note ? '<div class="payment-detail-row"><span>Catatan</span><strong>' + order.note + '</strong></div>' : '') +
      '<div class="payment-detail-row"><span>Pembayaran</span><strong>' + order.payment + '</strong></div>' +
      '<div class="payment-detail-row"><span>Waktu</span><strong>' + order.time + '</strong></div>' +
      order.items.map(function(i) { return '<div class="payment-detail-row"><span>' + i.name + ' x' + i.qty + '</span><strong>' + formatPrice(i.price * i.qty) + '</strong></div>'; }).join('') +
      '<div class="payment-detail-row payment-detail-total"><span>Total Bayar</span><strong>' + formatPrice(order.total) + '</strong></div>' +
    '</div>' +
    '<button class="btn-cust-login" style="width:100%;margin-top:20px;" onclick="closePaymentAndTrack(\'' + order.id + '\',\'' + order.phone + '\')">Lacak Pesanan</button>';
  document.getElementById('paymentModal').classList.add('active');
}

function closePaymentAndTrack(orderId, phone) {
  document.getElementById('paymentModal').classList.remove('active');
  document.getElementById('trackOrderId').value = '';
  document.getElementById('trackPhone').value = '';
  document.getElementById('trackResult').innerHTML = '';
  scrollTo2('lacak');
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
  var orderSteps = [
    { key: 'accepted', label: 'Pesanan diterima', desc: 'Pesanan dan pembayaran sudah masuk.' },
    { key: 'cooking', label: 'Lagi dimasak', desc: 'Menu sedang disiapkan di dapur.' },
    { key: 'delivery', label: 'Dalam pengantaran', desc: 'Pesanan sedang menuju alamatmu.' },
    { key: 'done', label: 'Selesai', desc: 'Pesanan sudah selesai.' }
  ];
  var statusMap = {
    'Menunggu Pembayaran': 0,
    'Pembayaran Selesai': 0,
    'Dikonfirmasi': 1,
    'Sedang Disiapkan': 1,
    'Dikirim': 2,
    'Selesai': 3
  };
  var currentIdx = statusMap[order.status];
  if (typeof currentIdx !== 'number') currentIdx = 0;
  var statusText = orderSteps[currentIdx].label;
  var itemsHtml = (order.items || []).map(function(item) {
    return '<li>' + item.name + ' x' + item.qty + '</li>';
  }).join('');
  var timelineHtml = orderSteps.map(function(step, index) {
    var cls = index < currentIdx ? 'is-done' : (index === currentIdx ? 'is-active' : '');
    return '<div class="track-step ' + cls + '"><span class="track-step-dot"></span><div><strong>' + step.label + '</strong><p>' + step.desc + '</p></div></div>';
  }).join('');
  result.innerHTML =
    '<div class="track-result-box">' +
      '<div class="track-result-header"><span>Pesanan Ditemukan</span><strong>' + statusText + '</strong></div>' +
      '<div class="track-result-info">' +
        '<div><strong>Order ID:</strong> ' + order.id + '</div>' +
        '<div><strong>Pembayaran:</strong> ' + order.payment + '</div>' +
        '<div><strong>Total:</strong> ' + formatPrice(order.total) + '</div>' +
        '<div><strong>Alamat:</strong> ' + (order.address || '-') + '</div>' +
        '<div><strong>Waktu:</strong> ' + order.time + '</div>' +
      '</div>' +
      '<div class="track-order-items"><strong>Makanan dipesan</strong><ul>' + itemsHtml + '</ul></div>' +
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
  var totalRevenue = orders.reduce(function(sum, order) { return sum + order.total; }, 0);
  var pending = orders.filter(function(order) { return order.status !== 'Selesai'; }).length;
  var done = orders.filter(function(order) { return order.status === 'Selesai'; }).length;
  var content = document.getElementById('adminContent');
  content.innerHTML =
    '<div class="admin-hero-panel admin-dashboard-hero"><div><span>Admin Dashboard</span><h1>Operasional Pizza Hut</h1><p>Pantau ringkasan produk, pesanan, dan pendapatan. Tambah, edit, dan hapus menu ada di halaman Kelola Menu.</p></div><div class="admin-hero-actions"><button class="btn-dark-admin" onclick="adminNav(\'products\',document.querySelector(\'.admin-nav-item[data-page=products]\'))">Kelola Menu</button><button class="btn-dark-admin" onclick="adminNav(\'orders\',document.querySelector(\'.admin-nav-item[data-page=orders]\'))">Pesanan Masuk</button></div></div>' +
    '<div class="admin-stats-grid">' +
      '<button class="admin-stat-card admin-stat-click" onclick="adminNav(\'products\',document.querySelector(\'.admin-nav-item[data-page=products]\'))"><div class="admin-stat-icon">MENU</div><div class="admin-stat-label">Total Produk</div><div class="admin-stat-value">' + products.length + '</div></button>' +
      '<button class="admin-stat-card admin-stat-click" onclick="adminNav(\'orders\',document.querySelector(\'.admin-nav-item[data-page=orders]\'))"><div class="admin-stat-icon">ORDER</div><div class="admin-stat-label">Total Pesanan</div><div class="admin-stat-value">' + orders.length + '</div></button>' +
      '<button class="admin-stat-card admin-stat-click" onclick="adminNav(\'orders\',document.querySelector(\'.admin-nav-item[data-page=orders]\'))"><div class="admin-stat-icon">SALES</div><div class="admin-stat-label">Total Pendapatan</div><div class="admin-stat-value">' + formatPrice(totalRevenue) + '</div></button>' +
      '<button class="admin-stat-card admin-stat-click" onclick="adminNav(\'orders\',document.querySelector(\'.admin-nav-item[data-page=orders]\'))"><div class="admin-stat-icon">QUEUE</div><div class="admin-stat-label">Queue / Selesai</div><div class="admin-stat-value">' + pending + ' / ' + done + '</div></button>' +
    '</div>' +
    '<div class="admin-summary-grid">' +
      '<div class="admin-section"><h3>Pesanan Terbaru</h3>' +
        (orders.length === 0 ? '<p style="color:var(--gray-400);">Belum ada pesanan.</p>' :
          '<div class="admin-table-wrap"><table class="admin-table"><thead><tr><th>Order ID</th><th>Pelanggan</th><th>Pembayaran</th><th>Total</th><th>Status</th></tr></thead><tbody>' +
          orders.slice(0, 6).map(function(order) {
            return '<tr><td><strong>' + order.id + '</strong></td><td>' + order.name + '</td><td>' + order.payment + '</td><td>' + formatPrice(order.total) + '</td><td><span class="status-badge ' + getStatusClass(order.status) + '">' + order.status + '</span></td></tr>';
          }).join('') +
          '</tbody></table></div>') +
      '</div>' +
      '<div class="admin-section"><h3>Menu Populer</h3><div class="admin-menu-preview">' +
        products.slice(0, 6).map(function(product) { var image = product.image || getFallbackImage(product); return '<div class="admin-preview-item"><img src="' + image + '" alt="' + product.name + '"><div><strong>' + product.name + '</strong><span>' + categoryLabel(product.category) + ' - ' + formatPrice(product.price) + '</span></div></div>'; }).join('') +
      '</div></div>' +
    '</div>';
}

function renderAdminProducts() {
  var products = getProducts();
  var content = document.getElementById('adminContent');
  content.innerHTML =
    '<div class="admin-section-header"><div><h3>Kelola Tampilan Produk</h3><p>' + products.length + ' produk terdaftar</p></div><button class="btn-add-menu" onclick="openAddProduct()">+ Tambah Menu</button></div>' +
    '<div class="admin-table-wrap admin-menu-table"><table class="admin-table"><thead><tr><th>Produk</th><th>Kategori</th><th>Harga</th><th>Aksi</th></tr></thead><tbody>' +
    products.map(function(p) {
      return '<tr>' +
        '<td><div class="product-cell">' + (p.image ? '<img src="' + p.image + '" alt="' + p.name + '">' : '<span class="product-emoji">' + p.emoji + '</span>') + '<strong>' + p.name + '</strong></div></td>' +
        '<td>' + categoryLabel(p.category) + '</td>' +
        '<td>' + formatPrice(p.price) + '</td>' +
        '<td><div class="action-btns"><button class="btn-icon btn-edit" onclick="openEditProduct(\'' + p.id + '\')">Edit</button><button class="btn-icon btn-delete" onclick="deleteProduct(\'' + p.id + '\')">Hapus</button></div></td>' +
      '</tr>';
    }).join('') +
    '</tbody></table></div>';
}

function renderAdminOrders() {
  var orders = JSON.parse(localStorage.getItem('ph_orders') || '[]');
  var content = document.getElementById('adminContent');
  var steps = ['Pembayaran Selesai', 'Dikonfirmasi', 'Sedang Disiapkan', 'Dikirim', 'Selesai'];
  content.innerHTML =
    '<div class="admin-section-header"><div><h3>Pesanan Masuk</h3><p>' + orders.length + ' pesanan masuk</p></div></div>' +
    (orders.length === 0 ? '<div class="admin-section"><p style="color:var(--gray-400);padding:40px;text-align:center;">Belum ada pesanan dari pelanggan.</p></div>' :
      '<div class="admin-table-wrap admin-orders-full"><table class="admin-table"><thead><tr><th>Order ID</th><th>Pelanggan</th><th>Alamat & Catatan</th><th>Item</th><th>Pembayaran</th><th>Total</th><th>Status</th><th>Aksi</th><th>Waktu</th></tr></thead><tbody>' +
      orders.map(function(o) {
        var selectHtml = '<select id="adminStatus_' + o.id + '" class="admin-status-select">' +
          steps.map(function(s) { return '<option value="' + s + '"' + (s === o.status ? ' selected' : '') + '>' + s + '</option>'; }).join('') +
        '</select>' +
        '<button class="btn-update-status" onclick="updateOrderStatus(\'' + o.id + '\')">Update</button>';
        return '<tr>' +
          '<td><strong>' + o.id + '</strong></td>' +
          '<td><div>' + o.name + '</div><div style="color:var(--gray-400);font-size:0.8rem;">' + o.phone + '</div></td>' +
          '<td><div style="max-width:260px;white-space:normal;line-height:1.45;">' + (o.address || '-') + (o.note ? '<br><span style="color:var(--gray-500);font-size:.8rem;">Catatan: ' + o.note + '</span>' : '') + '</div></td>' +
          '<td>' + o.items.map(function(i) { return i.name + ' x' + i.qty; }).join(', ') + '</td>' +
          '<td>' + o.payment + '</td>' +
          '<td><strong>' + formatPrice(o.total) + '</strong></td>' +
          '<td><span class="status-badge ' + getStatusClass(o.status) + '">' + o.status + '</span></td>' +
          '<td><div class="admin-actions">' + selectHtml + '</div></td>' +
          '<td style="font-size:0.8rem;">' + o.time + '</td>' +
        '</tr>';
      }).join('') +
      '</tbody></table></div>');
}

function getStatusClass(status) {
  if (status === 'Selesai') return 'status-done';
  if (status === 'Pembayaran Selesai' || status === 'Menunggu Pembayaran') return 'status-pending';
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
  document.getElementById('apmImage').value = '';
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
  document.getElementById('apmImage').value = p.image || '';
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
  var image = document.getElementById('apmImage').value.trim();
  var emoji = document.getElementById('apmEmoji').value || '\u{1F355}';
  if (!name || price <= 0) { alert('Isi nama dan harga!'); return; }
  var products = getProducts();
  var deletedIds = getDeletedProductIds().filter(function(deletedId) { return deletedId !== id; });
  if (id) {
    products = products.map(function(p) { return p.id === id ? Object.assign({}, p, { name: name, category: category, price: price, image: image || getFallbackImage({ name: name, category: category }), emoji: emoji }) : p; });
  } else {
    var newId = 'p' + Date.now();
    products.push({ id: newId, name: name, category: category, price: price, emoji: emoji, image: image || getFallbackImage({ name: name, category: category }) });
  }
  saveDeletedProductIds(deletedIds);
  localStorage.setItem('ph_products', JSON.stringify(products));
  closeAdminProductModal();
  renderAdminProducts();
  renderProducts(getProducts());
  renderFavorites();
  renderPromos();
}

function deleteProduct(id) {
  if (!confirm('Hapus produk ini?')) return;
  var defaults = getDefaultProducts();
  var deletedIds = getDeletedProductIds();
  if (defaults.some(function(product) { return product.id === id; }) && deletedIds.indexOf(id) === -1) {
    deletedIds.push(id);
  }
  var products = getProducts().filter(function(p) { return p.id !== id; });
  saveDeletedProductIds(deletedIds);
  localStorage.setItem('ph_products', JSON.stringify(products));
  renderAdminProducts();
  renderProducts(getProducts());
  renderFavorites();
  renderPromos();
}

/* ===== INIT ===== */


document.addEventListener('DOMContentLoaded', function() {
  var savedUser = localStorage.getItem('ph_customer');
  if (savedUser) {
    try {
      currentUser = JSON.parse(savedUser);
      var navName = document.getElementById('navUserName');
      if (navName && currentUser.name) navName.textContent = '\u{1F464} ' + currentUser.name;
    } catch (e) {}
  }
  renderProducts(getProducts());
  renderFavorites();
  renderPromos();
  updateCartBadge();
});
