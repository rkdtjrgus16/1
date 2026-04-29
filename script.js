(function () {
  'use strict';

  // ── 상품 데이터 ──────────────────────────────
  var products = [
    { id:1,  name:"린넨 오버핏 셔츠",    cat:"의류",    emoji:"👕", image:"https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=700&q=80", price:32000,  original:45000,  discount:29, tags:["hot","new"],  popular:true,  recommend:false },
    { id:2,  name:"슬림 치노 팬츠",      cat:"의류",    emoji:"👖", image:"https://images.unsplash.com/photo-1473966968600-fa801b869a1a?auto=format&fit=crop&w=700&q=80", price:48000,  original:65000,  discount:26, tags:["best"],       popular:true,  recommend:true  },
    { id:3,  name:"미니멀 크로스백",     cat:"액세서리", emoji:"👜", image:"https://images.unsplash.com/photo-1594223274512-ad4803739b7c?auto=format&fit=crop&w=700&q=80", price:67000,  original:89000,  discount:25, tags:["rec"],        popular:false, recommend:true  },
    { id:4,  name:"실버 체인 네클리스",  cat:"액세서리", emoji:"📿", image:"https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=700&q=80", price:24000,  original:0,      discount:0,  tags:["new"],        popular:false, recommend:true  },
    { id:5,  name:"아로마 디퓨저",       cat:"생활용품", emoji:"🕯️", image:"https://images.unsplash.com/photo-1602874801006-e26fb3dffde9?auto=format&fit=crop&w=700&q=80", price:38000,  original:48000,  discount:21, tags:["rec"],        popular:true,  recommend:true  },
    { id:6,  name:"유기농 그래놀라",     cat:"식품",    emoji:"🌾", image:"https://images.unsplash.com/photo-1511690743698-d9d85f2fbf38?auto=format&fit=crop&w=700&q=80", price:16500,  original:22000,  discount:25, tags:["hot"],        popular:true,  recommend:false },
    { id:7,  name:"수분 세럼 30ml",      cat:"뷰티",    emoji:"🧴", image:"https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=700&q=80", price:29000,  original:39000,  discount:26, tags:["best","rec"], popular:true,  recommend:true  },
    { id:8,  name:"무선 이어폰",         cat:"전자기기", emoji:"🎧", image:"https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?auto=format&fit=crop&w=700&q=80", price:89000,  original:120000, discount:26, tags:["best"],       popular:true,  recommend:false },
    { id:9,  name:"코튼 후드티",         cat:"의류",    emoji:"🧥", image:"https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=700&q=80", price:55000,  original:72000,  discount:24, tags:["hot"],        popular:false, recommend:true  },
    { id:10, name:"대나무 칫솔 세트",    cat:"생활용품", emoji:"🪥", image:"https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?auto=format&fit=crop&w=700&q=80", price:9900,   original:0,      discount:0,  tags:["new"],        popular:false, recommend:true  },
    { id:11, name:"제주 녹차 선물 세트", cat:"식품",    emoji:"🍵", image:"https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&w=700&q=80", price:34000,  original:42000,  discount:19, tags:["rec"],        popular:false, recommend:true  },
    { id:12, name:"포터블 충전기 20000", cat:"전자기기", emoji:"🔋", image:"https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?auto=format&fit=crop&w=700&q=80", price:42000,  original:55000,  discount:24, tags:["best"],       popular:true,  recommend:false },
    { id:13, name:"비건 립스틱",         cat:"뷰티",    emoji:"💄", image:"https://images.unsplash.com/photo-1586495777744-4413f21062fa?auto=format&fit=crop&w=700&q=80", price:18000,  original:24000,  discount:25, tags:["new","rec"],  popular:false, recommend:true  },
    { id:14, name:"스트라이프 머플러",   cat:"액세서리", emoji:"🧣", image:"https://images.unsplash.com/photo-1601924994987-69e26d50dc26?auto=format&fit=crop&w=700&q=80", price:21000,  original:28000,  discount:25, tags:["hot"],        popular:false, recommend:false },
    { id:15, name:"캐시미어 니트",       cat:"의류",    emoji:"🧶", image:"https://images.unsplash.com/photo-1434389677669-e08b4cac3105?auto=format&fit=crop&w=700&q=80", price:98000,  original:135000, discount:27, tags:["best"],       popular:true,  recommend:true  },
    { id:16, name:"원목 핸드폰 거치대",  cat:"생활용품", emoji:"📱", image:"https://images.unsplash.com/photo-1512428559087-560fa5ceab42?auto=format&fit=crop&w=700&q=80", price:19000,  original:0,      discount:0,  tags:["new"],        popular:false, recommend:false },
  ];

  var SHIPPING_FEE = 3000;
  var FREE_SHIPPING_MIN = 50000;

  // ── 유틸 ─────────────────────────────────────
  function fmt(n) { return "₩" + n.toLocaleString("ko-KR"); }

  // ── 카테고리 카운트 초기화 ─────────────────
  var cats = ["의류","액세서리","생활용품","식품","뷰티","전자기기"];
  cats.forEach(function (cat) {
    var el = document.getElementById("cnt-" + cat);
    if (el) el.textContent = products.filter(function (p) { return p.cat === cat; }).length;
  });

  // ── 장바구니 상태 ─────────────────────────────
  var cart = [];

  function getTotal() {
    return cart.reduce(function (s, i) { return s + i.price * i.qty; }, 0);
  }

  function updateCartBadge() {
    var badge = document.getElementById("cartBadge");
    var total = cart.reduce(function (s, i) { return s + i.qty; }, 0);
    badge.textContent = total > 0 ? total : "";
    badge.classList.toggle("visible", total > 0);
  }

  function renderCart() {
    var itemsEl  = document.getElementById("cartItems");
    var subEl    = document.getElementById("cartSubtotal");
    var shipEl   = document.getElementById("cartShipping");
    var totalEl  = document.getElementById("cartTotal");

    updateCartBadge();

    if (!cart.length) {
      itemsEl.innerHTML =
        '<div class="cart-empty"><span class="empty-icon">🛒</span><p>장바구니가 비어 있습니다.</p></div>';
      subEl.textContent   = "₩0";
      shipEl.textContent  = fmt(SHIPPING_FEE);
      totalEl.textContent = fmt(SHIPPING_FEE);
      return;
    }

    var sub = getTotal();
    var ship = sub >= FREE_SHIPPING_MIN ? 0 : SHIPPING_FEE;

    itemsEl.innerHTML = cart.map(function (item) {
      return '<div class="cart-item" data-id="' + item.id + '">' +
        '<div class="cart-thumb">' + productThumbHTML(item) + '</div>' +
        '<div class="cart-info">' +
          '<div class="cart-name">' + item.name + '</div>' +
          '<div class="cart-price">' + fmt(item.price * item.qty) + '</div>' +
          '<div class="cart-qty-row">' +
            '<button class="qty-btn qty-minus" data-id="' + item.id + '" aria-label="수량 감소">−</button>' +
            '<span class="qty-num">' + item.qty + '</span>' +
            '<button class="qty-btn qty-plus"  data-id="' + item.id + '" aria-label="수량 증가">+</button>' +
          '</div>' +
        '</div>' +
        '<button class="cart-remove-btn" data-remove="' + item.id + '" aria-label="삭제">삭제</button>' +
      '</div>';
    }).join("");

    subEl.textContent   = fmt(sub);
    shipEl.textContent  = ship === 0 ? "무료" : fmt(ship);
    totalEl.textContent = fmt(sub + ship);

    // 이벤트 위임으로 연결
    itemsEl.querySelectorAll(".qty-minus").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var id = Number(btn.dataset.id);
        var item = cart.find(function (c) { return c.id === id; });
        if (item && item.qty > 1) { item.qty--; renderCart(); }
        else if (item) { cart = cart.filter(function (c) { return c.id !== id; }); renderCart(); }
      });
    });
    itemsEl.querySelectorAll(".qty-plus").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var id = Number(btn.dataset.id);
        var item = cart.find(function (c) { return c.id === id; });
        if (item) { item.qty++; renderCart(); }
      });
    });
    itemsEl.querySelectorAll("[data-remove]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        cart = cart.filter(function (c) { return c.id !== Number(btn.dataset.remove); });
        renderCart();
      });
    });
  }

  function addToCart(product) {
    var existing = cart.find(function (c) { return c.id === product.id; });
    if (existing) { existing.qty++; }
    else { cart.push({ id: product.id, name: product.name, price: product.price, emoji: product.emoji, image: product.image, qty: 1 }); }
    renderCart();
    showToast(product.name + " 장바구니에 담았습니다.");
  }

  // ── 토스트 ───────────────────────────────────
  var toastTimer = null;
  function showToast(msg) {
    var el    = document.getElementById("toast");
    var msgEl = document.getElementById("toastMsg");
    msgEl.textContent = msg;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.classList.remove("show"); }, 2600);
  }

  // ── 상품 카드 HTML ────────────────────────────
  function tagHTML(tags) {
    var map = { hot:"🔥 HOT", new:"✨ NEW", rec:"👍 추천", best:"⭐ BEST" };
    var cls = { hot:"tag-hot", new:"tag-new", rec:"tag-rec", best:"tag-best" };
    return tags.map(function (t) {
      return '<span class="product-tag ' + (cls[t] || "") + '">' + (map[t] || t) + '</span>';
    }).join("");
  }

  function productImageData(product) {
    var theme = {
      "의류": ["#e0f2fe", "#93c5fd", "#1d4ed8"],
      "액세서리": ["#faf5ff", "#d8b4fe", "#7e22ce"],
      "생활용품": ["#f0fdf4", "#86efac", "#15803d"],
      "식품": ["#fff7ed", "#fdba74", "#c2410c"],
      "뷰티": ["#fdf2f8", "#f9a8d4", "#be185d"],
      "전자기기": ["#f8fafc", "#94a3b8", "#334155"]
    };
    var colors = theme[product.cat] || ["#f3f4f6", "#d1d5db", "#374151"];
    var title = product.name.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
    var svg =
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 700 700">' +
        '<defs>' +
          '<linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">' +
            '<stop offset="0%" stop-color="' + colors[0] + '"/>' +
            '<stop offset="100%" stop-color="' + colors[1] + '"/>' +
          '</linearGradient>' +
          '<filter id="shadow" x="-20%" y="-20%" width="140%" height="140%">' +
            '<feDropShadow dx="0" dy="22" stdDeviation="24" flood-color="#111827" flood-opacity=".18"/>' +
          '</filter>' +
        '</defs>' +
        '<rect width="700" height="700" fill="url(#bg)"/>' +
        '<circle cx="590" cy="105" r="120" fill="#ffffff" opacity=".28"/>' +
        '<circle cx="90" cy="585" r="150" fill="#ffffff" opacity=".22"/>' +
        '<rect x="145" y="130" width="410" height="410" rx="46" fill="#ffffff" opacity=".9" filter="url(#shadow)"/>' +
        '<text x="350" y="355" text-anchor="middle" dominant-baseline="middle" font-size="145">' + product.emoji + '</text>' +
        '<rect x="170" y="485" width="360" height="76" rx="22" fill="#ffffff" opacity=".88"/>' +
        '<text x="350" y="520" text-anchor="middle" font-family="Arial, sans-serif" font-size="29" font-weight="700" fill="' + colors[2] + '">' + title + '</text>' +
        '<text x="350" y="552" text-anchor="middle" font-family="Arial, sans-serif" font-size="18" font-weight="700" fill="#6b7280">' + product.cat + '</text>' +
      '</svg>';
    return "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(svg);
  }

  function productThumbHTML(product) {
    var fallback = productImageData(product);
    var image = product.image || fallback;
    return '<img src="' + image + '" alt="' + product.name + '" loading="lazy" onerror="this.onerror=null;this.src=\'' + fallback + '\';">';
  }

  function productCardHTML(p, rank) {
    var rankBadge = "";
    if      (rank === 1) rankBadge = '<div class="rank-badge gold">1</div>';
    else if (rank === 2) rankBadge = '<div class="rank-badge silver">2</div>';
    else if (rank === 3) rankBadge = '<div class="rank-badge bronze">3</div>';
    else if (rank > 3)  rankBadge = '<div class="rank-badge">' + rank + '</div>';

    var priceRow = p.discount > 0
      ? '<span class="product-discount">-' + p.discount + '%</span>' +
        '<span class="product-price">' + fmt(p.price) + '</span>' +
        (rank === 0 ? '<span class="product-original">' + fmt(p.original) + '</span>' : '')
      : '<span class="product-price">' + fmt(p.price) + '</span>';

    return '<div class="product-card" data-id="' + p.id + '">' +
      '<div class="thumb-wrap">' +
        productThumbHTML(p) +
        rankBadge +
        '<div class="card-overlay">' +
          '<button class="card-add-btn" data-id="' + p.id + '" aria-label="장바구니에 담기">' +
            '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">' +
              '<path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/>' +
              '<line x1="3" y1="6" x2="21" y2="6"/>' +
              '<path d="M16 10a4 4 0 0 1-8 0"/>' +
            '</svg>' +
            '담기' +
          '</button>' +
        '</div>' +
      '</div>' +
      '<div class="product-info">' +
        '<div class="product-category">' + p.cat + '</div>' +
        '<div class="product-name">' + p.name + '</div>' +
        '<div class="product-price-row">' + priceRow + '</div>' +
        '<div class="product-tag-row">' + tagHTML(p.tags) + '</div>' +
      '</div>' +
    '</div>';
  }

  function attachCardEvents(container) {
    // 카드 영역 클릭 → 장바구니 추가
    container.querySelectorAll(".product-card").forEach(function (card) {
      card.addEventListener("click", function (e) {
        if (e.target.closest(".card-add-btn")) return; // 버튼은 별도 처리
        var id = Number(card.dataset.id);
        var p = products.find(function (x) { return x.id === id; });
        if (p) addToCart(p);
      });
    });
    // "담기" 오버레이 버튼
    container.querySelectorAll(".card-add-btn").forEach(function (btn) {
      btn.addEventListener("click", function (e) {
        e.stopPropagation();
        var id = Number(btn.dataset.id);
        var p = products.find(function (x) { return x.id === id; });
        if (p) addToCart(p);
      });
    });
  }

  // ── 인기 상품 렌더 ────────────────────────────
  var popularProducts = products.filter(function (p) { return p.popular; });
  var popularGrid = document.getElementById("popularGrid");
  popularGrid.innerHTML = popularProducts.map(function (p, i) { return productCardHTML(p, i + 1); }).join("");
  attachCardEvents(popularGrid);

  // ── 추천 상품 렌더 ────────────────────────────
  var recommendProducts = products.filter(function (p) { return p.recommend; });
  var recommendGrid = document.getElementById("recommendGrid");
  recommendGrid.innerHTML = recommendProducts.map(function (p) { return productCardHTML(p, 0); }).join("");
  attachCardEvents(recommendGrid);

  // ── 전체 상품 + 카테고리 필터 + 정렬 ──────────
  var currentCat  = "전체";
  var currentSort = "default";

  function getFiltered() {
    var list = currentCat === "전체"
      ? products.slice()
      : products.filter(function (p) { return p.cat === currentCat; });

    if      (currentSort === "price-asc")  list.sort(function (a, b) { return a.price - b.price; });
    else if (currentSort === "price-desc") list.sort(function (a, b) { return b.price - a.price; });
    else if (currentSort === "discount")   list.sort(function (a, b) { return b.discount - a.discount; });
    return list;
  }

  function renderAll() {
    var filtered = getFiltered();
    var allGrid = document.getElementById("allGrid");
    var countEl = document.getElementById("productCountNum");
    countEl.textContent = filtered.length;
    allGrid.innerHTML = filtered.length
      ? filtered.map(function (p) { return productCardHTML(p, 0); }).join("")
      : '<p style="color:var(--clr-text-muted);padding:32px 0;grid-column:1/-1">검색 결과가 없습니다.</p>';
    attachCardEvents(allGrid);
  }
  renderAll();

  // 정렬 선택
  document.getElementById("sortSelect").addEventListener("change", function () {
    currentSort = this.value;
    renderAll();
  });

  // ── 카테고리 클릭 ─────────────────────────────
  document.getElementById("catList").addEventListener("click", function (e) {
    var btn = e.target.closest(".cat-btn");
    if (!btn) return;
    currentCat = btn.dataset.cat;
    document.querySelectorAll(".cat-btn").forEach(function (b) { b.classList.remove("active"); });
    btn.classList.add("active");
    renderAll();
    document.getElementById("all-products").scrollIntoView({ behavior: "smooth", block: "start" });
  });

  // ── 검색 ─────────────────────────────────────
  document.querySelector(".search-box button").addEventListener("click", doSearch);
  document.getElementById("searchInput").addEventListener("keydown", function (e) {
    if (e.key === "Enter") doSearch();
  });

  function doSearch() {
    var q = document.getElementById("searchInput").value.trim().toLowerCase();
    if (!q) return;
    currentCat = "전체";
    currentSort = "default";
    document.querySelectorAll(".cat-btn").forEach(function (b) {
      b.classList.toggle("active", b.dataset.cat === "전체");
    });
    document.getElementById("sortSelect").value = "default";
    var allGrid = document.getElementById("allGrid");
    var countEl = document.getElementById("productCountNum");
    var filtered = products.filter(function (p) {
      return p.name.toLowerCase().includes(q) || p.cat.includes(q);
    });
    countEl.textContent = filtered.length;
    allGrid.innerHTML = filtered.length
      ? filtered.map(function (p) { return productCardHTML(p, 0); }).join("")
      : '<p style="color:var(--clr-text-muted);padding:32px 0;grid-column:1/-1">"' + q + '" 검색 결과가 없습니다.</p>';
    attachCardEvents(allGrid);
    document.getElementById("all-products").scrollIntoView({ behavior: "smooth" });
  }

  // ── 장바구니 열기/닫기 ────────────────────────
  function openCart()  {
    document.getElementById("cartSidebar").classList.add("is-open");
    document.getElementById("cartOverlay").classList.add("is-open");
    document.body.style.overflow = "hidden";
  }
  function closeCart() {
    document.getElementById("cartSidebar").classList.remove("is-open");
    document.getElementById("cartOverlay").classList.remove("is-open");
    document.body.style.overflow = "";
  }
  document.getElementById("cartOpenBtn").addEventListener("click", openCart);
  document.getElementById("cartCloseBtn").addEventListener("click", closeCart);
  document.getElementById("cartOverlay").addEventListener("click", closeCart);
  document.getElementById("checkoutBtn").addEventListener("click", function () {
    if (!cart.length) { showToast("장바구니가 비어 있습니다."); return; }
    alert("주문 기능은 준비 중입니다. 총 " + fmt(getTotal()) + " 상당의 상품을 주문합니다.");
  });

  // ── 챗봇 ─────────────────────────────────────
  var chatWidget   = document.getElementById("chatWidget");
  var chatToggle   = document.getElementById("chatToggle");
  var chatPanel    = document.getElementById("chatPanel");
  var chatLabel    = document.getElementById("chatToggleLabel");
  var chatMessages = document.getElementById("chatMessages");
  var chatInput    = document.getElementById("chatInput");
  var chatGreeted  = false;

  var faqs = [
    { q:"배송",     a:"주문 후 보통 1~3 영업일 이내 출고됩니다. 도서·산간 지역은 1~2일 추가될 수 있습니다." },
    { q:"교환",     a:"수령일 기준 7일 이내, 미사용·미개봉 상태라면 교환 가능합니다. 고객센터로 연락해 주세요." },
    { q:"반품",     a:"수령일 기준 7일 이내, 미사용·미개봉 상태라면 반품 가능합니다. 왕복 택배비는 고객 부담입니다." },
    { q:"무료배송", a:"5만 원 이상 구매 시 무료배송이 적용됩니다. 미만 구매 시 배송비 ₩3,000이 부과됩니다." },
    { q:"사이즈",   a:"상세 페이지의 사이즈 가이드를 참고해 주세요. 추가 문의는 1:1 채팅으로 알려 주시면 답변드립니다." },
    { q:"결제",     a:"신용카드, 계좌이체, 카카오페이, 네이버페이 등 다양한 방법으로 결제하실 수 있습니다." },
  ];

  function addMsg(text, type) {
    var div = document.createElement("div");
    div.className = "msg " + type;
    div.textContent = text;
    chatMessages.appendChild(div);
    chatMessages.scrollTop = chatMessages.scrollHeight;
  }

  function showTyping() {
    var el = document.createElement("div");
    el.className = "typing-indicator";
    el.id = "typingEl";
    el.innerHTML = "<span></span><span></span><span></span>";
    chatMessages.appendChild(el);
    chatMessages.scrollTop = chatMessages.scrollHeight;
  }
  function hideTyping() {
    var el = document.getElementById("typingEl");
    if (el) el.remove();
  }

  function botReply(userText) {
    showTyping();
    setTimeout(function () {
      hideTyping();
      var lower = userText.toLowerCase();
      var matched = faqs.find(function (f) { return lower.includes(f.q); });
      addMsg(
        matched
          ? matched.a
          : "죄송합니다, 정확한 답변을 드리기 어렵습니다. 고객센터(1588-0000)로 문의해 주시면 친절히 안내해 드리겠습니다.",
        "bot"
      );
    }, 900);
  }

  function sendMessage(text) {
    text = text.trim();
    if (!text) return;
    addMsg(text, "user");
    chatInput.value = "";
    botReply(text);
  }

  document.getElementById("quickBtns").addEventListener("click", function (e) {
    var btn = e.target.closest(".quick-btn");
    if (!btn) return;
    sendMessage(btn.dataset.q);
  });
  document.getElementById("chatSendBtn").addEventListener("click", function () { sendMessage(chatInput.value); });
  chatInput.addEventListener("keydown", function (e) { if (e.key === "Enter") sendMessage(chatInput.value); });

  function setChatOpen(open) {
    chatWidget.classList.toggle("is-open", open);
    chatToggle.setAttribute("aria-expanded", open ? "true" : "false");
    chatPanel.setAttribute("aria-hidden", open ? "false" : "true");
    chatLabel.textContent = open ? "채팅 닫기" : "채팅 열기";
    if (open && !chatGreeted) {
      chatGreeted = true;
      setTimeout(function () {
        addMsg("안녕하세요! SIMPLESHOP 고객 상담 챗봇입니다 😊", "bot");
        setTimeout(function () {
          addMsg("배송, 교환·반품, 무료배송, 사이즈 등 궁금한 점을 아래 버튼으로 빠르게 확인해 보세요!", "bot");
        }, 600);
      }, 300);
    }
    if (open) setTimeout(function () { chatInput.focus(); }, 250);
  }
  chatToggle.addEventListener("click", function () {
    setChatOpen(!chatWidget.classList.contains("is-open"));
  });

  // ── 맨 위로 버튼 ─────────────────────────────
  var backToTopBtn = document.getElementById("backToTop");
  window.addEventListener("scroll", function () {
    backToTopBtn.classList.toggle("visible", window.scrollY > 400);
  }, { passive: true });
  backToTopBtn.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  // ── 초기 렌더 ────────────────────────────────
  renderCart();
})();
