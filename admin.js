/**
 * Zelmora - Private Admin Dashboard Script (Firebase + Netlify Edition)
 * Direct Firebase Auth & Cloud Firestore Integration
 */

// Global Admin State
let adminData = {
  stock: {},
  orders: [],
  activeOrderFilter: "all",
  orderSearchQuery: "",
  currentUser: null
};

// Toast notification
function showToast(message, type = "success") {
  const container = document.getElementById("toast-container");
  if (!container) return;

  const toast = document.createElement("div");
  const bg = type === "success" ? "bg-emerald-800 text-white" : "bg-rose-800 text-white";
  toast.className = `flex items-center gap-3 px-4 py-3 rounded-lg shadow-lg text-xs font-medium transition-all duration-300 transform translate-y-2 opacity-0 ${bg}`;
  toast.innerHTML = `<span>${message}</span>`;

  container.appendChild(toast);

  setTimeout(() => {
    toast.classList.remove("translate-y-2", "opacity-0");
  }, 10);

  setTimeout(() => {
    toast.classList.add("opacity-0", "translate-y-2");
    setTimeout(() => toast.remove(), 300);
  }, 3500);
}

// -------------------------------------------------------------
// FIREBASE HELPER
// -------------------------------------------------------------
function waitForFirebase(timeoutMs = 3000) {
  if (window.ZelmoraFirebase && window.ZelmoraFirebase.isReady) {
    return Promise.resolve(window.ZelmoraFirebase);
  }
  return new Promise((resolve) => {
    const handler = () => {
      window.removeEventListener("zelmora-firebase-ready", handler);
      resolve(window.ZelmoraFirebase || null);
    };
    window.addEventListener("zelmora-firebase-ready", handler);
    setTimeout(() => resolve(window.ZelmoraFirebase || null), timeoutMs);
  });
}

// -------------------------------------------------------------
// LOAD DASHBOARD DATA & REAL-TIME LISTENERS
// -------------------------------------------------------------
let isOrdersListenerAttached = false;
let isStockListenerAttached = false;

async function loadDashboardData() {
  const fb = await waitForFirebase();
  if (!fb || !fb.db) {
    showToast("Connecting to Firebase...", "error");
    return;
  }

  // 1. Attach Real-time Stock Listener
  if (!isStockListenerAttached) {
    isStockListenerAttached = true;
    try {
      fb.onSnapshot(fb.collection(fb.db, "products"), (snapshot) => {
        snapshot.forEach((doc) => {
          const data = doc.data();
          if (data && data.stock !== undefined) {
            adminData.stock[doc.id] = Number(data.stock);
          }
        });
        renderOverviewStats();
        renderStockManagementTable();
      }, (err) => {
        console.warn("[Admin Firestore] Products listener warning:", err);
      });
    } catch (e) {
      console.warn("Could not attach stock snapshot listener:", e);
    }
  }

  // Initial read for products
  try {
    const prodSnap = await fb.getDocs(fb.collection(fb.db, "products"));
    prodSnap.forEach((doc) => {
      const data = doc.data();
      if (data && data.stock !== undefined) {
        adminData.stock[doc.id] = Number(data.stock);
      }
    });
  } catch (err) {
    console.warn("Error fetching products:", err);
  }

  // Auto-sync products from script.js catalog if missing in Firestore
  await ensureCatalogInFirestore(fb);

  // 2. Attach Real-time Orders Listener
  if (!isOrdersListenerAttached) {
    isOrdersListenerAttached = true;
    try {
      const ordersRef = fb.collection(fb.db, "orders");
      fb.onSnapshot(ordersRef, (snapshot) => {
        const list = [];
        snapshot.forEach((doc) => {
          list.push({ id: doc.id, ...doc.data() });
        });
        // Sort newest first
        list.sort((a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0));
        adminData.orders = list;
        renderOverviewStats();
        renderOrdersList();
      }, (err) => {
        console.warn("[Admin Firestore] Orders listener error:", err);
      });
    } catch (e) {
      console.warn("Could not attach orders listener:", e);
    }
  }

  renderOverviewStats();
  renderStockManagementTable();
  renderOrdersList();
}

