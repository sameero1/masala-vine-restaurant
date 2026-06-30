/* ---------------- MENU DATA ---------------- */
const MENU = {
  desi: {
    title: "Desi Classics", num: "01", desc: "Slow-cooked curries, tandoori grills, and biryani straight from the charcoal.",
    items: [
      { id:'d1', name:'Chicken Tikka Masala', desc:'Charcoal-grilled chicken in a velvety tomato-cream curry.', price:1450, emoji:'🍛', tags:['spicy','popular'] },
      { id:'d2', name:'Sindhi Biryani', desc:'Layered basmati rice, slow-cooked mutton, fried potatoes & plums.', price:1650, emoji:'🍚', tags:['spicy','popular'] },
      { id:'d3', name:'Dal Makhani', desc:'Black lentils simmered overnight with butter and cream.', price:950, emoji:'🍲', tags:['veg'] },
      { id:'d4', name:'Seekh Kebab Platter', desc:'Minced beef skewers, charred onions, mint chutney.', price:1350, emoji:'🍢', tags:['spicy'] },
      { id:'d5', name:'Palak Paneer', desc:'Cottage cheese cubes in a silky spiced spinach gravy.', price:1100, emoji:'🥬', tags:['veg'] },
      { id:'d6', name:'Tandoori Roti Basket', desc:'Clay-oven flatbreads, served warm with butter.', price:350, emoji:'🫓', tags:['veg'] },
      { id:'d7', name:'Nihari', desc:'Overnight-braised beef shank in a deep, spiced bone broth.', price:1550, emoji:'🥘', tags:['spicy','popular'] },
      { id:'d8', name:'Chana Chaat', desc:'Tangy chickpea salad with tamarind, onion, and crisp sev.', price:650, emoji:'🥗', tags:['veg'] },
      { id:'d9', name:'Mango Lassi', desc:'Chilled yogurt blended with Sindhri mango pulp.', price:450, emoji:'🥭', tags:['veg'] },
    ]
  },
  italian: {
    title: "Italian Kitchen", num:"02", desc: "Wood-fired pizza, hand-rolled pasta, and classic trattoria plates.",
    items: [
      { id:'i1', name:'Margherita Pizza', desc:'San Marzano tomato, fior di latte mozzarella, basil.', price:1250, emoji:'🍕', tags:['veg','popular'] },
      { id:'i2', name:'Spicy Diavola Pizza', desc:'Nduja sausage, chili flakes, mozzarella, honey drizzle.', price:1450, emoji:'🍕', tags:['spicy'] },
      { id:'i3', name:'Truffle Mushroom Risotto', desc:'Arborio rice, wild mushrooms, parmesan, black truffle oil.', price:1650, emoji:'🍚', tags:['veg','popular'] },
      { id:'i4', name:'Spaghetti alla Carbonara', desc:'Guanciale, pecorino, black pepper, slow-whisked egg.', price:1350, emoji:'🍝', tags:[] },
      { id:'i5', name:'Lasagne al Forno', desc:'Layered pasta, slow beef ragù, béchamel, baked golden.', price:1500, emoji:'🍝', tags:['popular'] },
      { id:'i6', name:'Burrata Caprese', desc:'Creamy burrata, heirloom tomato, basil oil, sea salt.', price:1200, emoji:'🧀', tags:['veg'] },
      { id:'i7', name:'Tiramisu', desc:'Espresso-soaked ladyfingers, mascarpone, cocoa dust.', price:750, emoji:'🍰', tags:['veg','popular'] },
      { id:'i8', name:'Bruschetta Trio', desc:'Toasted sourdough, three toppings: tomato, mushroom, ricotta.', price:850, emoji:'🍞', tags:['veg'] },
    ]
  },
  fastfood: {
    title: "Fast Food & Grill", num:"03", desc: "Smash burgers, loaded fries, and crispy fried chicken — quick and craveable.",
    items: [
      { id:'f1', name:'Double Smash Burger', desc:'Two beef patties, cheddar, caramelized onion, special sauce.', price:1100, emoji:'🍔', tags:['popular'] },
      { id:'f2', name:'Spicy Zinger Burger', desc:'Crispy fried chicken thigh, chili mayo, pickles, slaw.', price:950, emoji:'🍔', tags:['spicy','popular'] },
      { id:'f3', name:'Loaded Cheese Fries', desc:'Hand-cut fries, melted cheddar, jalapeños, ranch drizzle.', price:750, emoji:'🍟', tags:['veg'] },
      { id:'f4', name:'Crispy Fried Chicken (6pc)', desc:'Buttermilk-brined, double-fried, served with hot honey.', price:1350, emoji:'🍗', tags:['spicy'] },
      { id:'f5', name:'BBQ Bacon Hot Dog', desc:'All-beef frank, crispy bacon, smoky BBQ sauce, fried onions.', price:850, emoji:'🌭', tags:[] },
      { id:'f6', name:'Buffalo Wings (8pc)', desc:'Classic buffalo toss, blue cheese dip, celery sticks.', price:1050, emoji:'🍗', tags:['spicy','popular'] },
      { id:'f7', name:'Loaded Nachos', desc:'Tortilla chips, queso, jalapeños, sour cream, salsa.', price:900, emoji:'🧀', tags:['veg'] },
      { id:'f8', name:'Classic Onion Rings', desc:'Beer-battered, crisp-fried, served with chipotle dip.', price:600, emoji:'🧅', tags:['veg'] },
      { id:'f9', name:'Chocolate Milkshake', desc:'Thick-blended Belgian chocolate, whipped cream.', price:550, emoji:'🥤', tags:['veg'] },
    ]
  },
  drinks: {
    title: "Drinks & Sides", num:"04", desc: "Something cold, something light — to round out the table.",
    items: [
      { id:'b1', name:'Fresh Lime Soda', desc:'Sweet, salted, or mixed — sparkling and ice-cold.', price:350, emoji:'🥤', tags:['veg'] },
      { id:'b2', name:'Soft Drinks', desc:'Cola, lemon-lime, or orange — 330ml can.', price:250, emoji:'🥫', tags:['veg'] },
      { id:'b3', name:'Garden Salad', desc:'Crisp lettuce, cucumber, cherry tomato, vinaigrette.', price:550, emoji:'🥗', tags:['veg'] },
      { id:'b4', name:'Iced Cappuccino', desc:'Double espresso shaken over ice with cold milk.', price:500, emoji:'☕', tags:['veg'] },
    ]
  }
};

