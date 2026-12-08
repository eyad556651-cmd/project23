const products = [
  {
    id: 1,
    name: "تيشيرت أوفر سايز أسود بيزيك",
    brand: "Asser Wear",
    category: "tshirts",
    price: 450,
    oldPrice: 550,
    bestsellerRank: 3,
    magnetic: true,
    specialEdition: false,
    inStock: true,
    image: "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 2,
    name: "هودي شتوي ثقيل مبطن ميلتون",
    brand: "Asser Wear",
    category: "hoodies",
    price: 850,
    oldPrice: 1050,
    bestsellerRank: 1,
    magnetic: true,
    specialEdition: true,
    inStock: true,
    image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 3,
    name: "بنطلون كارجو بيج متعدد الجيوب",
    brand: "Street Line",
    category: "pants",
    price: 750,
    oldPrice: 900,
    bestsellerRank: 2,
    magnetic: true,
    specialEdition: true,
    inStock: true,
    image: "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 4,
    name: "تيشيرت أبيض مطبوع ستريت ستايل",
    brand: "Asser Wear",
    category: "tshirts",
    price: 480,
    oldPrice: 600,
    bestsellerRank: 4,
    magnetic: true,
    specialEdition: false,
    inStock: true,
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 5,
    name: "سويت شيرت أوفر سايز رمادي",
    brand: "Urban Fit",
    category: "hoodies",
    price: 680,
    oldPrice: 800,
    bestsellerRank: 5,
    magnetic: true,
    specialEdition: true,
    inStock: true,
    image: "https://images.unsplash.com/photo-1578587018452-892bacefd3f2?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 6,
    name: "جاكيت جينز كلاسيك أزرق",
    brand: "Denim Pro",
    category: "accessories",
    price: 1150,
    oldPrice: 1400,
    bestsellerRank: 6,
    magnetic: true,
    specialEdition: true,
    inStock: true,
    image: "https://images.unsplash.com/photo-1576995853123-5a10305d93c0?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 7,
    name: "بنطلون سويت بانتس رياضي مريح",
    brand: "Asser Wear",
    category: "pants",
    price: 550,
    oldPrice: null,
    bestsellerRank: 7,
    magnetic: true,
    specialEdition: false,
    inStock: true,
    image: "https://images.unsplash.com/photo-1552902865-b72c031ac5ea?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 8,
    name: "كاب بيسبول أسود مطرز",
    brand: "Asser Wear",
    category: "accessories",
    price: 220,
    oldPrice: null,
    bestsellerRank: 8,
    magnetic: false,
    specialEdition: false,
    inStock: true,
    image: "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?auto=format&fit=crop&w=600&q=80"
  }
];

let cart = [];
let currentCategory = "all";
let currentSearchTerm = "";

function getDiscountPercent(product) {
  if (!product.oldPrice || product.oldPrice <= product.price) return 0;
  return Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100);
}

function getSortedProducts(list) {
  const sortSelect = document.getElementById("sortSelect");
  const sortBy = sortSelect ? sortSelect.value : "bestseller";
  const copy = [...list];

  if (sortBy === "price-asc") {
    copy.sort((a, b) => a.price - b.price);
  } else if (sortBy === "price-desc") {
    copy.sort((a, b) => b.price - a.price);
  } else if (sortBy === "discount") {
    copy.sort((a, b) => getDiscountPercent(b) - getDiscountPercent(a));
  } else {
    copy.sort((a, b) => (a.bestsellerRank || 99) - (b.bestsellerRank || 99));
  }

  return copy;
}