// Ensure every product registered in script.js has a corresponding Firestore document
async function ensureCatalogInFirestore(fb) {
  const products = window.ZELMORA_PRODUCTS || [];
  for (const p of products) {
    if (adminData.stock[p.id] === undefined) {
      try {
        const prodRef = fb.doc(fb.db, "products", p.id);
        const snap = await fb.getDoc(prodRef);
        if (!snap.exists()) {
          const defaultStock = 5;
          await fb.setDoc(prodRef, {
            id: p.id,
            name: p.name,
            category: p.category,
            price: p.price,
            image: p.image,
            stock: defaultStock,
            fabric: p.fabric || "",
            page: p.page || "",
            newArrival: !!p.newArrival
          }, { merge: true });
          adminData.stock[p.id] = defaultStock;
        } else {
          const data = snap.data();
          adminData.stock[p.id] = data && data.stock !== undefined ? Number(data.stock) : 5;
        }
      } catch (err) {
        console.warn(`Could not sync product ${p.id} to Firestore:`, err);
      }
    }
  }
}

// -------------------------------------------------------------
// RENDER OVERVIEW STATS
// -------------------------------------------------------------
function renderOverviewStats() {
  const products = window.ZELMORA_PRODUCTS || [];
  const totalProducts = products.length;

  let totalStockCount = 0;
  let outOfStockCount = 0;

  products.forEach(p => {
    const s = adminData.stock[p.id] !== undefined ? adminData.stock[p.id] : 0;
    totalStockCount += s;
    if (s <= 0) outOfStockCount++;
  });

  const totalOrders = adminData.orders.length;
  const totalRevenue = adminData.orders
    .filter(o => o.status !== "Cancelled")
    .reduce((sum, o) => sum + (o.total || 0), 0);

  const statProducts = document.getElementById("stat-total-products");
  const statStock = document.getElementById("stat-total-stock");
  const statOutStock = document.getElementById("stat-out-stock");
  const statOrders = document.getElementById("stat-total-orders");
  const statRevenue = document.getElementById("stat-total-revenue");

  if (statProducts) statProducts.innerText = totalProducts;
  if (statStock) statStock.innerText = `${totalStockCount} units`;
  if (statOutStock) statOutStock.innerText = outOfStockCount;
  if (statOrders) statOrders.innerText = totalOrders;
  if (statRevenue) statRevenue.innerText = `Rs. ${totalRevenue.toLocaleString()}`;
}

// -------------------------------------------------------------
// RENDER STOCK MANAGEMENT TABLE
// -------------------------------------------------------------
function renderStockManagementTable() {
  const container = document.getElementById("stock-items-container");
  if (!container) return;

  const products = window.ZELMORA_PRODUCTS || [];

  if (products.length === 0) {
    container.innerHTML = `<p class="text-stone-500 text-sm p-4">No products registered yet in script.js</p>`;
    return;
  }

  container.innerHTML = products.map(product => {
    const currentStock = adminData.stock[product.id] !== undefined ? adminData.stock[product.id] : 0;
    const isOut = currentStock <= 0;

    return `
      <div class="p-4 sm:p-5 bg-white border border-stone-200 rounded-xl shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4 transition-all hover:border-amber-700/30">
        <!-- Product Info -->
        <div class="flex items-center gap-4">
          <img 
            src="${product.image}" 
            alt="${product.name}" 
            class="w-16 h-20 object-cover rounded-lg bg-stone-100 border border-stone-200 ${isOut ? "grayscale" : ""}"
          />
          <div>
            <div class="flex items-center gap-2 flex-wrap">
              <h4 class="font-serif font-bold text-stone-900 text-base">${product.name}</h4>
              ${product.newArrival ? `<span class="px-2 py-0.5 text-[10px] font-bold uppercase bg-amber-100 text-amber-900 rounded">New</span>` : ""}
            </div>
            <p class="text-xs text-stone-500 mt-0.5">
              Category: <span class="capitalize font-medium text-stone-700">${product.category}</span> &bull; 
              Page: <a href="${product.page}" target="_blank" class="text-amber-800 underline">${product.page}</a>
            </p>
            <p class="text-xs font-semibold text-stone-900 mt-1">
              Price: Rs. ${product.price.toLocaleString()}
            </p>
          </div>
        </div>

        <!-- Stock Actions -->
        <div class="flex items-center gap-3 self-end md:self-center flex-wrap">
          <div class="text-right mr-2">
            <span class="text-[11px] uppercase tracking-wider text-stone-500 block">Status</span>
            <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold ${
              isOut 
                ? "bg-rose-100 text-rose-800 border border-rose-200" 
                : "bg-emerald-100 text-emerald-800 border border-emerald-200"
            }">
              ${isOut ? "OUT OF STOCK" : `In Stock (${currentStock})`}
            </span>
          </div>

          <div class="flex items-center gap-2">
            <input 
              type="number" 
              id="stock-input-${product.id}" 
              value="${currentStock}" 
              min="0" 
              class="w-20 px-3 py-2 text-center text-sm font-semibold border border-stone-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-700 bg-stone-50"
            />
            <button 
              id="update-stock-btn-${product.id}"
              onclick="updateProductStock('${product.id}')" 
              class="px-4 py-2 bg-stone-900 hover:bg-stone-800 text-white rounded-lg text-xs font-semibold tracking-wide transition-all shadow-xs hover:shadow cursor-pointer flex items-center gap-1.5"
            >
              <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"></path></svg>
              Update Stock
            </button>
          </div>
        </div>
      </div>
    `;
  }).join("");
}

