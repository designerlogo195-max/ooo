/**
 * Zelmora - Premium Ladies Fashion & Luxury Suits
 * Central Product Catalog, Live Stock Engine & Order Flow
 * WhatsApp Order Line: +92 323 2974451
 */

// -------------------------------------------------------------
// 1. CENTRAL PRODUCT REGISTRY
// -------------------------------------------------------------
window.ZELMORA_PRODUCTS = [
  {
    id: "zara",
    page: "zara.html",
    name: "Zara Velvet Embroidered Winter Suit",
    category: "winter",
    price: 4500,
    image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=900&q=80",
    description: "Exquisite 3-piece heavy embroidered micro velvet suit featuring handcrafted tilla and zari work on neckline, daman and sleeves with pure silk dupatta and dyed trouser.",
    fabric: "Premium Micro Velvet 9000 with Silk Dupatta",
    size: "Unstitched (Includes 3.5m Shirt, 2.5m Trouser, 2.5m Dupatta)",
    newArrival: true,
    highlights: ["Hand-crafted Zari Work", "Pure Silk Dupatta", "Rich Winter Dye", "Export Quality"]
  },
  {
    id: "ayesha",
    page: "ayesha.html",
    name: "Ayesha Chiffon Festive Luxury Suit",
    category: "summer",
    price: 5200,
    image: "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=900&q=80",
    description: "Graceful pastel pure crinkle chiffon 3-piece luxury ensemble with sequin embellishments, organza border work and matching embroidered chiffon dupatta.",
    fabric: "Pure Crinkle Chiffon with Raw Silk Trouser",
    size: "Unstitched 3-Piece Luxury Ensemble",
    newArrival: true,
    highlights: ["Crinkle Chiffon", "Organza Border Patch", "Sequin Detailing", "Festive Edition"]
  },
  {
    id: "maria",
    page: "maria.html",
    name: "Maria Jacquard Formal Evening Suit",
    category: "winter",
    price: 5800,
    image: "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?auto=format&fit=crop&w=900&q=80",
    description: "Opulent woven jacquard formal suit with metallic threading, embroidered neckline patch, jacquard shawl with tassel finishes, and tailored cambric trouser.",
    fabric: "Royal Woven Jacquard with Heavy Jacquard Shawl",
    size: "Unstitched 3-Piece Standard Cut",
    newArrival: false,
    highlights: ["Metallic Gold Weave", "Heavy Winter Shawl", "Cambric Trouser", "Formal Wear"]
  },
  {
    id: "sana",
    page: "sana.html",
    name: "Sana Lawn Digital Printed 3-Piece",
    category: "summer",
    price: 3400,
    image: "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=900&q=80",
    description: "Vibrant breathable premium Swiss lawn 3-piece suit featuring high-definition floral prints, embroidered neckline organza patti, and lightweight voil dupatta.",
    fabric: "100% Super Fine Swiss Lawn with Voil Dupatta",
    size: "Unstitched 3-Piece with Extra Border Lace",
    newArrival: false,
    highlights: ["100% Swiss Lawn", "Breathable Voil Dupatta", "HD Floral Art", "Organza Lace Included"]
  },
  {
    id: "kayseria",
    page: "kayseria.html",
    name: "Kayseria Pashmina Woolen Shawl Suit",
    category: "winter",
    price: 6200,
    image: "https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&w=900&q=80",
    description: "Traditional Kashmiri style embroidered winter karandi shirt with an ultra-warm reversible digital printed pashmina woolen shawl.",
    fabric: "Winter Karandi Shirt & Trouser with Pashmina Wool Shawl",
    size: "Unstitched 3-Piece Warm Winter Collection",
    newArrival: true,
    highlights: ["Pashmina Wool Shawl", "Kashmiri Motifs", "Warm Karandi Base", "Reversible Shawl Design"]
  },
  {
    id: "khaadi",
    page: "khaadi.html",
    name: "Khaadi Pure Cotton Hand-Loom Suit",
    category: "summer",
    price: 3800,
    image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=900&q=80",
    description: "Timeless artisanal textured cotton hand-loom suit with subtle thread embroidery, handcrafted wooden button accessories, and cotton net dupatta.",
    fabric: "Pure Organic Handloom Cotton with Net Dupatta",
    size: "Unstitched 3-Piece Standard Cut",
    newArrival: false,
    highlights: ["Organic Cotton Handloom", "Textured Weave", "Handmade Buttons", "Net Dupatta"]
  },
  {
    id: "noor",
    page: "noor.html",
    name: "Noor Embroidered Organza Luxury Edition",
    category: "summer",
    price: 6500,
    image: "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=900&q=80",
    description: "Celebratory formal luxury organza suit with hand-embellished pearls, cutwork daman, embroidered sleeves, slip lining included, and scalloped organza dupatta.",
    fabric: "Pure Korean Organza with Dyed Grip Silk Slip & Trouser",
    size: "Unstitched 3-Piece (Includes Inner Slip)",
    newArrival: true,
    highlights: ["Hand-sewn Pearls", "Laser Cutwork Daman", "Includes Grip Silk Slip", "Scalloped Dupatta"]
  },
  {
    id: "bareeze",
    page: "bareeze.html",
    name: "Bareeze Royal Karandi Embroidered Suit",
    category: "winter",
    price: 7200,
    image: "https://images.unsplash.com/photo-1518895949257-7621c3c786d7?auto=format&fit=crop&w=900&q=80",
    description: "Heavily thread-embroidered winter karandi shirt featuring intricate flora motifs across entire front panel, accompanied by embroidered karandi shawl.",
    fabric: "Finest Export Quality Warm Karandi with Embroidered Shawl",
    size: "Unstitched 3-Piece Heavy Formal Cut",
    newArrival: true,
    highlights: ["All-Over Thread Embroidery", "Winter Warmth Karandi", "Matched Shawl", "Royal Luxury"]
  }
];

