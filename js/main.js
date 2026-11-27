/* =========================================================
   とうじょう米 - 共通レイアウト / 動作スクリプト
   ---------------------------------------------------------
   - 全ページ共通のヘッダー・モバイルナビ・フッターを生成して挿入します。
   - STORES（オンラインストア）のリンクは js/config.js から取得します。
   - ヘッダーのスクロール挙動・モバイルメニュー開閉も担当します。

   各 HTML 側の使い方:
     <div id="site-header" data-current="products"> …JS無効時用の <noscript> ナビ… </div>
        ... ページ本文 ...
     <div id="site-footer"> …JS無効時用の <noscript> リンク… </div>
     <script src="js/config.js"></script>
     <script src="js/main.js"></script>

   data-current : ナビの現在地（home / products / yamadanishiki / about、該当なしは空）
   data-variant : ヘッダーの見た目
                   （省略時）… 最上部では透明、下にスクロールすると黒に変化
                   "dark"   … 最初から黒で固定（ページ上部に写真がないページ用）

   ※ ナビ項目（NAV_ITEMS）やフッターのリンクを変更したときは、
     各 HTML の <noscript> 内のリンクもあわせて更新してください。
   ========================================================= */
(function () {
  "use strict";

  var CFG = (window.SITE_CONFIG && window.SITE_CONFIG.stores) || {};
  var STORE_BASE = CFG.base || "#";
  var STORE_ITEMS = CFG.items || {};

  /* ロゴ画像。width / height は画像の実寸（縦横比を先に伝えて読み込み時のずれを防ぐ） */
  var LOGO = { src: "images/logo.png", width: 1167, height: 340, alt: "とうじょう米" };

  /* 共通ナビ項目 */
  var NAV_ITEMS = [
    { key: "home",          href: "index.html",              label: "ホーム" },
    { key: "products",      href: "products.html",           label: "商品一覧" },
    { key: "yamadanishiki", href: "tojo-yamadanishiki.html", label: "東条産山田錦とは" },
    { key: "about",         href: "about.html",              label: "特A地区について" }
  ];

  /* 何px スクロールしたらヘッダーを黒に切り替えるか */
  var SCROLL_THRESHOLD = 40;

  /* 指定キーの STORES URL を返す（base または商品キー） */
  function storeUrl(key) {
    if (!key || key === "base") return STORE_BASE;
    return STORE_ITEMS[key] || STORE_BASE;
  }

  function logoImg(cls) {
    return '<img class="' + cls + '" src="' + LOGO.src + '" alt="' + LOGO.alt + '"' +
           ' width="' + LOGO.width + '" height="' + LOGO.height + '">';
  }

  function logoLink() {
    return '<a href="index.html" class="logo" aria-label="とうじょう米 ホーム">' + logoImg('logo-img') + '</a>';
  }

  function storeLink(label, cls) {
    return '<a href="' + STORE_BASE + '"' + (cls ? ' class="' + cls + '"' : '') +
           ' target="_blank" rel="noopener">' + label + '</a>';
  }

  /* ---- ヘッダー ---- */
  function buildHeader(current, variant) {
    var headerClass = (variant === "dark")
      ? "site-header is-fixed-dark"
      : "site-header";

    var navLinks = NAV_ITEMS.map(function (item) {
      var isCurrent = item.key === current;
      return '<a href="' + item.href + '" class="navlink' + (isCurrent ? ' current' : '') + '"' +
             (isCurrent ? ' aria-current="page"' : '') + '>' + item.label + '</a>';
    }).join("");

    return '' +
    '<header class="' + headerClass + '" id="siteHeader">' +
      '<div class="site-header__inner">' +
        '<div class="header-left">' +
          '<button type="button" class="nav-toggle" id="navToggle" aria-label="メニュー" aria-controls="mobileNav" aria-expanded="false"><span></span><span></span><span></span></button>' +
          logoLink() +
        '</div>' +
        '<nav class="header-nav" aria-label="メインメニュー">' + navLinks + '</nav>' +
        '<div class="header-right">' +
          '<a href="contact.html" class="pill-btn">お問い合わせはこちら</a>' +
          storeLink('STORESで購入', 'pill-btn pill-btn--store') +
        '</div>' +
      '</div>' +
    '</header>';
  }

  /* ---- モバイルナビ ---- */
  function buildMobileNav() {
    var links = NAV_ITEMS.map(function (item) {
      return '<a href="' + item.href + '">' + item.label + '</a>';
    }).join("");

    return '' +
    '<nav class="mobile-nav" id="mobileNav" aria-label="モバイルメニュー">' +
      '<div class="mobile-nav__top">' +
        logoLink() +
        '<button type="button" class="mobile-nav__close" id="mobileNavClose" aria-label="閉じる">×</button>' +
      '</div>' +
      links +
      '<a href="contact.html">お問い合わせ</a>' +
      storeLink('STORESで購入') +
    '</nav>';
  }

  /* ---- フッター ---- */
  function buildFooter() {
    return '' +
    '<footer class="site-footer">' +
      '<div class="container">' +
        '<div class="footer-grid">' +
          '<div>' +
            '<div class="footer-logo">' + logoImg('footer-logo-img') + '</div>' +
            '<p>兵庫県特A地区で育てる食用米ブランド。ヒノヒカリとコノホシを、産地から食卓へ。</p>' +
          '</div>' +
          '<div class="footer-col">' +
            '<h5>商品</h5>' +
            '<ul>' +
              '<li>' + storeLink('オンラインストア（STORES）') + '</li>' +
            '</ul>' +
          '</div>' +
          '<div class="footer-col">' +
            '<h5>サイト</h5>' +
            '<ul>' +
              '<li><a href="about.html">特A地区について</a></li>' +
              '<li><a href="tojo-yamadanishiki.html">東条産山田錦</a></li>' +
              '<li><a href="contact.html">お問い合わせ</a></li>' +
            '</ul>' +
          '</div>' +
          '<div class="footer-col">' +
            '<h5>規約・法令</h5>' +
            '<ul>' +
              '<li><a href="legal.html">利用規約・プライバシー</a></li>' +
              '<li><a href="legal.html#tokushoho">特定商取引法に基づく表記</a></li>' +
            '</ul>' +
          '</div>' +
        '</div>' +
        '<div class="footer-bottom">' +
          '<span>Copyright © 2026 とうじょう米. All Rights Reserved.</span>' +
          '<span class="footer-operator">運営団体：<a href="https://tojormo.com" target="_blank" rel="noopener">とうじょうRMO</a></span>' +
        '</div>' +
      '</div>' +
    '</footer>';
  }

  /* 本文中の STORES リンク（[data-store]）に config の URL を反映 */
  function applyStoreLinks(root) {
    var nodes = (root || document).querySelectorAll("[data-store]");
    Array.prototype.forEach.call(nodes, function (el) {
      el.setAttribute("href", storeUrl(el.getAttribute("data-store")));
    });
  }

  /* ヘッダー／フッターのプレースホルダーを実体に置換（中の <noscript> ごと置き換わる） */
  function injectLayout() {
    var headerRoot = document.getElementById("site-header");
    if (headerRoot) {
      var current = headerRoot.getAttribute("data-current") || "";
      var variant = headerRoot.getAttribute("data-variant") || "";
      headerRoot.outerHTML = buildHeader(current, variant) + buildMobileNav();
    }
    var footerRoot = document.getElementById("site-footer");
    if (footerRoot) {
      footerRoot.outerHTML = buildFooter();
    }
  }

  /* スクロールでヘッダーを透明 → 黒に切り替える */
  function initHeaderScroll() {
    var header = document.getElementById("siteHeader");
    if (!header || header.classList.contains("is-fixed-dark")) return;

    var ticking = false;
    function updateHeader() {
      ticking = false;
      header.classList.toggle("is-scrolled", window.scrollY > SCROLL_THRESHOLD);
    }
    function onScroll() {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(updateHeader);
    }
    updateHeader(); // リロード時・ページ途中から開いた場合にも対応
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  /* モバイルメニューの開閉 */
  function initMobileNav() {
    var toggle = document.getElementById("navToggle");
    var mobileNav = document.getElementById("mobileNav");
    var mobileClose = document.getElementById("mobileNavClose");
    if (!toggle || !mobileNav) return;

    function setOpen(isOpen) {
      mobileNav.classList.toggle("open", isOpen);
      toggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
    }

    toggle.addEventListener("click", function () { setOpen(true); });
    if (mobileClose) {
      mobileClose.addEventListener("click", function () { setOpen(false); });
    }
    Array.prototype.forEach.call(mobileNav.querySelectorAll("a"), function (a) {
      a.addEventListener("click", function () { setOpen(false); });
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && mobileNav.classList.contains("open")) {
        setOpen(false);
        toggle.focus();
      }
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    injectLayout();            // 1. 共通ヘッダー・フッターを挿入
    applyStoreLinks(document); // 2. 本文の STORES リンクを設定から反映
    initHeaderScroll();        // 3. ヘッダーのスクロール挙動
    initMobileNav();           // 4. モバイルメニューの開閉
  });
})();