const TAG_LABEL = { veg:'Veg', spicy:'Spicy', popular:'Popular' };

/* ---------------- STATE ---------------- */
let cart = {}; // id -> qty

/* ---------------- RENDER MENU + NAV ---------------- */
const catNav = document.getElementById('catNav');
const menuEl = document.getElementById('menu');

Object.entries(MENU).forEach(([key, cat], idx) => {
  const chip = document.createElement('button');
  chip.className = 'cat-chip' + (idx===0 ? ' active' : '');
  chip.textContent = cat.title;
  chip.onclick = () => {
    document.querySelectorAll('.cat-chip').forEach(c=>c.classList.remove('active'));
    chip.classList.add('active');
    document.getElementById('sec-'+key).scrollIntoView({behavior:'smooth', block:'start'});
  };
  catNav.appendChild(chip);

  const section = document.createElement('section');
  section.className = 'section-block';
  section.id = 'sec-'+key;

  const grid = cat.items.map(item => dishCard(item)).join('');

  section.innerHTML = `
    <div class="section-head">
      <span class="section-num">${cat.num}</span>
      <h2 class="section-title">${cat.title}</h2>
    </div>
    <p class="section-desc">${cat.desc}</p>
    <div class="grid">${grid}</div>
  `;
  menuEl.appendChild(section);
});

function dishCard(item){
  const badges = item.tags.map(t => `<span class="badge ${t}">${TAG_LABEL[t]}</span>`).join('');
  return `
    <div class="dish" data-id="${item.id}">
      <div class="dish-top">
        <div class="dish-emoji">${item.emoji}</div>
        <div class="badges">${badges}</div>
      </div>
      <div class="dish-name">${item.name}</div>
      <div class="dish-desc">${item.desc}</div>
      <div class="dish-foot">
        <div class="dish-price">Rs ${item.price.toLocaleString()}</div>
        <div id="ctrl-${item.id}">
          <button class="add-btn" onclick="addItem('${item.id}')">+ Add</button>
        </div>
      </div>
    </div>
  `;
}

function findItem(id){
  for (const cat of Object.values(MENU)){
    const found = cat.items.find(i=>i.id===id);
    if (found) return found;
  }
  return null;
}

/* ---------------- CART LOGIC ---------------- */
function addItem(id){
  cart[id] = (cart[id]||0) + 1;
  renderControl(id);
  renderCart();
  showToast(`Added ${findItem(id).name}`);
}
function incItem(id){ cart[id]++; renderControl(id); renderCart(); }
function decItem(id){
  cart[id]--;
  if (cart[id] <= 0) delete cart[id];
  renderControl(id);
  renderCart();
}
function renderControl(id){
  const ctrl = document.getElementById('ctrl-'+id);
  if (!ctrl) return;
  const qty = cart[id] || 0;
  if (qty === 0){
    ctrl.innerHTML = `<button class="add-btn" onclick="addItem('${id}')">+ Add</button>`;
  } else {
    ctrl.innerHTML = `
      <div class="qty-control">
        <button onclick="decItem('${id}')">−</button>
        <span>${qty}</span>
        <button onclick="incItem('${id}')">+</button>
      </div>`;
  }
}

function cartTotals(){
  let subtotal = 0, count = 0;
  Object.entries(cart).forEach(([id, qty])=>{
    const item = findItem(id);
    subtotal += item.price * qty;
    count += qty;
  });
  const service = Math.round(subtotal * 0.05);
  const total = subtotal + service;
  return { subtotal, service, total, count };
}