// WhatsApp Target Number (+92 Pakistan country code)
window.ZELMORA_WHATSAPP_NUMBER = "923232974451";

// Live stock cache initialized from Firestore (NO hardcoded fallback numbers)
window.ZELMORA_STOCK = {};

// -------------------------------------------------------------
// 2. FIREBASE INSTANCE & LIVE STOCK SYNC (FIRESTORE)
// -------------------------------------------------------------
let isFirebaseListenerAttached = false;

function getFirebase() {
  if (window.ZelmoraFirebase && window.ZelmoraFirebase.isReady) {
    return window.ZelmoraFirebase;
  }
  return null;
}

async function waitForFirebase(timeoutMs = 3000) {
  if (window.ZelmoraFirebase && window.ZelmoraFirebase.isReady) {
    return window.ZelmoraFirebase;
  }
  return new Promise((resolve) => {
    const handler = () => {
      window.removeEventListener("zelmora-firebase-ready", handler);
      resolve(window.ZelmoraFirebase || null);
    };
    window.addEventListener("zelmora-firebase-ready", handler);
    setTimeout(() => {
      resolve(window.ZelmoraFirebase || null);
    }, timeoutMs);
  });
}

async function fetchLiveStock() {
  const fb = await waitForFirebase();
  if (!fb || !fb.db) {
    console.warn("[Zelmora] Waiting for Firebase Firestore to connect...");
    updateAllStockElementsInDOM();
    return;
  }

  // Attach real-time snapshot listener on the products collection
  if (!isFirebaseListenerAttached) {
    isFirebaseListenerAttached = true;
    try {
      const prodCollection = fb.collection(fb.db, "products");
      fb.onSnapshot(prodCollection, (snapshot) => {
        snapshot.forEach((doc) => {
          const data = doc.data();
          if (data && data.stock !== undefined) {
            window.ZELMORA_STOCK[doc.id] = Number(data.stock);
          }
        });
        updateAllStockElementsInDOM();
      }, (err) => {
        console.warn("[Zelmora Firestore] Snapshot listener error:", err);
      });
    } catch (err) {
      console.warn("[Zelmora Firestore] Error attaching real-time stock listener:", err);
    }
  }

  // Direct fetch for products from Firestore
  try {
    const querySnapshot = await fb.getDocs(fb.collection(fb.db, "products"));
    querySnapshot.forEach((doc) => {
      const data = doc.data();
      if (data && data.stock !== undefined) {
        window.ZELMORA_STOCK[doc.id] = Number(data.stock);
      }
    });

    // Ensure all 8 catalog products exist in Firestore
    for (const p of window.ZELMORA_PRODUCTS) {
      if (window.ZELMORA_STOCK[p.id] === undefined) {
        const prodRef = fb.doc(fb.db, "products", p.id);
        const snap = await fb.getDoc(prodRef);
        if (snap.exists()) {
          const data = snap.data();
          window.ZELMORA_STOCK[p.id] = data && data.stock !== undefined ? Number(data.stock) : 5;
        } else {
          // Initialize in Firestore with default 5 only if brand new doc
          const initialStock = 5;
          await fb.setDoc(prodRef, {
            id: p.id,
            name: p.name,
            category: p.category,
            price: p.price,
            image: p.image,
            stock: initialStock,
            fabric: p.fabric || "",
            page: p.page || "",
            newArrival: !!p.newArrival
          }, { merge: true });
          window.ZELMORA_STOCK[p.id] = initialStock;
        }
      }
    }

    updateAllStockElementsInDOM();
  } catch (err) {
    console.warn("[Zelmora Firestore] Stock fetch error:", err);
  }
}

function getProductStock(productId) {
  if (window.ZELMORA_STOCK && window.ZELMORA_STOCK[productId] !== undefined && window.ZELMORA_STOCK[productId] !== null) {
    return Number(window.ZELMORA_STOCK[productId]);
  }
  return null; // null represents loading / checking state from Firebase
}