// عرض المنتجات في الصفحة
function renderProducts(list) {
  const grid = document.getElementById("productsGrid");
  const countText = document.getElementById("productCountText");
  if (!grid) return;

  const sortedList = getSortedProducts(list);
  grid.innerHTML = "";

  if (countText) {
    countText.textContent = `عرض ${sortedList.length} منتج`;
  }

  if (sortedList.length === 0) {
    grid.innerHTML = `<p style="grid-column: 1 / -1; text-align: center; padding: 24px; color: #5f6672; font-weight: 700;">لا توجد منتجات مطابقة للبحث أو التصنيف الحالي.</p>`;
    return;
  }

  sortedList.forEach(product => {
    const discount = getDiscountPercent(product);
    const oldPriceHTML = product.oldPrice
      ? `<span class="old-price">${product.oldPrice.toLocaleString()} ج.م</span>`
      : "";

    const magneticBadge = product.magnetic
      ? `<span class="badge-top-right">قطن 100%</span>`
      : "";

    const discountBadge = discount > 0
      ? `<span class="badge-top-left">خصم ${discount}%</span>`
      : "";

    const specialBadge = product.specialEdition
      ? `<span class="badge-bottom-left">سبيشال اديشن</span>`
      : "";

    const soldOutBadge = !product.inStock
      ? `<span class="badge-bottom-right">خلص</span>`
      : "";

    const actionsHTML = product.inStock
      ? `
        <div class="card-actions">
          <button type="button" class="btn-buy-now" onclick="buyNow(${product.id})">شراء الآن</button>
          <button type="button" class="add-btn" onclick="addToCart(${product.id})">أضف للسلة</button>
        </div>
      `
      : `
        <div class="card-actions">
          <button type="button" class="btn-sold-out" disabled>خلص من المخزن</button>
        </div>
      `;

    grid.innerHTML += `
      <div class="product-card">
        <div class="product-media">
          ${magneticBadge}
          ${discountBadge}
          ${specialBadge}
          ${soldOutBadge}
          <img src="${product.image}" alt="${product.name}" class="product-img" onerror="this.src='https://images.unsplash.com/photo-1523381210434-271e8be1f52b?auto=format&fit=crop&w=600&q=80';" />
        </div>
        <div class="product-info">
          <span class="brand-tag">${product.brand}</span>
          <h4 class="product-title">${product.name}</h4>
          <div class="price-box">
            <span class="current-price">${product.price.toLocaleString()} ج.م</span>
            ${oldPriceHTML}
          </div>
          ${actionsHTML}
        </div>
      </div>
    `;
  });
}

function applyFiltersAndSort() {
  const filtered = products.filter(p => {
    const matchesCategory = currentCategory === "all" || p.category === currentCategory;
    const term = currentSearchTerm.trim().toLowerCase();
    const matchesSearch =
      !term ||
      p.name.toLowerCase().includes(term) ||
      p.brand.toLowerCase().includes(term) ||
      p.category.toLowerCase().includes(term);
    return matchesCategory && matchesSearch;
  });

  renderProducts(filtered);
}

// تصفية حسب القسم
function filterProducts(category, btnElement) {
  currentCategory = category;
  document.querySelectorAll(".cat-btn").forEach(btn => btn.classList.remove("active"));
  if (btnElement) btnElement.classList.add("active");
  applyFiltersAndSort();
}

// البحث الفوري
const searchInputEl = document.getElementById("searchInput");
if (searchInputEl) {
  searchInputEl.addEventListener("input", (e) => {
    currentSearchTerm = e.target.value;
    applyFiltersAndSort();
  });
}

// إدارة السلة
function addToCart(id, openDrawerAfter = false) {
  const item = products.find(p => p.id === id);
  if (!item || !item.inStock) return;
  cart.push(item);
  updateCartUI();

  if (openDrawerAfter) {
    const drawer = document.getElementById("cartDrawer");
    const overlay = document.getElementById("cartOverlay");
    if (drawer && !drawer.classList.contains("open")) {
      drawer.classList.add("open");
      if (overlay) overlay.classList.add("open");
    }
    showCheckoutForm();
  }
}

function buyNow(id) {
  addToCart(id, true);
}

function removeFromCart(index) {
  cart.splice(index, 1);
  updateCartUI();
}

function getCartTotalAmount() {
  return cart.reduce((sum, item) => sum + Number(item.price || 0), 0);
}