// -------------------------------------------------------------
// UPDATE STOCK IN CLOUD FIRESTORE
// -------------------------------------------------------------
window.updateProductStock = async function(productId) {
  const fb = await waitForFirebase();
  if (!fb || !fb.db) {
    showToast("Firebase database not available", "error");
    return;
  }

  const input = document.getElementById(`stock-input-${productId}`);
  if (!input) return;

  const newStock = parseInt(input.value, 10);
  if (isNaN(newStock) || newStock < 0) {
    alert("Please enter a valid stock quantity (0 or greater).");
    return;
  }

  const product = window.ZELMORA_PRODUCTS.find(p => p.id === productId);
  const prodName = product ? product.name : productId;
  const btn = document.getElementById(`update-stock-btn-${productId}`);

  if (btn) {
    btn.disabled = true;
    btn.innerText = "Saving...";
  }

  try {
    const prodRef = fb.doc(fb.db, "products", productId);
    await fb.setDoc(prodRef, {
      id: productId,
      name: prodName,
      stock: newStock,
      updatedAt: new Date().toISOString()
    }, { merge: true });

    adminData.stock[productId] = newStock;
    showToast(`Stock for ${prodName} updated to ${newStock} units in Firestore!`);
    renderOverviewStats();
    renderStockManagementTable();
  } catch (err) {
    console.error("Error updating stock in Firestore:", err);
    showToast("Failed to update stock in Firestore", "error");
  } finally {
    if (btn) {
      btn.disabled = false;
      btn.innerHTML = `
        <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"></path></svg>
        Update Stock
      `;
    }
  }
};