// -------------------------------------------------------------
// 3. PRODUCT CARD BUILDER
// -------------------------------------------------------------
function createProductCardHTML(product) {
  const stock = getProductStock(product.id);
  const isLoading = stock === null;
  const isOutOfStock = !isLoading && stock <= 0;

  let topBadgeHTML = "";
  if (isLoading) {
    topBadgeHTML = `<span class="text-[9px] text-[#777] font-semibold flex items-center bg-white/95 backdrop-blur-xs px-2.5 py-1 rounded-full border border-[#E5E5E5] shadow-xs"><span class="w-1.5 h-1.5 bg-stone-400 rounded-full mr-1.5 animate-pulse"></span> Checking stock...</span>`;
  } else if (isOutOfStock) {
    topBadgeHTML = `<span class="text-[9px] text-[#E74C3C] font-bold flex items-center bg-white/95 backdrop-blur-xs px-2.5 py-1 rounded-full border border-[#E5E5E5] shadow-xs"><span class="w-1.5 h-1.5 bg-[#E74C3C] rounded-full mr-1.5"></span> SOLD OUT</span>`;
  } else {
    topBadgeHTML = `<span class="text-[9px] text-[#27AE60] font-bold flex items-center bg-white/95 backdrop-blur-xs px-2.5 py-1 rounded-full border border-[#E5E5E5] shadow-xs"><span class="w-1.5 h-1.5 bg-[#27AE60] rounded-full mr-1.5"></span> IN STOCK (${stock})</span>`;
  }

  let rowStockHTML = "";
  if (isLoading) {
    rowStockHTML = `<span class="text-[10px] text-[#777] font-medium flex items-center"><span class="w-1.5 h-1.5 bg-stone-400 rounded-full mr-1.5 animate-pulse"></span> Checking stock...</span>`;
  } else if (isOutOfStock) {
    rowStockHTML = `<span class="text-[10px] text-[#E74C3C] font-bold flex items-center"><span class="w-1.5 h-1.5 bg-[#E74C3C] rounded-full mr-1.5"></span> OUT OF STOCK</span>`;
  } else {
    rowStockHTML = `<span class="text-[10px] text-[#27AE60] font-bold flex items-center"><span class="w-1.5 h-1.5 bg-[#27AE60] rounded-full mr-1.5"></span> IN STOCK (${stock})</span>`;
  }

  const newBadgeHTML = product.newArrival
    ? `<span class="bg-[#000] text-white text-[9px] px-2.5 py-1 uppercase tracking-widest font-bold rounded-xs shadow-xs">New Arrival</span>`
    : "";

  const categoryLabel = product.category === "winter" ? "Winter Collection" : "Summer Collection";

  return `
    <article data-product-card="${product.id}" class="group relative flex flex-col bg-white border border-[#E5E5E5] hover:border-[#D4AF37]/60 rounded-xl overflow-hidden shadow-xs hover:shadow-md transition-all duration-300 ${isOutOfStock ? "opacity-75" : ""}">
      <!-- Image Container -->
      <div class="aspect-3/4 bg-[#EEE] overflow-hidden relative border-b border-[#F0F0F0]">
        <a href="${product.page}" class="block w-full h-full">
          <img 
            data-product-img="${product.id}"
            src="${product.image}" 
            alt="${product.name} - Zelmora Ladies Fashion" 
            loading="lazy"
            class="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105 ${isOutOfStock ? "grayscale contrast-125 brightness-90" : ""}"
          />
        </a>

        <!-- Badges Overlay -->
        <div class="absolute top-3 left-3 flex flex-col gap-1.5 z-10">
          ${newBadgeHTML}
          <span class="inline-block px-2 py-0.5 rounded-xs text-[10px] font-semibold tracking-wider bg-black/75 backdrop-blur-xs text-white uppercase">${product.category}</span>
        </div>

        <div data-product-stock-top="${product.id}" class="absolute top-3 right-3 z-10">
          ${topBadgeHTML}
        </div>

        <div data-product-soldout="${product.id}" class="absolute inset-0 bg-black/40 backdrop-blur-[2px] flex items-center justify-center pointer-events-none ${isOutOfStock ? "" : "hidden"}">
          <span class="px-4 py-2 bg-black text-[#E74C3C] border border-[#E74C3C]/60 rounded-md text-[10px] font-bold uppercase tracking-widest shadow-xl">
            SOLD OUT
          </span>
        </div>
      </div>

      <!-- Card Body -->
      <div class="flex flex-col flex-1 p-4.5 sm:p-5">
        <div class="flex justify-between items-start">
          <div class="flex-1 pr-2">
            <p class="text-[10px] text-[#999] uppercase tracking-widest mb-1 font-semibold">
              ${categoryLabel}
            </p>
            <h4 class="text-sm font-semibold text-[#1A1A1A] line-clamp-1 group-hover:text-[#D4AF37] transition-colors">
              <a href="${product.page}">${product.name}</a>
            </h4>
          </div>
          <p class="text-sm font-serif font-bold text-[#1A1A1A] whitespace-nowrap">
            Rs. ${product.price.toLocaleString()}
          </p>
        </div>

        <p class="text-xs text-[#666] line-clamp-2 mt-2 mb-3 leading-relaxed">
          ${product.fabric}
        </p>

        <!-- Stock Indicator Row -->
        <div class="mt-auto pt-3 border-t border-[#F0F0F0] flex items-center justify-between">
          <span data-product-stock-row="${product.id}">
            ${rowStockHTML}
          </span>
          <a href="${product.page}" class="text-[10px] underline underline-offset-4 tracking-widest font-bold uppercase text-[#1A1A1A] hover:text-[#D4AF37] transition-colors">
            View Details
          </a>
        </div>

        <!-- Action Order Button -->
        <div class="mt-3">
          <button 
            data-order-btn="${product.id}"
            onclick="openOrderModal('${product.id}')"
            ${isOutOfStock || isLoading ? "disabled" : ""}
            class="w-full py-2.5 px-3 rounded-lg text-[10px] font-bold uppercase tracking-widest transition-all ${
              isOutOfStock
                ? "bg-[#E5E5E5] text-[#999] cursor-not-allowed"
                : isLoading
                ? "bg-stone-200 text-stone-600 cursor-wait"
                : "bg-[#000] hover:bg-[#333] text-white shadow-xs hover:shadow-md cursor-pointer flex items-center justify-center gap-1.5"
            }"
          >
            ${isOutOfStock ? "Unavailable" : isLoading ? "Checking stock..." : `<svg class="w-3.5 h-3.5 text-[#D4AF37]" fill="currentColor" viewBox="0 0 24 24"><path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.711 2.598 2.664-.699c.974.531 1.77.82 2.796.821 3.182 0 5.768-2.587 5.768-5.767 0-3.18-2.585-5.766-5.768-5.766zm9.969 5.766c0 5.514-4.486 10-10 10-1.802 0-3.488-.482-4.949-1.32l-5.051 1.384 1.385-5.053c-.838-1.461-1.32-3.147-1.32-4.949 0-5.514 4.486-10 10-10s10 4.486 10 10z"/></svg> Order on WhatsApp`}
          </button>
        </div>
      </div>
    </article>
  `;
}

// -------------------------------------------------------------
// 4. RENDER GRIDS ON INDEX.HTML
// -------------------------------------------------------------
function renderProductSections(searchQuery = "", categoryFilter = "all") {
  const allGrid = document.getElementById("all-products-grid");
  const summerGrid = document.getElementById("summer-grid");
  const winterGrid = document.getElementById("winter-grid");
  const newArrivalsGrid = document.getElementById("new-arrivals-grid");

  let filtered = [...window.ZELMORA_PRODUCTS];

  if (searchQuery.trim()) {
    const q = searchQuery.toLowerCase().trim();
    filtered = filtered.filter(p =>
      p.name.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q) ||
      p.fabric.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q)
    );
  }

  if (categoryFilter !== "all") {
    if (categoryFilter === "new") {
      filtered = filtered.filter(p => p.newArrival);
    } else {
      filtered = filtered.filter(p => p.category === categoryFilter);
    }
  }

  // Render All Products Grid
  if (allGrid) {
    if (filtered.length === 0) {
      allGrid.innerHTML = `
        <div class="col-span-full py-16 text-center">
          <div class="inline-flex items-center justify-center w-14 h-14 rounded-full bg-stone-100 text-stone-400 mb-3">
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
          </div>
          <p class="text-base font-medium text-stone-800">No products found matching your search</p>
          <p class="text-xs text-stone-500 mt-1">Try searching for "Winter", "Chiffon", "Velvet", or "Lawn"</p>
        </div>
      `;
    } else {
      allGrid.innerHTML = filtered.map(createProductCardHTML).join("");
    }
  }

  // Render Summer Grid
  if (summerGrid) {
    const summerProducts = window.ZELMORA_PRODUCTS.filter(p => p.category === "summer");
    summerGrid.innerHTML = summerProducts.map(createProductCardHTML).join("");
  }

  // Render Winter Grid
  if (winterGrid) {
    const winterProducts = window.ZELMORA_PRODUCTS.filter(p => p.category === "winter");
    winterGrid.innerHTML = winterProducts.map(createProductCardHTML).join("");
  }

  // Render New Arrivals Grid
  if (newArrivalsGrid) {
    const newProducts = window.ZELMORA_PRODUCTS.filter(p => p.newArrival);
    newArrivalsGrid.innerHTML = newProducts.map(createProductCardHTML).join("");
  }
}

// Update existing DOM elements if stock changes in real-time
function updateAllStockElementsInDOM() {
  window.ZELMORA_PRODUCTS.forEach(product => {
    const stock = getProductStock(product.id);
    const isLoading = stock === null;
    const isOutOfStock = !isLoading && stock <= 0;

    // 1. Top badge elements (using querySelectorAll to update in all grids)
    document.querySelectorAll(`[data-product-stock-top="${product.id}"]`).forEach(el => {
      if (isLoading) {
        el.innerHTML = `<span class="text-[9px] text-[#777] font-semibold flex items-center bg-white/95 backdrop-blur-xs px-2.5 py-1 rounded-full border border-[#E5E5E5] shadow-xs"><span class="w-1.5 h-1.5 bg-stone-400 rounded-full mr-1.5 animate-pulse"></span> Checking stock...</span>`;
      } else if (isOutOfStock) {
        el.innerHTML = `<span class="text-[9px] text-[#E74C3C] font-bold flex items-center bg-white/95 backdrop-blur-xs px-2.5 py-1 rounded-full border border-[#E5E5E5] shadow-xs"><span class="w-1.5 h-1.5 bg-[#E74C3C] rounded-full mr-1.5"></span> SOLD OUT</span>`;
      } else {
        el.innerHTML = `<span class="text-[9px] text-[#27AE60] font-bold flex items-center bg-white/95 backdrop-blur-xs px-2.5 py-1 rounded-full border border-[#E5E5E5] shadow-xs"><span class="w-1.5 h-1.5 bg-[#27AE60] rounded-full mr-1.5"></span> IN STOCK (${stock})</span>`;
      }
    });

    // 2. Bottom row stock indicators
    document.querySelectorAll(`[data-product-stock-row="${product.id}"]`).forEach(el => {
      if (isLoading) {
        el.innerHTML = `<span class="text-[10px] text-[#777] font-medium flex items-center"><span class="w-1.5 h-1.5 bg-stone-400 rounded-full mr-1.5 animate-pulse"></span> Checking stock...</span>`;
      } else if (isOutOfStock) {
        el.innerHTML = `<span class="text-[10px] text-[#E74C3C] font-bold flex items-center"><span class="w-1.5 h-1.5 bg-[#E74C3C] rounded-full mr-1.5"></span> OUT OF STOCK</span>`;
      } else {
        el.innerHTML = `<span class="text-[10px] text-[#27AE60] font-bold flex items-center"><span class="w-1.5 h-1.5 bg-[#27AE60] rounded-full mr-1.5"></span> IN STOCK (${stock})</span>`;
      }
    });

    // 3. Card images grayscale
    document.querySelectorAll(`[data-product-img="${product.id}"]`).forEach(imgEl => {
      if (isOutOfStock) {
        imgEl.classList.add("grayscale", "contrast-125", "brightness-90");
      } else {
        imgEl.classList.remove("grayscale", "contrast-125", "brightness-90");
      }
    });

    // 4. Card container opacity
    document.querySelectorAll(`[data-product-card="${product.id}"]`).forEach(cardEl => {
      if (isOutOfStock) {
        cardEl.classList.add("opacity-75");
      } else {
        cardEl.classList.remove("opacity-75");
      }
    });

    // 5. Sold out overlay
    document.querySelectorAll(`[data-product-soldout="${product.id}"]`).forEach(overlayEl => {
      if (isOutOfStock) {
        overlayEl.classList.remove("hidden");
      } else {
        overlayEl.classList.add("hidden");
      }
    });

    // 6. Action buttons
    document.querySelectorAll(`[data-order-btn="${product.id}"]`).forEach(btnEl => {
      btnEl.disabled = isOutOfStock || isLoading;
      if (isOutOfStock) {
        btnEl.className = "w-full py-2.5 px-3 rounded-lg text-[10px] font-bold uppercase tracking-widest bg-[#E5E5E5] text-[#999] cursor-not-allowed";
        btnEl.innerText = "Unavailable";
      } else if (isLoading) {
        btnEl.className = "w-full py-2.5 px-3 rounded-lg text-[10px] font-bold uppercase tracking-widest bg-stone-200 text-stone-600 cursor-wait";
        btnEl.innerText = "Checking stock...";
      } else {
        btnEl.className = "w-full py-2.5 px-3 rounded-lg text-[10px] font-bold uppercase tracking-widest bg-[#000] hover:bg-[#333] text-white shadow-xs hover:shadow-md cursor-pointer flex items-center justify-center gap-1.5 transition-all";
        btnEl.innerHTML = `<svg class="w-3.5 h-3.5 text-[#D4AF37]" fill="currentColor" viewBox="0 0 24 24"><path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.711 2.598 2.664-.699c.974.531 1.77.82 2.796.821 3.182 0 5.768-2.587 5.768-5.767 0-3.18-2.585-5.766-5.768-5.766zm9.969 5.766c0 5.514-4.486 10-10 10-1.802 0-3.488-.482-4.949-1.32l-5.051 1.384 1.385-5.053c-.838-1.461-1.32-3.147-1.32-4.949 0-5.514 4.486-10 10-10s10 4.486 10 10z"/></svg> Order on WhatsApp`;
      }
    });
  });

  // If on individual product page, update single product stock
  if (window.ZELMORA_CURRENT_PRODUCT_ID) {
    updateIndividualProductPageStock(window.ZELMORA_CURRENT_PRODUCT_ID);
  }
}