function updateCartUI() {
  const countEl = document.getElementById("cartCount");
  if (countEl) countEl.textContent = cart.length;

  const cartItemsDiv = document.getElementById("cartItems");
  const cartTotalEl = document.getElementById("cartTotal");
  const form = document.getElementById("orderForm");

  if (!cartItemsDiv || !cartTotalEl) return;

  if (cart.length === 0) {
    cartItemsDiv.innerHTML = `<p class="empty-msg">سلة المشتريات فارغة حالياً.</p>`;
    cartTotalEl.textContent = "0 ج.م";
    if (form) form.style.display = "none";
    return;
  }

  let total = 0;
  cartItemsDiv.innerHTML = "";
  cart.forEach((item, index) => {
    total += item.price;
    cartItemsDiv.innerHTML += `
      <div class="cart-item">
        <div>
          <strong style="font-size: 0.88rem;">${item.name}</strong>
          <div style="color:#16a34a; font-size:0.85rem; font-weight:800;">${item.price.toLocaleString()} ج.م</div>
        </div>
        <button type="button" onclick="removeFromCart(${index})" style="background:none;border:none;color:#dc2626;font-weight:700;cursor:pointer;">حذف</button>
      </div>
    `;
  });

  cartTotalEl.textContent = `${total.toLocaleString()} ج.م`;
  prepareOrderFormData();
}

function toggleCart() {
  const drawer = document.getElementById("cartDrawer");
  const overlay = document.getElementById("cartOverlay");
  if (drawer) drawer.classList.toggle("open");
  if (overlay) overlay.classList.toggle("open");
}

// تعبئة بيانات المنتجات والإجمالي داخل النموذج
function prepareOrderFormData() {
  const hiddenItems = document.getElementById("hiddenOrderItems");
  const hiddenTotal = document.getElementById("hiddenOrderTotal");
  const total = getCartTotalAmount();

  const itemsSummary = cart.map((item, idx) => `${idx + 1}- ${item.name} (${item.price} ج.م)`).join(" | ");

  if (hiddenItems) hiddenItems.value = itemsSummary;
  if (hiddenTotal) hiddenTotal.value = `${total.toLocaleString()} ج.م`;
}

// فتح نموذج بيانات العميل عند الضغط على إتمام الطلب الآن
function showCheckoutForm() {
  if (cart.length === 0) {
    alert("السلة فارغة! أضف ملابس للسلة أولاً.");
    return;
  }

  prepareOrderFormData();

  const form = document.getElementById("orderForm");
  if (form) {
    form.style.display = "block";
    const nameInput = document.getElementById("custName");
    if (nameInput) nameInput.focus();
  }
}

// إرسال الطلب وتأكيد العملية
function submitOrderForm(e) {
  const form = e.target;
  const name = document.getElementById("custName")?.value.trim() || "";
  const phone = document.getElementById("custPhone")?.value.trim() || "";
  const address = document.getElementById("custAddress")?.value.trim() || "";
  const notes = document.getElementById("custNotes")?.value.trim() || "لا يوجد";

  if (!name || !phone || !address) {
    e.preventDefault();
    alert("من فضلك اكتب الاسم ورقم التليفون والعنوان لإتمام الطلب.");
    return;
  }

  prepareOrderFormData();

  const actionUrl = form.getAttribute("action") || "";
  if (!actionUrl || actionUrl.includes("ضع_الكود_بتاعك_هنا")) {
    e.preventDefault();
    const summary = document.getElementById("hiddenOrderItems")?.value || "";
    const totalText = document.getElementById("hiddenOrderTotal")?.value || "0 ج.م";

    alert(
      `شكراً لطلبك من Asser Ahmed Store!\n` +
      `الاسم: ${name}\n` +
      `التليفون: ${phone}\n` +
      `العنوان: ${address}\n` +
      `ملاحظات: ${notes}\n` +
      `المنتجات: ${summary}\n` +
      `الإجمالي: ${totalText}`
    );

    form.reset();
    form.style.display = "none";
    cart = [];
    updateCartUI();
    toggleCart();
    return;
  }

  setTimeout(() => {
    cart = [];
    updateCartUI();
    form.reset();
    form.style.display = "none";
  }, 500);
}

function checkout() {
  showCheckoutForm();
}

document.addEventListener("DOMContentLoaded", () => {
  const orderForm = document.getElementById("orderForm");
  if (orderForm) {
    orderForm.addEventListener("submit", submitOrderForm);
  }
  applyFiltersAndSort();
});