function renderCart(){
  const { subtotal, service, total, count } = cartTotals();
  document.getElementById('cartCount').textContent = count;
  document.getElementById('subtotal').textContent = 'Rs ' + subtotal.toLocaleString();
  document.getElementById('service').textContent = 'Rs ' + service.toLocaleString();
  document.getElementById('total').textContent = 'Rs ' + total.toLocaleString();
  document.getElementById('checkoutBtn').disabled = count === 0;

  const itemsEl = document.getElementById('drawerItems');
  if (count === 0){
    itemsEl.innerHTML = `<div class="cart-empty"><div class="big">🍽️</div>Your cart is empty.<br>Add a dish from the menu to get started.</div>`;
    return;
  }
  itemsEl.innerHTML = Object.entries(cart).map(([id, qty])=>{
    const item = findItem(id);
    return `
      <div class="cart-row">
        <div class="cart-row-emoji">${item.emoji}</div>
        <div class="cart-row-info">
          <div class="cart-row-name">${item.name}</div>
          <div class="cart-row-price">Rs ${item.price.toLocaleString()} × ${qty}</div>
        </div>
        <div class="qty-control">
          <button onclick="decItem('${id}')">−</button>
          <span>${qty}</span>
          <button onclick="incItem('${id}')">+</button>
        </div>
      </div>`;
  }).join('');
}

/* ---------------- DRAWER ---------------- */
function openCart(){
  document.getElementById('drawer').classList.add('open');
  document.getElementById('overlay').classList.add('show');
}
function closeCart(){
  document.getElementById('drawer').classList.remove('open');
  document.getElementById('overlay').classList.remove('show');
}
function scrollToMenu(){
  document.getElementById('menu').scrollIntoView({behavior:'smooth'});
}

/* ---------------- TOAST ---------------- */
let toastTimer;
function showToast(msg){
  const toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(()=> toast.classList.remove('show'), 1800);
}

/* ---------------- QR HELPERS ---------------- */
function makeQR(container, text, size){
  container.innerHTML = '';
  try{
    new QRCode(container, { text, width:size, height:size, colorDark:'#1C1410', colorLight:'#ffffff', correctLevel: QRCode.CorrectLevel.M });
  }catch(e){
    container.innerHTML = `<div style="font-size:11px; padding:10px; color:#888;">QR unavailable</div>`;
  }
}

function genOrderId(){
  return 'MV-' + Math.random().toString(36).slice(2,6).toUpperCase() + '-' + Math.floor(Math.random()*900+100);
}

/* hero QR — points to this ordering session */
window.addEventListener('load', ()=>{
  makeQR(document.getElementById('heroQR'), 'https://masala-vine.example/order/table-12', 124);
});

/* ---------------- PAYMENT MODAL ---------------- */
let currentOrderId = null;

function openPayment(){
  const { total, count } = cartTotals();
  if (count === 0) return;
  currentOrderId = genOrderId();
  const payload = `upi://pay?pa=masalaandvine@bank&pn=Masala%20%26%20Vine&am=${(total/280).toFixed(2)}&cu=USD&tn=Order-${currentOrderId}`;

  document.getElementById('payContent').innerHTML = `
    <div class="modal-eyebrow">Scan to Pay</div>
    <h2>Complete Your Order</h2>
    <div class="modal-amount">Rs ${total.toLocaleString()}</div>
    <div class="qr-box" style="position:relative;">
      <div class="scan-pulse"></div>
      <div id="payQR"></div>
    </div>
    <div class="modal-note">Scan with any banking app, JazzCash, Easypaisa, or card wallet.<br>Your kitchen ticket fires the moment payment clears.</div>
    <div class="pay-methods">
      <span>💳 Card</span><span>📱 Wallet</span><span>🏦 Bank</span>
    </div>
    <div class="order-id">Order ${currentOrderId} · Table 12</div>
  `;
  document.getElementById('payOverlay').classList.add('show');
  setTimeout(()=> makeQR(document.getElementById('payQR'), payload, 180), 50);

  // Simulate payment confirmation after a few seconds
  setTimeout(()=> showSuccess(total), 4500);
}

function showSuccess(total){
  if (!document.getElementById('payOverlay').classList.contains('show')) return;
  document.getElementById('payContent').innerHTML = `
    <div class="success-tick">✓</div>
    <h2>Payment Received</h2>
    <div class="modal-amount" style="font-size:32px;">Rs ${total.toLocaleString()}</div>
    <div class="modal-note">Thanks! Your order is confirmed and heading to the kitchen now.<br>Order <b>${currentOrderId}</b> · Table 12</div>
    <button class="btn-primary" style="width:100%; padding:14px; margin-top:6px;" onclick="finishOrder()">Done</button>
  `;
}

function finishOrder(){
  cart = {};
  renderCart();
  document.querySelectorAll('[id^="ctrl-"]').forEach(el=>{
    const id = el.id.replace('ctrl-','');
    renderControl(id);
  });
  closePayment();
  closeCart();
  showToast('Order placed — bon appétit! 🎉');
}

function closePayment(){
  document.getElementById('payOverlay').classList.remove('show');
}

/* init */
renderCart();