// -------------------------------------------------------------
// 5. ORDER MODAL & QUANTITY ENGINE
// -------------------------------------------------------------
let currentOrderState = {
  productId: null,
  quantity: 1,
  maxAvailable: 1
};

window.openOrderModal = async function(productId, preferredQty = 1) {
  const product = window.ZELMORA_PRODUCTS.find(p => p.id === productId);
  if (!product) {
    alert("Product not found");
    return;
  }

  let stock = getProductStock(productId);

  // If stock is not yet loaded into cache, fetch immediately from Firestore
  if (stock === null) {
    const fb = await waitForFirebase();
    if (fb && fb.db) {
      try {
        const snap = await fb.getDoc(fb.doc(fb.db, "products", productId));
        if (snap.exists()) {
          const data = snap.data();
          if (data && data.stock !== undefined) {
            stock = Number(data.stock);
            window.ZELMORA_STOCK[productId] = stock;
            updateAllStockElementsInDOM();
          }
        }
      } catch (err) {
        console.warn("Error fetching product stock for modal:", err);
      }
    }
  }

  if (stock === null) {
    alert("Checking stock in database. Please try again in a moment.");
    return;
  }

  if (stock <= 0) {
    alert("Sorry, this product is currently OUT OF STOCK and cannot be ordered.");
    return;
  }

  currentOrderState.productId = productId;
  currentOrderState.maxAvailable = stock;
  currentOrderState.quantity = Math.min(preferredQty, stock);

  // Fill modal fields
  const modal = document.getElementById("order-modal");
  const modalProdName = document.getElementById("modal-product-name");
  const modalProdPrice = document.getElementById("modal-product-price");
  const modalProdImage = document.getElementById("modal-product-image");
  const modalStockLabel = document.getElementById("modal-stock-label");
  const modalQtyDisplay = document.getElementById("modal-qty-display");
  const modalTotalPrice = document.getElementById("modal-total-price");
  const errorBox = document.getElementById("modal-error-box");

  if (errorBox) errorBox.classList.add("hidden");

  if (modalProdName) modalProdName.innerText = product.name;
  if (modalProdPrice) modalProdPrice.innerText = `Rs. ${product.price.toLocaleString()}`;
  if (modalProdImage) modalProdImage.src = product.image;
  if (modalStockLabel) modalStockLabel.innerText = `${stock} items available`;
  if (modalQtyDisplay) modalQtyDisplay.innerText = currentOrderState.quantity;
  if (modalTotalPrice) modalTotalPrice.innerText = `Rs. ${(product.price * currentOrderState.quantity).toLocaleString()}`;

  // Reset order button state
  const submitBtn = document.getElementById("modal-submit-btn");
  if (submitBtn) {
    submitBtn.disabled = false;
    submitBtn.innerHTML = `
      <svg class="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 24 24"><path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.711 2.598 2.664-.699c.974.531 1.77.82 2.796.821 3.182 0 5.768-2.587 5.768-5.767 0-3.18-2.585-5.766-5.768-5.766zm9.969 5.766c0 5.514-4.486 10-10 10-1.802 0-3.488-.482-4.949-1.32l-5.051 1.384 1.385-5.053c-.838-1.461-1.32-3.147-1.32-4.949 0-5.514 4.486-10 10-10s10 4.486 10 10z"/></svg>
      Place Order on WhatsApp
    `;
  }

  if (modal) {
    modal.style.display = "flex";
    modal.classList.remove("hidden");
    modal.classList.add("flex");
    document.body.style.overflow = "hidden";
  }
};

