/**
 * Davelonad Technology — Interactive Storefront Engine
 * - Renders products & services from products-data.js
 * - Sends full product specifications directly to Davelonad's WhatsApp chat (09058202391)
 * - Supports live search, category filtering, sorting, quick-view specs modal, and persistent Enquiry Bag
 */

(function () {
    "use strict";

    const CONFIG = window.DAVELONAD_CONFIG || {
        brandName: "Davelonad Technology",
        phoneDisplay: "09058202391",
        whatsappNumber: "2349058202391"
    };
    const PRODUCTS = window.DAVELONAD_PRODUCTS || [];
    const CATEGORIES = window.DAVELONAD_CATEGORIES || [];
    const SERVICES = window.DAVELONAD_SERVICES || [];
    const STORAGE_KEY = "davelonad_enquiry_bag_v2";

    const FALLBACK_IMAGE =
        "data:image/svg+xml;utf8," +
        encodeURIComponent(
            `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="450" viewBox="0 0 600 450">
                <rect width="600" height="450" fill="#151D3B"/>
                <circle cx="300" cy="200" r="56" fill="#09A9DF" fill-opacity="0.18"/>
                <text x="300" y="210" text-anchor="middle" fill="#09A9DF" font-family="sans-serif" font-size="22" font-weight="bold">DAVELONAD</text>
                <text x="300" y="280" text-anchor="middle" fill="#AAB4D0" font-family="sans-serif" font-size="14">Product Preview</text>
            </svg>`
        );

    const state = {
        bag: loadBag(),
        homeCategory: "all",
        catalogCategory: "all",
        searchQuery: "",
        sortBy: "featured"
    };

    /* -------------------------------------------------------
       HELPERS
       ------------------------------------------------------- */

    function escapeHtml(str) {
        return String(str)
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;")
            .replace(/'/g, "&#39;");
    }

    function formatPriceOrChat(product) {
        if (typeof product.price === "number" && product.price > 0) {
            return "₦" + product.price.toLocaleString("en-NG");
        }
        return "Get Price in Chat";
    }

    function buildWhatsAppUrl(message) {
        return `https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
    }

    function formatSpecsLines(product) {
        return (product.specs || []).map((s) => `  - ${s.label}: ${s.value}`).join("\n");
    }

    function buildProductWhatsAppMessage(product) {
        const specsText = formatSpecsLines(product);
        const priceNote =
            typeof product.price === "number" && product.price > 0
                ? `Listed Price: ₦${product.price.toLocaleString("en-NG")}`
                : "Price: Please share today's best price & available storage/color options.";

        return (
            `Hello Davelonad Technology, I want to enquire about:\n\n` +
            `Product: ${product.name}\n` +
            `Category: ${product.categoryLabel}\n` +
            (specsText ? `Specs:\n${specsText}\n` : "") +
            `${priceNote}\n\n` +
            `Please confirm availability and delivery details.`
        );
    }

    function findProduct(id) {
        return PRODUCTS.find((item) => item.id === id) || null;
    }

    function loadBag() {
        try {
            const raw = localStorage.getItem(STORAGE_KEY);
            const parsed = raw ? JSON.parse(raw) : [];
            return Array.isArray(parsed) ? parsed : [];
        } catch {
            return [];
        }
    }

    function saveBag() {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(state.bag));
        } catch {
            // Ignore storage quota restrictions
        }
    }

    /* -------------------------------------------------------
       SHARED OVERLAYS (QUICK-VIEW, SERVICE MODAL, BAG DRAWER)
       ------------------------------------------------------- */

    function injectSharedOverlays() {
        if (document.getElementById("quickview-backdrop")) return;

        const wrapper = document.createElement("div");
        wrapper.innerHTML = `
            <!-- Product Quick-View Modal -->
            <div class="overlay-backdrop" id="quickview-backdrop" role="dialog" aria-modal="true" aria-labelledby="qv-title">
                <div class="modal-dialog">
                    <button type="button" class="modal-close" id="qv-close" aria-label="Close product details">
                        <i class="fa-solid fa-xmark"></i>
                    </button>
                    <div class="quickview-body" id="quickview-content"></div>
                </div>
            </div>

            <!-- Service Consultation Modal -->
            <div class="overlay-backdrop" id="service-backdrop" role="dialog" aria-modal="true" aria-labelledby="svc-modal-title">
                <div class="modal-dialog service-modal-dialog">
                    <button type="button" class="modal-close" id="svc-close" aria-label="Close service form">
                        <i class="fa-solid fa-xmark"></i>
                    </button>
                    <span class="section-tag">SERVICE &amp; SUPPORT</span>
                    <h2 id="svc-modal-title">Request Tech Support</h2>
                    <p class="service-modal-sub" id="svc-modal-sub">Send a quick request directly to our team on WhatsApp (09058202391).</p>

                    <form id="service-request-form">
                        <div class="form-group">
                            <label for="svc-topic">Service Needed</label>
                            <select id="svc-topic" class="form-control"></select>
                        </div>
                        <div class="form-group">
                            <label for="svc-name">Your Name</label>
                            <input type="text" id="svc-name" class="form-control" placeholder="e.g. Chidi Okafor" required>
                        </div>
                        <div class="form-group">
                            <label for="svc-details">Device / Requirements</label>
                            <textarea id="svc-details" class="form-control" rows="3" placeholder="Tell us the gadget model, budget, or support issue..." required></textarea>
                        </div>
                        <button type="submit" class="primary-btn" style="width: 100%;">
                            <i class="fa-brands fa-whatsapp"></i> Send Request on WhatsApp
                        </button>
                    </form>
                </div>
            </div>

            <!-- Slide-Out Enquiry Bag Drawer -->
            <div class="drawer-backdrop" id="drawer-backdrop"></div>
            <aside class="enquiry-drawer" id="enquiry-drawer" aria-label="Enquiry Bag" aria-hidden="true">
                <div class="drawer-header">
                    <h2><i class="fa-solid fa-bag-shopping"></i> Enquiry Bag</h2>
                    <button type="button" class="drawer-close" id="drawer-close" aria-label="Close enquiry bag">
                        <i class="fa-solid fa-xmark"></i>
                    </button>
                </div>
                <div class="drawer-body" id="drawer-body"></div>
                <div class="drawer-footer" id="drawer-footer"></div>
            </aside>

            <!-- Toast & Back-to-Top -->
            <div class="toast-container" id="toast-container" aria-live="polite"></div>
            <button type="button" class="back-to-top" id="back-to-top" aria-label="Back to top">
                <i class="fa-solid fa-arrow-up"></i>
            </button>
        `;
        document.body.appendChild(wrapper);

        const topicSelect = document.getElementById("svc-topic");
        if (topicSelect) {
            topicSelect.innerHTML =
                SERVICES.map((s) => `<option value="${escapeHtml(s.title)}">${escapeHtml(s.title)}</option>`).join("") +
                `<option value="General Product & Price Enquiry">General Product &amp; Price Enquiry</option>`;
        }
    }

    function showToast(message) {
        const container = document.getElementById("toast-container");
        if (!container) return;

        const toast = document.createElement("div");
        toast.className = "toast";
        toast.innerHTML = `<i class="fa-solid fa-circle-check"></i><span>${escapeHtml(message)}</span>`;
        container.appendChild(toast);

        setTimeout(() => {
            toast.style.opacity = "0";
            toast.style.transform = "translateY(8px)";
            toast.style.transition = "all 0.2s ease";
            setTimeout(() => toast.remove(), 220);
        }, 2600);
    }

    /* -------------------------------------------------------
       PRODUCT CARD TEMPLATE
       ------------------------------------------------------- */

    function renderProductCard(product) {
        const topSpecs = (product.specs || []).slice(0, 2);
        const directMsg = buildProductWhatsAppMessage(product);
        const frameClass = product.imageFrame === "light" ? "product-image light-frame" : "product-image";
        const hasNumericPrice = typeof product.price === "number" && product.price > 0;

        return `
            <article class="product-card" data-product-id="${escapeHtml(product.id)}">
                <div class="${frameClass}" data-quickview="${escapeHtml(product.id)}" role="button" tabindex="0" aria-label="Inspect ${escapeHtml(product.name)}">
                    <img src="${escapeHtml(product.image)}" alt="${escapeHtml(product.name)}" loading="lazy" data-fallback="true">
                    <span class="product-category">${escapeHtml(product.brandGroup || product.categoryLabel)}</span>
                    ${product.badge ? `<span class="product-badge">${escapeHtml(product.badge)}</span>` : ""}
                </div>
                <div class="product-info">
                    <button type="button" class="product-title-btn" data-quickview="${escapeHtml(product.id)}">
                        ${escapeHtml(product.name)}
                    </button>
                    <p class="product-desc">${escapeHtml(product.shortDesc)}</p>
                    <div class="product-spec-chips">
                        ${topSpecs.map((s) => `<span class="spec-chip">${escapeHtml(s.value)}</span>`).join("")}
                    </div>
                    <div class="product-pricing">
                        ${
                            hasNumericPrice
                                ? `<span class="product-price">${formatPriceOrChat(product)}</span>`
                                : `<span class="price-chat-pill"><i class="fa-brands fa-whatsapp"></i> Request Price in Chat</span>`
                        }
                    </div>
                    <div class="product-actions">
                        <a href="${buildWhatsAppUrl(directMsg)}" target="_blank" rel="noopener noreferrer" class="btn-add-bag btn-whatsapp-cta">
                            <i class="fa-brands fa-whatsapp"></i> Get Price
                        </a>
                        <button type="button" class="btn-icon" data-quickview="${escapeHtml(product.id)}" title="View full specs" aria-label="View ${escapeHtml(product.name)} specs">
                            <i class="fa-regular fa-eye"></i>
                        </button>
                        <button type="button" class="btn-icon" data-add-bag="${escapeHtml(product.id)}" title="Add to Enquiry Bag" aria-label="Add ${escapeHtml(product.name)} to Enquiry Bag">
                            <i class="fa-solid fa-bag-shopping"></i>
                        </button>
                    </div>
                </div>
            </article>
        `;
    }

    function attachImageFallbacks(root) {
        (root || document).querySelectorAll('img[data-fallback="true"]').forEach((img) => {
            img.addEventListener(
                "error",
                () => {
                    if (img.src !== FALLBACK_IMAGE) {
                        img.src = FALLBACK_IMAGE;
                    }
                },
                { once: true }
            );
        });
    }

    /* -------------------------------------------------------
       HOME PAGE: FEATURED GRID & SERVICES
       ------------------------------------------------------- */

    function renderHomeFeatured() {
        const grid = document.getElementById("featured-products-grid");
        if (!grid) return;

        let items;
        if (state.homeCategory === "all") {
            items = PRODUCTS.filter((p) => p.featured).slice(0, 16);
        } else {
            items = PRODUCTS.filter((p) => p.category === state.homeCategory).slice(0, 16);
        }

        grid.innerHTML = items.map(renderProductCard).join("");
        attachImageFallbacks(grid);
    }

    function initHomeFilterBar() {
        const bar = document.getElementById("home-filter-bar");
        if (!bar) return;

        bar.addEventListener("click", (e) => {
            const btn = e.target.closest("[data-home-filter]");
            if (!btn) return;
            state.homeCategory = btn.getAttribute("data-home-filter");
            bar.querySelectorAll(".filter-btn").forEach((b) => b.classList.toggle("active", b === btn));
            renderHomeFeatured();
        });
    }

    function renderServicesGrid() {
        const grid = document.getElementById("services-grid");
        if (!grid) return;

        grid.innerHTML = SERVICES.map(
            (service) => `
                <article class="service-card reveal revealed">
                    <div class="service-icon"><i class="fa-solid ${escapeHtml(service.icon)}"></i></div>
                    <h3>${escapeHtml(service.title)}</h3>
                    <p>${escapeHtml(service.shortDesc)}</p>
                    <button type="button" class="service-trigger" data-open-service="${escapeHtml(service.id)}">
                        Request Service <span>→</span>
                    </button>
                </article>
            `
        ).join("");
    }

    /* -------------------------------------------------------
       PRODUCTS PAGE: FILTERS, SEARCH, SORTING
       ------------------------------------------------------- */

    function renderCatalogFilters() {
        const container = document.getElementById("catalog-filters");
        if (!container) return;

        container.innerHTML = CATEGORIES.map((cat) => {
            const count =
                cat.id === "all"
                    ? PRODUCTS.length
                    : PRODUCTS.filter((p) => p.category === cat.id).length;
            const isActive = state.catalogCategory === cat.id ? "active" : "";
            return `
                <button type="button" class="filter-btn ${isActive}" data-catalog-filter="${escapeHtml(cat.id)}">
                    <i class="fa-solid ${escapeHtml(cat.icon)}"></i>
                    <span>${escapeHtml(cat.label)}</span>
                    <span class="filter-count">${count}</span>
                </button>
            `;
        }).join("");
    }

    function renderCatalogGrid() {
        const grid = document.getElementById("catalog-grid");
        if (!grid) return;

        const emptyEl = document.getElementById("catalog-empty");
        const countEl = document.getElementById("results-count");
        const titleEl = document.getElementById("active-category-title");
        const descEl = document.getElementById("active-category-desc");

        const activeCatObj = CATEGORIES.find((c) => c.id === state.catalogCategory) || CATEGORIES[0];
        if (titleEl && activeCatObj) titleEl.textContent = activeCatObj.label;
        if (descEl && activeCatObj) descEl.textContent = activeCatObj.description;

        const query = state.searchQuery.trim().toLowerCase();

        let filtered = PRODUCTS.filter((p) => {
            const matchesCat = state.catalogCategory === "all" || p.category === state.catalogCategory;
            if (!matchesCat) return false;
            if (!query) return true;
            const specText = (p.specs || []).map((s) => `${s.label} ${s.value}`).join(" ");
            const haystack = `${p.name} ${p.brandGroup || ""} ${p.categoryLabel} ${p.shortDesc} ${p.description} ${specText}`.toLowerCase();
            return haystack.includes(query);
        });

        if (state.sortBy === "name-asc") {
            filtered = [...filtered].sort((a, b) => a.name.localeCompare(b.name));
        } else if (state.sortBy === "name-desc") {
            filtered = [...filtered].sort((a, b) => b.name.localeCompare(a.name));
        } else if (state.sortBy === "brand") {
            filtered = [...filtered].sort((a, b) => (a.brandGroup || a.categoryLabel).localeCompare(b.brandGroup || b.categoryLabel));
        }

        if (countEl) {
            countEl.textContent = `Showing ${filtered.length} of ${PRODUCTS.length} products`;
        }

        if (filtered.length === 0) {
            grid.innerHTML = "";
            if (emptyEl) emptyEl.hidden = false;
        } else {
            if (emptyEl) emptyEl.hidden = true;
            grid.innerHTML = filtered.map(renderProductCard).join("");
            attachImageFallbacks(grid);
        }
    }

    function initCatalogPage() {
        const filterContainer = document.getElementById("catalog-filters");
        if (!filterContainer) return;

        const hashCat = window.location.hash.replace("#", "").toLowerCase();
        if (hashCat && CATEGORIES.some((c) => c.id === hashCat)) {
            state.catalogCategory = hashCat;
        }

        renderCatalogFilters();
        renderCatalogGrid();

        filterContainer.addEventListener("click", (e) => {
            const btn = e.target.closest("[data-catalog-filter]");
            if (!btn) return;
            state.catalogCategory = btn.getAttribute("data-catalog-filter");
            if (state.catalogCategory === "all") {
                history.replaceState(null, "", "products.html");
            } else {
                history.replaceState(null, "", `#${state.catalogCategory}`);
            }
            renderCatalogFilters();
            renderCatalogGrid();
        });

        const searchInput = document.getElementById("catalog-search");
        const clearBtn = document.getElementById("clear-search");
        const quickTags = document.getElementById("quick-search-tags");

        function syncQuickTagHighlight() {
            if (!quickTags) return;
            const current = state.searchQuery.trim().toLowerCase();
            quickTags.querySelectorAll("[data-quick-search]").forEach((chip) => {
                const term = chip.getAttribute("data-quick-search").toLowerCase();
                chip.classList.toggle("active", current === term);
            });
        }

        if (searchInput) {
            searchInput.addEventListener("input", () => {
                state.searchQuery = searchInput.value;
                if (clearBtn) clearBtn.hidden = !state.searchQuery;
                syncQuickTagHighlight();
                renderCatalogGrid();
            });
        }

        if (quickTags && searchInput) {
            quickTags.addEventListener("click", (e) => {
                const chip = e.target.closest("[data-quick-search]");
                if (!chip) return;
                const term = chip.getAttribute("data-quick-search");
                const isAlreadyActive = state.searchQuery.trim().toLowerCase() === term.toLowerCase();
                state.searchQuery = isAlreadyActive ? "" : term;
                searchInput.value = state.searchQuery;
                if (clearBtn) clearBtn.hidden = !state.searchQuery;
                syncQuickTagHighlight();
                renderCatalogGrid();
            });
        }

        if (clearBtn && searchInput) {
            clearBtn.addEventListener("click", () => {
                searchInput.value = "";
                state.searchQuery = "";
                clearBtn.hidden = true;
                syncQuickTagHighlight();
                searchInput.focus();
                renderCatalogGrid();
            });
        }

        const sortSelect = document.getElementById("catalog-sort");
        if (sortSelect) {
            sortSelect.addEventListener("change", () => {
                state.sortBy = sortSelect.value;
                renderCatalogGrid();
            });
        }

        const resetBtn = document.getElementById("reset-filters-btn");
        if (resetBtn) {
            resetBtn.addEventListener("click", () => {
                state.catalogCategory = "all";
                state.searchQuery = "";
                state.sortBy = "featured";
                if (searchInput) searchInput.value = "";
                if (clearBtn) clearBtn.hidden = true;
                if (sortSelect) sortSelect.value = "featured";
                syncQuickTagHighlight();
                history.replaceState(null, "", "products.html");
                renderCatalogFilters();
                renderCatalogGrid();
            });
        }

        window.addEventListener("hashchange", () => {
            const newHash = window.location.hash.replace("#", "").toLowerCase();
            if (CATEGORIES.some((c) => c.id === newHash)) {
                state.catalogCategory = newHash;
                renderCatalogFilters();
                renderCatalogGrid();
            }
        });
    }

    /* -------------------------------------------------------
       QUICK-VIEW MODAL
       ------------------------------------------------------- */

    function openQuickView(productId) {
        const product = findProduct(productId);
        const backdrop = document.getElementById("quickview-backdrop");
        const content = document.getElementById("quickview-content");
        if (!product || !backdrop || !content) return;

        const directMsg = buildProductWhatsAppMessage(product);
        const mediaClass = product.imageFrame === "light" ? "quickview-media light-frame" : "quickview-media";

        content.innerHTML = `
            <div class="${mediaClass}">
                <img src="${escapeHtml(product.image)}" alt="${escapeHtml(product.name)}" data-fallback="true">
            </div>
            <div class="quickview-details">
                <div class="quickview-meta">
                    <span class="meta-pill">${escapeHtml(product.brandGroup || product.categoryLabel)}</span>
                    <span class="meta-pill stock">${product.inStock ? "Available" : "Available on Order"}</span>
                    ${product.warranty ? `<span class="meta-pill">${escapeHtml(product.warranty)}</span>` : ""}
                </div>
                <h2 id="qv-title">${escapeHtml(product.name)}</h2>
                <div class="quickview-price-row">
                    <strong>${formatPriceOrChat(product)}</strong>
                    <span class="chat-price-note">Live quote via WhatsApp (09058202391)</span>
                </div>
                <p class="quickview-desc">${escapeHtml(product.description)}</p>
                <div class="specs-list">
                    ${(product.specs || [])
                        .map(
                            (spec) => `
                            <div class="spec-item">
                                <span>${escapeHtml(spec.label)}</span>
                                <strong>${escapeHtml(spec.value)}</strong>
                            </div>`
                        )
                        .join("")}
                </div>
                <div class="quickview-actions">
                    <a href="${buildWhatsAppUrl(directMsg)}" target="_blank" rel="noopener noreferrer" class="primary-btn">
                        <i class="fa-brands fa-whatsapp"></i> Get Price on WhatsApp
                    </a>
                    <button type="button" class="secondary-btn" data-add-bag="${escapeHtml(product.id)}">
                        <i class="fa-solid fa-bag-shopping"></i> Add to Bag
                    </button>
                </div>
            </div>
        `;
        attachImageFallbacks(content);
        backdrop.classList.add("open");
    }

    function closeQuickView() {
        const backdrop = document.getElementById("quickview-backdrop");
        if (backdrop) backdrop.classList.remove("open");
    }

    /* -------------------------------------------------------
       SERVICE CONSULTATION MODAL
       ------------------------------------------------------- */

    function openServiceModal(serviceId) {
        const backdrop = document.getElementById("service-backdrop");
        const topicSelect = document.getElementById("svc-topic");
        if (!backdrop) return;

        const match = SERVICES.find((s) => s.id === serviceId);
        if (match && topicSelect) {
            topicSelect.value = match.title;
        }
        backdrop.classList.add("open");
    }

    function closeServiceModal() {
        const backdrop = document.getElementById("service-backdrop");
        if (backdrop) backdrop.classList.remove("open");
    }

    /* -------------------------------------------------------
       ENQUIRY BAG / WHATSAPP QUOTE DRAWER
       ------------------------------------------------------- */

    function addToBag(productId) {
        const product = findProduct(productId);
        if (!product) return;

        const existing = state.bag.find((item) => item.id === productId);
        if (existing) {
            existing.qty += 1;
        } else {
            state.bag.push({ id: productId, qty: 1 });
        }
        saveBag();
        updateBagUI();
        showToast(`${product.name} added to Enquiry Bag`);
    }

    function updateBagQuantity(productId, delta) {
        const idx = state.bag.findIndex((item) => item.id === productId);
        if (idx === -1) return;

        state.bag[idx].qty += delta;
        if (state.bag[idx].qty <= 0) {
            state.bag.splice(idx, 1);
        }
        saveBag();
        updateBagUI();
    }

    function removeFromBag(productId) {
        state.bag = state.bag.filter((item) => item.id !== productId);
        saveBag();
        updateBagUI();
    }

    function clearBag() {
        state.bag = [];
        saveBag();
        updateBagUI();
    }

    function updateBagUI() {
        const countEl = document.getElementById("cart-count");
        const bodyEl = document.getElementById("drawer-body");
        const footerEl = document.getElementById("drawer-footer");

        const resolvedItems = state.bag
            .map((entry) => {
                const product = findProduct(entry.id);
                return product ? { product, qty: entry.qty } : null;
            })
            .filter(Boolean);

        const totalQty = resolvedItems.reduce((sum, item) => sum + item.qty, 0);
        if (countEl) countEl.textContent = String(totalQty);
        if (!bodyEl || !footerEl) return;

        if (resolvedItems.length === 0) {
            bodyEl.innerHTML = `
                <div class="drawer-empty">
                    <i class="fa-solid fa-bag-shopping"></i>
                    <h3>Your Enquiry Bag is empty</h3>
                    <p>Add phones, laptops, or accessories to send one organized price enquiry with full specs to 09058202391.</p>
                </div>
            `;
            footerEl.innerHTML = "";
            return;
        }

        bodyEl.innerHTML = resolvedItems
            .map(({ product, qty }) => {
                const firstSpec = product.specs && product.specs[0] ? product.specs[0].value : product.categoryLabel;
                return `
                    <div class="bag-item">
                        <img src="${escapeHtml(product.image)}" alt="${escapeHtml(product.name)}" data-fallback="true">
                        <div>
                            <div class="bag-item-title">${escapeHtml(product.name)}</div>
                            <div class="bag-item-price">${escapeHtml(firstSpec)}</div>
                            <div class="bag-qty-controls">
                                <button type="button" class="qty-btn" data-qty-dec="${escapeHtml(product.id)}" aria-label="Decrease quantity">-</button>
                                <span>${qty}</span>
                                <button type="button" class="qty-btn" data-qty-inc="${escapeHtml(product.id)}" aria-label="Increase quantity">+</button>
                            </div>
                        </div>
                        <button type="button" class="bag-remove" data-bag-remove="${escapeHtml(product.id)}" aria-label="Remove ${escapeHtml(product.name)}">
                            <i class="fa-solid fa-trash"></i>
                        </button>
                    </div>
                `;
            })
            .join("");
        attachImageFallbacks(bodyEl);

        const lines = resolvedItems.map(({ product, qty }, i) => {
            const specSummary = (product.specs || []).map((s) => `${s.label}: ${s.value}`).join(" | ");
            return `${i + 1}. ${product.name} (Qty: ${qty})\n   Specs: ${specSummary}`;
        });

        const whatsappText =
            `Hello Davelonad Technology, please share today's prices & availability for:\n\n` +
            lines.join("\n\n") +
            `\n\nTotal Units: ${totalQty}\nThank you!`;

        footerEl.innerHTML = `
            <div class="drawer-total-row">
                <span>Selected Devices</span>
                <strong>${totalQty} ${totalQty === 1 ? "Item" : "Items"} • Price in Chat</strong>
            </div>
            <div class="drawer-actions">
                <a href="${buildWhatsAppUrl(whatsappText)}" target="_blank" rel="noopener noreferrer" class="primary-btn" style="width: 100%;">
                    <i class="fa-brands fa-whatsapp"></i> Get Prices on WhatsApp
                </a>
                <button type="button" class="btn-clear-bag" id="clear-bag-btn">Clear Enquiry Bag</button>
            </div>
        `;
    }

    function openDrawer() {
        const backdrop = document.getElementById("drawer-backdrop");
        const drawer = document.getElementById("enquiry-drawer");
        if (!backdrop || !drawer) return;
        backdrop.classList.add("open");
        drawer.classList.add("open");
        drawer.setAttribute("aria-hidden", "false");
    }

    function closeDrawer() {
        const backdrop = document.getElementById("drawer-backdrop");
        const drawer = document.getElementById("enquiry-drawer");
        if (!backdrop || !drawer) return;
        backdrop.classList.remove("open");
        drawer.classList.remove("open");
        drawer.setAttribute("aria-hidden", "true");
    }

    /* -------------------------------------------------------
       NAVIGATION, HEADER, SCROLL REVEAL & GLOBAL EVENTS
       ------------------------------------------------------- */

    function initNavigationAndChrome() {
        const yearEl = document.getElementById("current-year");
        if (yearEl) yearEl.textContent = String(new Date().getFullYear());

        const menuToggle = document.getElementById("menu-toggle");
        const navbar = document.getElementById("navbar");
        const header = document.getElementById("site-header");
        const backToTop = document.getElementById("back-to-top");

        function setMenuState(open) {
            if (!navbar || !menuToggle) return;
            navbar.classList.toggle("show", open);
            menuToggle.setAttribute("aria-expanded", String(open));
            menuToggle.setAttribute("aria-label", open ? "Close navigation menu" : "Open navigation menu");
        }

        if (menuToggle && navbar) {
            menuToggle.addEventListener("click", () => {
                setMenuState(!navbar.classList.contains("show"));
            });

            navbar.querySelectorAll("a").forEach((link) => {
                link.addEventListener("click", () => setMenuState(false));
            });
        }

        window.addEventListener(
            "scroll",
            () => {
                const y = window.scrollY;
                if (header) header.classList.toggle("scrolled", y > 24);
                if (backToTop) backToTop.classList.toggle("visible", y > 420);
            },
            { passive: true }
        );

        if (backToTop) {
            backToTop.addEventListener("click", () => {
                window.scrollTo({ top: 0, behavior: "smooth" });
            });
        }

        const revealEls = document.querySelectorAll(".reveal");
        if ("IntersectionObserver" in window && revealEls.length > 0) {
            const observer = new IntersectionObserver(
                (entries) => {
                    entries.forEach((entry) => {
                        if (entry.isIntersecting) {
                            entry.target.classList.add("revealed");
                            observer.unobserve(entry.target);
                        }
                    });
                },
                { threshold: 0.1 }
            );
            revealEls.forEach((el) => observer.observe(el));
        } else {
            revealEls.forEach((el) => el.classList.add("revealed"));
        }

        document.addEventListener("keydown", (event) => {
            if (event.key === "Escape") {
                setMenuState(false);
                closeQuickView();
                closeServiceModal();
                closeDrawer();
            }
        });
    }

    function initGlobalInteractions() {
        document.addEventListener("click", (e) => {
            const addBtn = e.target.closest("[data-add-bag]");
            if (addBtn) {
                addToBag(addBtn.getAttribute("data-add-bag"));
                return;
            }

            const qvBtn = e.target.closest("[data-quickview]");
            if (qvBtn) {
                openQuickView(qvBtn.getAttribute("data-quickview"));
                return;
            }

            const svcBtn = e.target.closest("[data-open-service]");
            if (svcBtn) {
                openServiceModal(svcBtn.getAttribute("data-open-service"));
                return;
            }

            const decBtn = e.target.closest("[data-qty-dec]");
            if (decBtn) {
                updateBagQuantity(decBtn.getAttribute("data-qty-dec"), -1);
                return;
            }

            const incBtn = e.target.closest("[data-qty-inc]");
            if (incBtn) {
                updateBagQuantity(incBtn.getAttribute("data-qty-inc"), 1);
                return;
            }

            const removeBtn = e.target.closest("[data-bag-remove]");
            if (removeBtn) {
                removeFromBag(removeBtn.getAttribute("data-bag-remove"));
                return;
            }

            if (e.target.closest("#clear-bag-btn")) {
                clearBag();
                return;
            }

            if (e.target.closest("#cart-trigger")) {
                openDrawer();
                return;
            }

            if (e.target.closest("#drawer-close") || e.target.id === "drawer-backdrop") {
                closeDrawer();
                return;
            }

            if (e.target.closest("#qv-close") || e.target.id === "quickview-backdrop") {
                closeQuickView();
                return;
            }

            if (e.target.closest("#svc-close") || e.target.id === "service-backdrop") {
                closeServiceModal();
            }
        });

        document.addEventListener("keydown", (e) => {
            if ((e.key === "Enter" || e.key === " ") && e.target.matches(".product-image[data-quickview]")) {
                e.preventDefault();
                openQuickView(e.target.getAttribute("data-quickview"));
            }
        });

        const svcForm = document.getElementById("service-request-form");
        if (svcForm) {
            svcForm.addEventListener("submit", (e) => {
                e.preventDefault();
                const topic = document.getElementById("svc-topic").value;
                const name = document.getElementById("svc-name").value.trim();
                const details = document.getElementById("svc-details").value.trim();
                const message =
                    `Hello Davelonad Technology,\n` +
                    `Name: ${name}\n` +
                    `Service: ${topic}\n` +
                    `Details: ${details}`;
                window.open(buildWhatsAppUrl(message), "_blank", "noopener,noreferrer");
                svcForm.reset();
                closeServiceModal();
                showToast("Opening WhatsApp with your request");
            });
        }
        document.addEventListener("pointermove", (e) => {
            const card = e.target.closest(".product-card, .feature-card, .service-card, .pillar-card, .process-step");
            if (!card) return;
            const rect = card.getBoundingClientRect();
            card.style.setProperty("--mx", `${Math.round(e.clientX - rect.left)}px`);
            card.style.setProperty("--my", `${Math.round(e.clientY - rect.top)}px`);
        }, { passive: true });

        const faqList = document.getElementById("faq-list");
        if (faqList) {
            faqList.addEventListener("click", (e) => {
                const btn = e.target.closest(".faq-question");
                if (!btn) return;
                const item = btn.closest(".faq-item");
                const answer = item ? item.querySelector(".faq-answer") : null;
                if (!item || !answer) return;

                const willOpen = !item.classList.contains("open");
                faqList.querySelectorAll(".faq-item").forEach((other) => {
                    other.classList.remove("open");
                    const otherBtn = other.querySelector(".faq-question");
                    const otherAns = other.querySelector(".faq-answer");
                    if (otherBtn) otherBtn.setAttribute("aria-expanded", "false");
                    if (otherAns) otherAns.hidden = true;
                });

                if (willOpen) {
                    item.classList.add("open");
                    btn.setAttribute("aria-expanded", "true");
                    answer.hidden = false;
                }
            });
        }
    }

    /* -------------------------------------------------------
       HERO AUTO-ROTATING FULL-SECTION SLIDESHOW
       ------------------------------------------------------- */

    function initHeroShowcase() {
        const viewport = document.getElementById("hero-showcase");
        const track = document.getElementById("hero-track");
        const prevBtn = document.getElementById("hero-prev");
        const nextBtn = document.getElementById("hero-next");
        if (!viewport || !track) return;

        const slides = Array.from(track.querySelectorAll(".hero-slide"));
        if (slides.length <= 1) return;

        let activeIndex = 0;
        let timerId = null;
        let touchStartX = 0;
        const INTERVAL_MS = 4500;

        function goToSlide(index) {
            activeIndex = (index + slides.length) % slides.length;
            track.style.transform = `translate3d(-${activeIndex * 100}%, 0, 0)`;

            slides.forEach((slide, i) => {
                slide.setAttribute("aria-hidden", String(i !== activeIndex));
            });
        }

        function stopAutoPlay() {
            if (timerId !== null) {
                clearInterval(timerId);
                timerId = null;
            }
        }

        function startAutoPlay() {
            stopAutoPlay();
            timerId = setInterval(() => {
                goToSlide(activeIndex + 1);
            }, INTERVAL_MS);
        }

        if (prevBtn) {
            prevBtn.addEventListener("click", () => {
                goToSlide(activeIndex - 1);
                startAutoPlay();
            });
        }

        if (nextBtn) {
            nextBtn.addEventListener("click", () => {
                goToSlide(activeIndex + 1);
                startAutoPlay();
            });
        }

        viewport.addEventListener(
            "touchstart",
            (e) => {
                touchStartX = e.changedTouches[0].clientX;
                stopAutoPlay();
            },
            { passive: true }
        );

        viewport.addEventListener(
            "touchend",
            (e) => {
                const deltaX = e.changedTouches[0].clientX - touchStartX;
                if (Math.abs(deltaX) > 45) {
                    goToSlide(deltaX < 0 ? activeIndex + 1 : activeIndex - 1);
                }
                startAutoPlay();
            },
            { passive: true }
        );

        document.addEventListener("visibilitychange", () => {
            if (document.hidden) {
                stopAutoPlay();
            } else {
                startAutoPlay();
            }
        });

        goToSlide(0);
        startAutoPlay();
    }

    document.addEventListener("DOMContentLoaded", () => {
        injectSharedOverlays();
        initHeroShowcase();
        renderHomeFeatured();
        initHomeFilterBar();
        renderServicesGrid();
        initCatalogPage();
        updateBagUI();
        initNavigationAndChrome();
        initGlobalInteractions();
    });
})();