// -------------------------------------------------------------
// RENDER ORDERS LIST
// -------------------------------------------------------------
function renderOrdersList() {
  const container = document.getElementById("orders-container");
  if (!container) return;

  let orders = [...adminData.orders];

  // Filter by status tab
  if (adminData.activeOrderFilter !== "all") {
    orders = orders.filter(o => o.status && o.status.toLowerCase() === adminData.activeOrderFilter.toLowerCase());
  }

  // Filter by search query
  if (adminData.orderSearchQuery.trim()) {
    const q = adminData.orderSearchQuery.toLowerCase().trim();
    orders = orders.filter(o =>
      (o.id && o.id.toLowerCase().includes(q)) ||
      (o.orderId && o.orderId.toLowerCase().includes(q)) ||
      (o.customerName && o.customerName.toLowerCase().includes(q)) ||
      (o.phone && o.phone.toLowerCase().includes(q)) ||
      (o.karachiArea && o.karachiArea.toLowerCase().includes(q)) ||
      (o.productName && o.productName.toLowerCase().includes(q))
    );
  }

  if (orders.length === 0) {
    container.innerHTML = `
      <div class="py-12 text-center text-stone-500 bg-white rounded-xl border border-stone-200">
        <svg class="w-12 h-12 mx-auto text-stone-300 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"></path></svg>
        <p class="font-medium text-stone-800">No orders found</p>
        <p class="text-xs text-stone-400 mt-1">Customer orders placed through the website will appear here live in real-time.</p>
      </div>
    `;
    return;
  }

  container.innerHTML = orders.map(order => {
    const formattedDate = order.createdAt ? new Date(order.createdAt).toLocaleString("en-PK", {
      dateStyle: "medium",
      timeStyle: "short"
    }) : "Recent";

    const cleanPhone = (order.phone || "").replace(/[^0-9]/g, "");
    const waLink = `https://wa.me/92${cleanPhone.startsWith("0") ? cleanPhone.slice(1) : cleanPhone}`;
    const displayId = order.orderId || order.id;

    return `
      <div class="p-5 bg-white border border-stone-200 rounded-xl shadow-xs hover:border-amber-700/40 transition-all flex flex-col gap-4">
        <!-- Header row -->
        <div class="flex flex-wrap items-center justify-between gap-2 border-b border-stone-100 pb-3">
          <div class="flex items-center gap-3">
            <span class="px-2.5 py-1 bg-stone-900 text-amber-400 text-xs font-mono font-bold rounded">${displayId}</span>
            <span class="text-xs text-stone-500">${formattedDate}</span>
          </div>

          <div class="flex items-center gap-2">
            <span class="text-xs text-stone-500 font-medium">Status:</span>
            <select 
              onchange="changeOrderStatus('${order.id}', this.value)"
              class="text-xs font-semibold rounded-lg px-2.5 py-1 border border-stone-300 bg-stone-50 focus:ring-1 focus:ring-amber-700"
            >
              <option value="New" ${order.status === "New" ? "selected" : ""}>New</option>
              <option value="Confirmed" ${order.status === "Confirmed" ? "selected" : ""}>Confirmed</option>
              <option value="Shipped" ${order.status === "Shipped" ? "selected" : ""}>Shipped</option>
              <option value="Completed" ${order.status === "Completed" ? "selected" : ""}>Completed</option>
              <option value="Cancelled" ${order.status === "Cancelled" ? "selected" : ""}>Cancelled</option>
            </select>
          </div>
        </div>

        <!-- Body Info -->
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
          <!-- Product & Total -->
          <div class="bg-stone-50 p-3.5 rounded-lg border border-stone-200/60">
            <p class="text-[11px] font-bold uppercase tracking-wider text-stone-500 mb-1">Item Ordered</p>
            <p class="font-serif font-bold text-stone-900 text-sm">${order.productName || order.productId}</p>
            <div class="flex items-center justify-between mt-2 pt-2 border-t border-stone-200">
              <span class="text-stone-600">Quantity: <strong>${order.quantity}</strong> &times; Rs. ${(order.price || 0).toLocaleString()}</span>
              <span class="font-bold text-stone-900 text-sm">Total: Rs. ${(order.total || 0).toLocaleString()}</span>
            </div>
          </div>

          <!-- Customer details -->
          <div class="bg-stone-50 p-3.5 rounded-lg border border-stone-200/60 flex flex-col justify-between">
            <div>
              <p class="text-[11px] font-bold uppercase tracking-wider text-stone-500 mb-1">Customer Information</p>
              <p class="font-semibold text-stone-900 text-sm">${order.customerName}</p>
              <p class="text-stone-600 mt-0.5">
                Area: <strong class="text-amber-900">${order.karachiArea}</strong>
              </p>
              <p class="text-stone-500 mt-1 line-clamp-2">${order.address}</p>
            </div>
            
            <div class="mt-3 pt-2 border-t border-stone-200 flex items-center justify-between">
              <span class="text-stone-700 font-mono font-medium">${order.phone}</span>
              <a 
                href="${waLink}" 
                target="_blank" 
                class="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-1 rounded hover:bg-emerald-100 transition-colors"
              >
                <svg class="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24"><path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.711 2.598 2.664-.699c.974.531 1.77.82 2.796.821 3.182 0 5.768-2.587 5.768-5.767 0-3.18-2.585-5.766-5.768-5.766zm9.969 5.766c0 5.514-4.486 10-10 10-1.802 0-3.488-.482-4.949-1.32l-5.051 1.384 1.385-5.053c-.838-1.461-1.32-3.147-1.32-4.949 0-5.514 4.486-10 10-10s10 4.486 10 10z"/></svg>
                Chat on WhatsApp
              </a>
            </div>
          </div>
        </div>

        <!-- Cancellation & Stock Restore Action -->
        ${order.status === "Cancelled" ? `
          <div class="p-3 bg-rose-50 border border-rose-200 rounded-lg flex items-center justify-between flex-wrap gap-2 text-xs">
            <span class="text-rose-800 font-medium">
              Order marked as Cancelled.
              ${order.stockRestored ? "<strong>(Stock has been restored to Firestore inventory)</strong>" : ""}
            </span>
            ${!order.stockRestored ? `
              <button 
                onclick="restoreOrderStock('${order.id}')" 
                class="px-3 py-1.5 bg-rose-800 hover:bg-rose-900 text-white rounded font-semibold tracking-wide transition-all shadow-xs cursor-pointer"
              >
                Restore ${order.quantity} units to Stock
              </button>
            ` : ""}
          </div>
        ` : ""}
      </div>
    `;
  }).join("");
}