window.closeOrderModal = function() {
  const modal = document.getElementById("order-modal");
  if (modal) {
    modal.style.display = "none";
    modal.classList.add("hidden");
    modal.classList.remove("flex");
    document.body.style.overflow = "";
  }
};

window.changeOrderQuantity = function(delta) {
  const product = window.ZELMORA_PRODUCTS.find(p => p.id === currentOrderState.productId);
  if (!product) return;

  const maxStock = currentOrderState.maxAvailable;
  const newQty = currentOrderState.quantity + delta;

  if (newQty < 1) return;

  if (newQty > maxStock) {
    alert(`Only ${maxStock} item${maxStock > 1 ? "s are" : " is"} available.`);
    return;
  }

  currentOrderState.quantity = newQty;

  const modalQtyDisplay = document.getElementById("modal-qty-display");
  const modalTotalPrice = document.getElementById("modal-total-price");

  if (modalQtyDisplay) modalQtyDisplay.innerText = currentOrderState.quantity;
  if (modalTotalPrice) modalTotalPrice.innerText = `Rs. ${(product.price * currentOrderState.quantity).toLocaleString()}`;
};

// Toggle manual area input when "Other" is chosen
window.handleKarachiAreaChange = function() {
  const select = document.getElementById("order-karachi-area");
  const customContainer = document.getElementById("custom-area-container");
  const customInput = document.getElementById("order-custom-area");

  if (select && customContainer) {
    if (select.value === "Other") {
      customContainer.classList.remove("hidden");
      if (customInput) customInput.focus();
    } else {
      customContainer.classList.add("hidden");
    }
  }
};

// -------------------------------------------------------------
// 6. ORDER SUBMISSION & WHATSAPP REDIRECTION
// -------------------------------------------------------------
window.submitZelmoraOrder = async function(e) {
  if (e) e.preventDefault();

  const product = window.ZELMORA_PRODUCTS.find(p => p.id === currentOrderState.productId);
  if (!product) return;

  const nameInput = document.getElementById("order-name");
  const phoneInput = document.getElementById("order-phone");
  const areaSelect = document.getElementById("order-karachi-area");
  const customAreaInput = document.getElementById("order-custom-area");
  const addressInput = document.getElementById("order-address");
  const submitBtn = document.getElementById("modal-submit-btn");

  const name = nameInput ? nameInput.value.trim() : "";
  const phone = phoneInput ? phoneInput.value.trim() : "";
  let area = areaSelect ? areaSelect.value : "";
  if (area === "Other" && customAreaInput) {
    area = customAreaInput.value.trim();
  }
  const address = addressInput ? addressInput.value.trim() : "";

  // Validation
  if (!name) {
    showModalError("Please enter your full name.");
    return;
  }
  if (!phone || phone.length < 10) {
    showModalError("Please provide a valid Pakistani mobile number (e.g. 0323XXXXXXX).");
    return;
  }
  if (!area) {
    showModalError("Please select or enter your Karachi area.");
    return;
  }
  if (!address || address.length < 5) {
    showModalError("Please provide your complete street/house address for delivery.");
    return;
  }

  // Button loading state
  if (submitBtn) {
    submitBtn.disabled = true;
    submitBtn.innerHTML = `
      <svg class="animate-spin -ml-1 mr-2 h-4 w-4 text-white inline-block" fill="none" viewBox="0 0 24 24">
        <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
        <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
      </svg>
      Validating stock & placing order...
    `;
  }

  try {
    const fb = await waitForFirebase();
    const orderId = `ZLM-${Math.floor(100000 + Math.random() * 900000)}`;
    const totalAmount = product.price * currentOrderState.quantity;
    let finalRemainingStock = 0;

    if (fb && fb.db) {
      const prodRef = fb.doc(fb.db, "products", product.id);
      const orderRef = fb.doc(fb.db, "orders", orderId);

      // Atomic Cloud Firestore transaction to guarantee no overselling
      await fb.runTransaction(fb.db, async (transaction) => {
        const prodSnap = await transaction.get(prodRef);
        let currentDbStock = 0;

        if (!prodSnap.exists()) {
          const err = new Error(`INSUFFICIENT_STOCK:0`);
          throw err;
        } else {
          const pData = prodSnap.data();
          currentDbStock = pData && pData.stock !== undefined ? Number(pData.stock) : 0;
        }

        if (currentDbStock < currentOrderState.quantity) {
          const err = new Error(`INSUFFICIENT_STOCK:${currentDbStock}`);
          throw err;
        }

        finalRemainingStock = currentDbStock - currentOrderState.quantity;

        // 1. Update product live stock in Firestore
        transaction.update(prodRef, {
          stock: finalRemainingStock,
          updatedAt: new Date().toISOString()
        });

        // 2. Save order document in Firestore
        transaction.set(orderRef, {
          orderId,
          productId: product.id,
          productName: product.name,
          price: product.price,
          quantity: currentOrderState.quantity,
          total: totalAmount,
          customerName: name,
          phone,
          karachiArea: area,
          address,
          status: "New",
          createdAt: new Date().toISOString(),
          stockRestored: false
        });
      });
    } else {
      const currentStock = getProductStock(product.id) || 0;
      if (currentStock < currentOrderState.quantity) {
        throw new Error(`INSUFFICIENT_STOCK:${currentStock}`);
      }
      finalRemainingStock = Math.max(0, currentStock - currentOrderState.quantity);
    }

    // Success! Update local stock cache immediately
    window.ZELMORA_STOCK[product.id] = finalRemainingStock;
    updateAllStockElementsInDOM();

    // Generate WhatsApp text formatted as required
    const waText = 
`ZELMORA NEW ORDER

Order ID: ${orderId}
Product: ${product.name}
Quantity: ${currentOrderState.quantity}
Price: Rs. ${product.price.toLocaleString()}
Total: Rs. ${totalAmount.toLocaleString()}

Customer Name: ${name}
Phone: ${phone}
Karachi Area: ${area}

Address:
${address}

Please confirm my order.`;

    const encodedMsg = encodeURIComponent(waText);
    const waUrl = `https://wa.me/${window.ZELMORA_WHATSAPP_NUMBER}?text=${encodedMsg}`;

    // Close order modal
    window.closeOrderModal();

    // Show Success Modal
    showOrderSuccessNotification({
      orderId,
      productName: product.name,
      quantity: currentOrderState.quantity,
      totalAmount,
      customerName: name,
      waUrl
    });

    // Open WhatsApp automatically
    window.open(waUrl, "_blank");

  } catch (err) {
    console.error("Order submission failed:", err);
    let errMsg = "Sorry, this product is no longer available in the selected quantity.";
    if (err && err.message && err.message.startsWith("INSUFFICIENT_STOCK:")) {
      const avail = parseInt(err.message.split(":")[1], 10);
      if (avail <= 0) {
        errMsg = "Sorry, this product is currently OUT OF STOCK.";
      } else {
        errMsg = `Only ${avail} item${avail > 1 ? "s are" : " is"} available. Please adjust your order quantity.`;
      }
    }
    showModalError(errMsg);
    if (submitBtn) {
      submitBtn.disabled = false;
      submitBtn.innerText = "Place Order on WhatsApp";
    }
    // Refresh stock from Firestore to stay in sync
    await fetchLiveStock();
  }
};