// -------------------------------------------------------------
// CHANGE ORDER STATUS IN FIRESTORE
// -------------------------------------------------------------
window.changeOrderStatus = async function(docId, newStatus) {
  const fb = await waitForFirebase();
  if (!fb || !fb.db) return;

  try {
    const orderRef = fb.doc(fb.db, "orders", docId);
    await fb.updateDoc(orderRef, {
      status: newStatus,
      updatedAt: new Date().toISOString()
    });

    const o = adminData.orders.find(ord => ord.id === docId);
    if (o) o.status = newStatus;

    showToast(`Order status updated to "${newStatus}" in Firestore.`);
    renderOverviewStats();
    renderOrdersList();
  } catch (err) {
    console.error("Error updating status in Firestore:", err);
    showToast("Error updating order status", "error");
  }
};

// -------------------------------------------------------------
// RESTORE STOCK FOR CANCELLED ORDER IN FIRESTORE
// -------------------------------------------------------------
window.restoreOrderStock = async function(docId) {
  const fb = await waitForFirebase();
  if (!fb || !fb.db) return;

  const order = adminData.orders.find(o => o.id === docId);
  if (!order) return;

  if (!confirm(`Are you sure you want to restore ${order.quantity} units of stock for ${order.productName || order.productId}?`)) {
    return;
  }

  try {
    const prodRef = fb.doc(fb.db, "products", order.productId);
    const orderRef = fb.doc(fb.db, "orders", docId);

    // Atomically increment product stock and mark order.stockRestored = true
    await fb.runTransaction(fb.db, async (transaction) => {
      const prodSnap = await transaction.get(prodRef);
      let currentStock = 0;
      if (prodSnap.exists()) {
        const pData = prodSnap.data();
        currentStock = pData && pData.stock !== undefined ? Number(pData.stock) : 0;
      }
      const newStock = currentStock + Number(order.quantity);

      transaction.set(prodRef, { stock: newStock }, { merge: true });
      transaction.update(orderRef, { stockRestored: true });
    });

    order.stockRestored = true;
    showToast(`Restored ${order.quantity} units to inventory!`);
    await loadDashboardData();
  } catch (err) {
    console.error("Error restoring stock in Firestore:", err);
    showToast("Failed to restore stock in Firestore", "error");
  }
};

// -------------------------------------------------------------
// ADMIN LOGOUT (FIREBASE AUTH)
// -------------------------------------------------------------
window.adminLogout = async function() {
  const fb = await waitForFirebase();
  if (fb && fb.auth) {
    try {
      await fb.signOut(fb.auth);
    } catch (e) {
      console.warn("SignOut error:", e);
    }
  }
  window.location.href = "admin-login.html";
};

// -------------------------------------------------------------
// INITIALIZE ADMIN PANEL
// -------------------------------------------------------------
document.addEventListener("DOMContentLoaded", async () => {
  const fb = await waitForFirebase();
  if (!fb || !fb.auth) {
    console.warn("Firebase Auth unavailable");
    return;
  }

  // Enforce Firebase Auth protection on admin.html
  fb.onAuthStateChanged(fb.auth, async (user) => {
    if (!user) {
      window.location.href = "admin-login.html";
      return;
    }

    adminData.currentUser = user;
    const userEmailDisplay = document.getElementById("admin-user-email");
    if (userEmailDisplay && user.email) {
      userEmailDisplay.innerText = user.email;
    }

    // Load initial dashboard data
    await loadDashboardData();
  });

  // Setup order search & tab filters
  const searchInput = document.getElementById("admin-order-search");
  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      adminData.orderSearchQuery = e.target.value;
      renderOrdersList();
    });
  }

  const tabBtns = document.querySelectorAll(".order-tab-btn");
  tabBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      tabBtns.forEach(b => {
        b.classList.remove("bg-stone-900", "text-white");
        b.classList.add("bg-stone-100", "text-stone-600");
      });
      btn.classList.remove("bg-stone-100", "text-stone-600");
      btn.classList.add("bg-stone-900", "text-white");

      adminData.activeOrderFilter = btn.getAttribute("data-status") || "all";
      renderOrdersList();
    });
  });
});