function showModalError(message) {
  const errorBox = document.getElementById("modal-error-box");
  if (errorBox) {
    errorBox.innerText = message;
    errorBox.classList.remove("hidden");
  } else {
    alert(message);
  }
}

function showOrderSuccessNotification(orderInfo) {
  const modal = document.getElementById("success-modal");
  if (!modal) return;

  const idEl = document.getElementById("success-order-id");
  const prodEl = document.getElementById("success-product");
  const totalEl = document.getElementById("success-total");
  const waLink = document.getElementById("success-wa-btn");

  if (idEl) idEl.innerText = orderInfo.orderId;
  if (prodEl) prodEl.innerText = `${orderInfo.quantity}x ${orderInfo.productName}`;
  if (totalEl) totalEl.innerText = `Rs. ${orderInfo.totalAmount.toLocaleString()}`;
  if (waLink) waLink.href = orderInfo.waUrl;

  modal.style.display = "flex";
  modal.classList.remove("hidden");
  modal.classList.add("flex");
  document.body.style.overflow = "hidden";
}

window.closeSuccessModal = function() {
  const modal = document.getElementById("success-modal");
  if (modal) {
    modal.style.display = "none";
    modal.classList.add("hidden");
    modal.classList.remove("flex");
    document.body.style.overflow = "";
  }
};

// -------------------------------------------------------------
// 7. INDIVIDUAL PRODUCT PAGE INITIALIZER
// -------------------------------------------------------------
function updateIndividualProductPageStock(productId) {
  const product = window.ZELMORA_PRODUCTS.find(p => p.id === productId);
  if (!product) return;

  const stock = getProductStock(productId);
  const isLoading = stock === null;
  const isOutOfStock = !isLoading && stock <= 0;

  const badge = document.getElementById("single-stock-badge");
  const orderBtn = document.getElementById("single-order-btn");
  const mainImg = document.getElementById("single-main-image");
  const qtyInput = document.getElementById("single-qty-input");
  const stockCountSpan = document.getElementById("single-stock-count");

  if (stockCountSpan) {
    if (isLoading) {
      stockCountSpan.innerText = "Checking database...";
      stockCountSpan.className = "text-stone-500 font-medium";
    } else if (isOutOfStock) {
      stockCountSpan.innerText = "0 (Out of stock)";
      stockCountSpan.className = "text-rose-700 font-bold";
    } else {
      stockCountSpan.innerText = `${stock} items available`;
      stockCountSpan.className = "text-emerald-700 font-bold";
    }
  }

  if (badge) {
    if (isLoading) {
      badge.className = "inline-flex items-center px-3 py-1 rounded-full text-[10px] font-semibold tracking-wider bg-stone-100 text-stone-600 border border-stone-300";
      badge.innerHTML = `<span class="w-1.5 h-1.5 bg-stone-400 rounded-full mr-1.5 animate-pulse"></span> Checking stock...`;
    } else if (isOutOfStock) {
      badge.className = "inline-flex items-center px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-[#E74C3C]/10 text-[#E74C3C] border border-[#E74C3C]/30";
      badge.innerHTML = `<span class="w-1.5 h-1.5 bg-[#E74C3C] rounded-full mr-1.5"></span> OUT OF STOCK`;
    } else {
      badge.className = "inline-flex items-center px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-[#27AE60]/10 text-[#27AE60] border border-[#27AE60]/30";
      badge.innerHTML = `<span class="w-1.5 h-1.5 bg-[#27AE60] rounded-full mr-1.5"></span> IN STOCK (${stock})`;
    }
  }

  if (mainImg) {
    if (isOutOfStock) {
      mainImg.classList.add("grayscale", "contrast-125", "brightness-90");
    } else {
      mainImg.classList.remove("grayscale", "contrast-125", "brightness-90");
    }
  }

  if (orderBtn) {
    orderBtn.disabled = isOutOfStock || isLoading;
    if (isOutOfStock) {
      orderBtn.className = "w-full py-3.5 px-6 rounded-lg font-bold tracking-widest uppercase text-xs bg-[#E5E5E5] text-[#999] cursor-not-allowed text-center";
      orderBtn.innerText = "OUT OF STOCK";
    } else if (isLoading) {
      orderBtn.className = "w-full py-3.5 px-6 rounded-lg font-bold tracking-widest uppercase text-xs bg-stone-200 text-stone-600 cursor-wait text-center";
      orderBtn.innerText = "Checking stock...";
    } else {
      orderBtn.className = "w-full py-3.5 px-6 rounded-lg font-bold tracking-widest uppercase text-xs bg-[#000] hover:bg-[#333] text-white shadow-md hover:shadow-lg transition-all cursor-pointer text-center flex items-center justify-center gap-2";
      orderBtn.innerHTML = `
        <svg class="w-4 h-4 text-[#D4AF37]" fill="currentColor" viewBox="0 0 24 24"><path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.711 2.598 2.664-.699c.974.531 1.77.82 2.796.821 3.182 0 5.768-2.587 5.768-5.767 0-3.18-2.585-5.766-5.768-5.766zm9.969 5.766c0 5.514-4.486 10-10 10-1.802 0-3.488-.482-4.949-1.32l-5.051 1.384 1.385-5.053c-.838-1.461-1.32-3.147-1.32-4.949 0-5.514 4.486-10 10-10s10 4.486 10 10z"/></svg>
        <span>Order on WhatsApp</span>
      `;
    }
  }

  if (qtyInput) {
    if (isLoading) {
      qtyInput.disabled = true;
    } else if (isOutOfStock) {
      qtyInput.value = 0;
      qtyInput.max = 0;
      qtyInput.disabled = true;
    } else {
      qtyInput.disabled = false;
      qtyInput.max = stock;
      const current = parseInt(qtyInput.value, 10) || 1;
      if (current > stock) {
        qtyInput.value = stock;
      } else if (current < 1) {
        qtyInput.value = 1;
      }
    }
  }
}

window.changeSingleQuantity = function(delta) {
  if (!window.ZELMORA_CURRENT_PRODUCT_ID) return;
  const stock = getProductStock(window.ZELMORA_CURRENT_PRODUCT_ID);
  if (stock === null || stock <= 0) return;

  const qtyInput = document.getElementById("single-qty-input");
  if (!qtyInput) return;

  let current = parseInt(qtyInput.value, 10) || 1;
  let next = current + delta;

  if (next < 1) next = 1;
  if (next > stock) {
    alert(`Only ${stock} item${stock > 1 ? "s are" : " is"} available.`);
    next = stock;
  }

  qtyInput.value = next;
};

window.orderSingleProductNow = function() {
  if (!window.ZELMORA_CURRENT_PRODUCT_ID) return;
  const qtyInput = document.getElementById("single-qty-input");
  const qty = qtyInput ? parseInt(qtyInput.value, 10) || 1 : 1;
  openOrderModal(window.ZELMORA_CURRENT_PRODUCT_ID, qty);
};

// -------------------------------------------------------------
// 8. PAGE INITIALIZATION (SYNCHRONOUS PRODUCT RENDERING FIRST)
// -------------------------------------------------------------
window.renderProductSections = renderProductSections;
window.fetchLiveStock = fetchLiveStock;
window.updateAllStockElementsInDOM = updateAllStockElementsInDOM;
window.getProductStock = getProductStock;

function initializeZelmora() {
  // 1. Immediately render product sections synchronously from catalog
  renderProductSections();

  // If on individual product page, immediately update page elements with catalog stock
  if (window.ZELMORA_CURRENT_PRODUCT_ID) {
    updateIndividualProductPageStock(window.ZELMORA_CURRENT_PRODUCT_ID);
  }

  // 2. Setup Index page search & filters if on index.html
  const searchInput = document.getElementById("product-search-input");
  const filterBtns = document.querySelectorAll(".category-filter-btn");

  let activeCategory = "all";
  let activeQuery = "";

  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      activeQuery = e.target.value;
      renderProductSections(activeQuery, activeCategory);
    });
  }

  filterBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      filterBtns.forEach(b => {
        b.classList.remove("bg-[#000]", "text-white", "border-[#000]");
        b.classList.add("bg-[#F2F2F2]", "text-[#666]", "border-transparent");
      });
      btn.classList.remove("bg-[#F2F2F2]", "text-[#666]", "border-transparent");
      btn.classList.add("bg-[#000]", "text-white", "border-[#000]");

      activeCategory = btn.getAttribute("data-category") || "all";
      renderProductSections(activeQuery, activeCategory);
    });
  });

  // Mobile menu toggle
  const mobileMenuBtn = document.getElementById("mobile-menu-btn");
  const mobileMenuDrawer = document.getElementById("mobile-menu-drawer");
  const mobileMenuClose = document.getElementById("mobile-menu-close");

  const openMobileMenu = () => {
    if (mobileMenuDrawer) {
      mobileMenuDrawer.classList.remove("translate-x-full", "pointer-events-none", "invisible");
    }
  };

  const closeMobileMenu = () => {
    if (mobileMenuDrawer) {
      mobileMenuDrawer.classList.add("translate-x-full", "pointer-events-none", "invisible");
    }
  };

  if (mobileMenuBtn) {
    mobileMenuBtn.addEventListener("click", openMobileMenu);
  }
  if (mobileMenuClose) {
    mobileMenuClose.addEventListener("click", closeMobileMenu);
  }
  if (mobileMenuDrawer) {
    mobileMenuDrawer.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", closeMobileMenu);
    });
  }

  // Backdrop click closing for modals
  const orderModal = document.getElementById("order-modal");
  if (orderModal) {
    orderModal.addEventListener("click", (e) => {
      if (e.target === orderModal) {
        window.closeOrderModal();
      }
    });
  }

  const successModal = document.getElementById("success-modal");
  if (successModal) {
    successModal.addEventListener("click", (e) => {
      if (e.target === successModal) {
        window.closeSuccessModal();
      }
    });
  }

  // 3. Asynchronously fetch live stock from Firebase in the background (NON-BLOCKING)
  fetchLiveStock().catch(err => {
    console.warn("[Zelmora] Initial background live stock sync error:", err);
  });
}

// Ensure execution whether DOM is already ready or loading
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initializeZelmora);
} else {
  initializeZelmora();
}

// Periodic background stock sync every 30 seconds
setInterval(() => {
  fetchLiveStock().catch(() => {});
}, 30000);

