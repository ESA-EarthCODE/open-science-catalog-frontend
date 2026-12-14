import CONFIG from "../merged-config.js";
import { ensureStacBrowserLoaded } from "../stac-fields-setup.js";
import { setPageTitle } from "../utils/title.js";
import "../widgets/osc-product-header.js";
import "../widgets/osc-data-access.js";
import "../widgets/osc-fair-assessment.js";
import "../widgets/osc-forum-topics.js";

function toInternalBrowserPath(pathname) {
  const prefix = (CONFIG.pathPrefix || "/").replace(/\/?$/, "/");
  let rel = pathname || "";
  if (prefix !== "/" && rel.startsWith(prefix)) {
    rel = "/" + rel.slice(prefix.length);
  }
  rel = rel.replace(/^\/+/, "");
  if (!rel || rel === "catalog" || rel === "catalog/") {
    return "/";
  }
  if (!rel.startsWith("/")) {
    rel = "/" + rel;
  }
  if (rel === "/search" || rel === "/favorites" || rel === "/validation") {
    return rel;
  }
  if (rel.startsWith("/external/")) {
    let extPart = rel.slice("/external/".length);
    extPart = extPart
      .replace(/^https?:\/\//i, (m) => (m.toLowerCase().startsWith("http:") ? "http:/" : ""))
      .replace(/^https:\//i, "")
      .replace(/^http:\//i, "http:/");
    rel = `/external/${extPart}`;
  }
  if (!rel.endsWith(".json") && !rel.includes("?") && !rel.includes(".json?")) {
    rel = `${rel}.json`;
  }
  return rel;
}

function toOuterCleanPath(internalPath) {
  const prefix = (CONFIG.pathPrefix || "/").replace(/\/?$/, "/");
  if (!internalPath) return `${prefix}catalog`;
  const [pathname] = internalPath.split("?");
  let clean = pathname.replace(/\.json$/, "");
  if (!clean || clean === "/" || clean === "/index" || clean === "/catalog") {
    return `${prefix}catalog`;
  }
  if (clean.startsWith("/external/")) {
    let extPart = clean.slice("/external/".length);
    extPart = extPart
      .replace(/^https?:\/\//i, (m) => (m.toLowerCase().startsWith("http:") ? "http:/" : ""))
      .replace(/^https:\//i, "")
      .replace(/^http:\//i, "http:/");
    clean = `/external/${extPart}`;
  }
  return prefix + clean.replace(/^\/+/, "");
}

export function formatNaturalTemporalExtent(rawText, stacData) {
  if (!rawText) return null;
  const m = rawText.match(
    /(\d{4}-\d{2}-\d{2})(?:[ T](\d{2}:\d{2}:\d{2}))?(?:\s*UTC)?\s*[–—-]\s*(\d{4}-\d{2}-\d{2})(?:[ T](\d{2}:\d{2}:\d{2}))?(?:\s*UTC)?/
  );
  if (!m) return null;
  const startStr = m[1];
  const endStr = m[3];
  const r = new Date(startStr + "T00:00:00Z");
  const a = new Date(endStr + "T00:00:00Z");
  if (isNaN(r.getTime()) || isNaN(a.getTime())) return null;

  const monthNames = [
    "Jan", "Feb", "Mar", "Apr", "May", "Jun",
    "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"
  ];

  let cadence = null;
  const desc = (stacData?.description || "").toLowerCase();
  const title = (stacData?.title || "").toLowerCase();
  const keywords = Array.isArray(stacData?.keywords)
    ? stacData.keywords.join(" ").toLowerCase()
    : "";
  const combined = `${desc} ${title} ${keywords}`;

  if (stacData?.["osc:frequency"]) {
    cadence = String(stacData["osc:frequency"]).toLowerCase();
  } else if (/\b(monthly|monthly time step|monthly mean|1-month)\b/.test(combined)) {
    cadence = "monthly";
  } else if (/\b(daily|daily time step|daily mean|1-day)\b/.test(combined)) {
    cadence = "daily";
  } else if (/\b(annual|annually|yearly|annual resolution|annual mean)\b/.test(combined)) {
    cadence = "annual";
  } else if (/\b(weekly|8-day|10-day|16-day)\b/.test(combined)) {
    cadence = "weekly";
  } else if (/\b(hourly|3-hourly|6-hourly)\b/.test(combined)) {
    cadence = "hourly";
  }

  const sYear = r.getUTCFullYear();
  const sMonth = r.getUTCMonth();
  const sDay = r.getUTCDate();
  const eYear = a.getUTCFullYear();
  const eMonth = a.getUTCMonth();
  const eDay = a.getUTCDate();

  let formatted = "";
  if (cadence === "monthly") {
    formatted = `${monthNames[sMonth]} ${sYear} – ${monthNames[eMonth]} ${eYear}, monthly`;
  } else if (
    cadence === "annual" ||
    (sMonth === 0 && sDay === 1 && eMonth === 11 && (eDay === 31 || eDay === 30))
  ) {
    formatted = sYear === eYear ? `${sYear}` : `${sYear} – ${eYear}`;
    if (cadence && cadence !== "annual") formatted += `, ${cadence}`;
  } else if (sDay === 1 && (eDay >= 28 && eDay <= 31)) {
    formatted = `${monthNames[sMonth]} ${sYear} – ${monthNames[eMonth]} ${eYear}`;
    if (cadence) formatted += `, ${cadence}`;
  } else {
    formatted = `${sDay} ${monthNames[sMonth]} ${sYear} – ${eDay} ${monthNames[eMonth]} ${eYear}`;
    if (cadence) formatted += `, ${cadence}`;
  }

  return formatted;
}

function injectShadowEnhancements(browserEl) {
  const updateTemporalDisplays = () => {
    if (!browserEl.shadowRoot) return;
    const stacData =
      browserEl._lastStacData || browserEl._instance?.store?.state?.data;
    const valueCols = browserEl.shadowRoot.querySelectorAll(
      ".metadata .row, .metadata tr"
    );
    valueCols.forEach((row) => {
      if (row.textContent.includes("Temporal Extent")) {
        const valEl = row.querySelector(".value span, td:last-child");
        if (valEl && !valEl.dataset.naturalExtent) {
          const original = valEl.textContent.trim();
          const natural = formatNaturalTemporalExtent(original, stacData);
          if (natural) {
            valEl.dataset.naturalExtent = "true";
            valEl.title = original;
            valEl.textContent = natural;
          }
        }
      }

      // Also format Created and Updated dates without specific time
      const labelEl = row.querySelector(".label, th, dt, td:first-child");
      const titleAttr = (labelEl?.getAttribute("title") || "").toLowerCase();
      const labelText = (labelEl?.textContent || "").trim().toLowerCase();
      if (
        titleAttr.includes("updated") ||
        titleAttr.includes("created") ||
        labelText.includes("updated") ||
        labelText.includes("created") ||
        labelText.includes("release date")
      ) {
        if (
          (titleAttr === "updated" || labelText.includes("updated")) &&
          labelEl &&
          !labelEl.dataset.relabeled
        ) {
          labelEl.dataset.relabeled = "true";
          labelEl.textContent = "Last updated on OSC";
        }
        const valEl = row.querySelector(
          ".value > div, .value > span, .value, td:last-child, dd"
        );
        if (valEl && !valEl.dataset.dateOnly) {
          const original = valEl.textContent.trim();
          const dateMatch = original.match(
            /(\d{4}-\d{2}-\d{2})(?:[ T](\d{2}:\d{2}:\d{2}))?/
          );
          if (dateMatch && dateMatch[2]) {
            valEl.dataset.dateOnly = "true";
            valEl.title = original;
            valEl.textContent = dateMatch[1];
          }
        }
      }
    });

    if (
      browserEl.classList.contains("is-osc-product") &&
      typeof browserEl._applyProductItemsLayout === "function" &&
      browserEl.shadowRoot.querySelector(".cc")
    ) {
      const hasItemsPart = Boolean(
        browserEl.shadowRoot.querySelector('.cc [part~="items"]')
      );
      browserEl._applyProductItemsLayout(hasItemsPart);
    }

    const cardDates = browserEl.shadowRoot.querySelectorAll(".datetime small");
    cardDates.forEach((el) => {
      if (!el.dataset.naturalExtent) {
        const original = el.textContent.trim();
        const natural = formatNaturalTemporalExtent(original, null);
        if (natural) {
          el.dataset.naturalExtent = "true";
          el.title = original;
          el.textContent = natural;
        }
      }
    });
  };

  const attachStyles = () => {
    if (!browserEl.shadowRoot) return false;
    if (browserEl.shadowRoot.querySelector("#osc-shadow-overrides")) return true;
    const style = document.createElement("style");
    style.id = "osc-shadow-overrides";
    style.textContent = `
      h1, h2, h3, h4, h5, h6,
      .header-title span[role="banner"] {
        font-family: "NotesESAbold", sans-serif !important;
      }
      #stac-browser > header {
        background-color: transparent !important;
      }
      #stac-browser > header.scrolled {
        background-color: #f8f9fa !important;
      }
      :host(:not(.is-header-stuck)) #stac-browser > header.scrolled {
        background-color: transparent !important;
        border-bottom-color: transparent !important;
        box-shadow: none !important;
      }
      :host(.has-sticky-navbar) #stac-browser > header {
        transition: box-shadow 0.2s ease-in-out, top 0.25s ease;
      }
      #stac-browser #sidebar {
        padding-top: var(--osc-sidebar-top-offset, var(--sb-header-margin, 0px)) !important;
      }
      #stac-browser > header .site,
      #stac-browser > header .page {
        background: transparent !important;
        background-color: transparent !important;
      }
      #stac-browser .form-control,
      #stac-browser .form-select,
      #stac-browser .multiselect__tags,
      #stac-browser .multiselect__input,
      #stac-browser .multiselect__single {
        background-color: transparent !important;
      }
      .share > .btn-group > :not(a#popover-link-btn) {
        display: none !important;
      }
      .share > .btn-group > a#popover-link-btn {
        border-radius: 0.25rem !important;
      }
      :host(.is-osc-product) .cc .col.meta > :not(slot) {
        grid-column: 1;
        min-width: 0;
      }
      @media (min-width: 992px) {
        :host(.is-osc-product.has-osc-items) #stac-browser .cc > .row {
          --bs-gutter-x: 2.5rem;
          align-items: flex-start;
        }
      }
    `;
    browserEl.shadowRoot.appendChild(style);

    const observer = new MutationObserver(updateTemporalDisplays);
    observer.observe(browserEl.shadowRoot, { childList: true, subtree: true });
    updateTemporalDisplays();
    return true;
  };

  if (!attachStyles()) {
    const timer = setInterval(() => {
      if (attachStyles()) clearInterval(timer);
    }, 50);
  }
}

let headerSyncInitialized = false;

function computeHeaderOffsets() {
  const scrollTop =
    window.scrollY || document.documentElement.scrollTop || 0;
  const query = new URLSearchParams(window.location.search);
  const isEmbed =
    query.get("embed") === "true" ||
    document.body.classList.contains("is-embed");
  if (isEmbed) {
    return {
      headerMargin: 0,
      sidebarOffset: 0,
      isSticky: false,
      isHeaderStuck: scrollTop > 0,
    };
  }

  const wrapperEl = document.getElementById("esa-header-wrapper");
  if (!wrapperEl || getComputedStyle(wrapperEl).display === "none") {
    return {
      headerMargin: 0,
      sidebarOffset: 0,
      isSticky: false,
      isHeaderStuck: scrollTop > 0,
    };
  }

  const navEl = document.getElementById("esa-navbar-el");
  const siteHeader = navEl?.shadowRoot?.querySelector("#site-header");
  const isSticky = siteHeader
    ? siteHeader.classList.contains("is-sticky")
    : scrollTop > 500;

  const stickyHeight = isSticky
    ? Math.round(siteHeader?.offsetHeight || 76)
    : 0;
  const wrapperBottom = Math.max(
    0,
    Math.round(wrapperEl.getBoundingClientRect().bottom)
  );

  return {
    headerMargin: isSticky ? stickyHeight : 0,
    sidebarOffset: Math.max(wrapperBottom, stickyHeight),
    isSticky,
    isHeaderStuck: isSticky || (wrapperBottom <= 0 && scrollTop > 0),
  };
}

export function syncStacHeaderOffset(targetEl) {
  const browserEl = targetEl || document.querySelector("stac-browser");
  if (!browserEl) return;

  const { headerMargin, sidebarOffset, isSticky, isHeaderStuck } =
    computeHeaderOffsets();
  const marginVal = `${headerMargin}px`;
  const sidebarVal = `${sidebarOffset}px`;

  if (browserEl._lastHeaderMargin !== marginVal) {
    browserEl._lastHeaderMargin = marginVal;
    browserEl.style.setProperty("--sb-header-margin", marginVal);
  }
  if (browserEl._lastSidebarOffset !== sidebarVal) {
    browserEl._lastSidebarOffset = sidebarVal;
    browserEl.style.setProperty("--osc-sidebar-top-offset", sidebarVal);
  }
  browserEl.classList.toggle("has-sticky-navbar", isSticky);
  browserEl.classList.toggle("is-header-stuck", isHeaderStuck);
}

function ensureHeaderOffsetSync() {
  if (headerSyncInitialized) return;
  headerSyncInitialized = true;

  const onSync = () => syncStacHeaderOffset();
  window.addEventListener("scroll", onSync, { passive: true });
  window.addEventListener("resize", onSync, { passive: true });

  if (typeof ResizeObserver !== "undefined") {
    const ro = new ResizeObserver(onSync);
    const wrapperEl = document.getElementById("esa-header-wrapper");
    if (wrapperEl) ro.observe(wrapperEl);

    let observedSiteHeader = null;
    const bindSiteHeaderObserver = () => {
      const navEl = document.getElementById("esa-navbar-el");
      const siteHeader = navEl?.shadowRoot?.querySelector("#site-header");
      if (siteHeader && siteHeader !== observedSiteHeader) {
        if (observedSiteHeader) ro.unobserve(observedSiteHeader);
        observedSiteHeader = siteHeader;
        ro.observe(siteHeader);
      }
      if (
        navEl?.shadowRoot &&
        !navEl._headerOffsetShadowObserved &&
        typeof MutationObserver !== "undefined"
      ) {
        navEl._headerOffsetShadowObserved = true;
        const mo = new MutationObserver(() => {
          bindSiteHeaderObserver();
          onSync();
        });
        mo.observe(navEl.shadowRoot, { childList: true });
      }
    };

    bindSiteHeaderObserver();
    if (typeof customElements !== "undefined") {
      customElements.whenDefined("esa-navbar").then(bindSiteHeaderObserver);
    }
  }
}

export async function mountOrUpdateCatalogPage(
  container,
  pathname,
  onUrlSynced,
  isPopState = false
) {
  let browserEl = container.querySelector("stac-browser");
  const targetInternalPath = toInternalBrowserPath(pathname);

  if (browserEl) {
    ensureHeaderOffsetSync();
    syncStacHeaderOffset(browserEl);
    if (browserEl._currentInternalPath !== targetInternalPath) {
      browserEl._currentInternalPath = targetInternalPath;
      browserEl._navigatingProgrammatically = true;
      browserEl.navigate(targetInternalPath).finally(() => {
        browserEl._navigatingProgrammatically = false;
      });
    }
    return;
  }

  await ensureStacBrowserLoaded();

  container.innerHTML = `<div class="catalog-page-wrapper"></div>`;
  const wrapper = container.querySelector(".catalog-page-wrapper");

  const { headerMargin, sidebarOffset, isSticky, isHeaderStuck } =
    computeHeaderOffsets();
  const marginVal = `${headerMargin}px`;
  const sidebarVal = `${sidebarOffset}px`;

  browserEl = document.createElement("stac-browser");
  browserEl.setAttribute("url", CONFIG.catalogUrl);
  browserEl.setAttribute(
    "style",
    [
      "--bs-primary: #003247",
      "--bs-primary-rgb: 0, 50, 71",
      "--sb-on-primary: #ffffff",
      "--bs-secondary: #335e6f",
      "--bs-secondary-rgb: 51, 94, 111",
      "--sb-on-secondary: #ffffff",
      "--bs-info: #3f5f7a",
      "--bs-info-rgb: 63, 95, 122",
      "--bs-link-color: #003247",
      "--bs-link-color-rgb: 0, 50, 71",
      "--sb-header: #f8f9fa",
      "--sb-header-background: none",
      "--sb-header-color: #212529",
      "--sb-header-hover-color: #000000",
      "--sb-header-text-shadow: none",
      "--sb-header-button-background: transparent",
      `--sb-header-margin: ${marginVal}`,
      `--osc-sidebar-top-offset: ${sidebarVal}`,
    ].join("; ")
  );
  browserEl._lastHeaderMargin = marginVal;
  browserEl._lastSidebarOffset = sidebarVal;
  browserEl.classList.toggle("has-sticky-navbar", isSticky);
  browserEl.classList.toggle("is-header-stuck", isHeaderStuck);

  browserEl.config = {
    catalogUrl: CONFIG.catalogUrl,
    catalogTitle: CONFIG.catalogTitle,
    allowExternalAccess: CONFIG.allowExternalAccess,
    allowedDomains: CONFIG.allowedDomains,
    enforcedColorMode: CONFIG.enforcedColorMode || "light",
    detectLocaleFromBrowser: false,
    storeLocale: false,
    locale: CONFIG.locale || "en",
    fallbackLocale: CONFIG.fallbackLocale || "en",
    supportedLocales: CONFIG.supportedLocales || ["en"],
    cardViewMode: CONFIG.cardViewMode || "list",
    showFavorites: false,
    showSidebar: true,
    defaultCollectionSort: CONFIG.defaultCollectionSort || "title",
    showKeywordsInItemCards: false,
    showKeywordsInCatalogCards: false,
    preferredAssets: true,
    showThumbnailsAsAssets: false,
    maxEntriesPerPage: CONFIG.maxEntriesPerPage || 1000,
    socialSharing: CONFIG.socialSharing || ["email", "bsky", "mastodon", "x"],
    basemaps: CONFIG.basemaps,
    ignoreMetadata: CONFIG.ignoreMetadata,
    preprocessSTAC: CONFIG.preprocessSTAC,
  };

  // Create slotted Vanilla Web Component widgets
  const productHeader = document.createElement("osc-product-header");
  productHeader.setAttribute("slot", "root-before-content");

  const fairAssessment = document.createElement("osc-fair-assessment");
  const dataAccess = document.createElement("osc-data-access");

  const rightCol = document.createElement("div");
  rightCol.className = "osc-product-right-col";
  rightCol.setAttribute("slot", "view-catalog-meta-end");
  rightCol.hidden = true;
  rightCol.append(fairAssessment, dataAccess);

  const forumTopics = document.createElement("osc-forum-topics");
  forumTopics.setAttribute("slot", "view-catalog-meta-end");
  forumTopics.className = "osc-slot-full";

  const applyProductItemsLayout = (hasOscItems) => {
    browserEl.classList.toggle("has-osc-items", hasOscItems);
    const targetRightSlot = hasOscItems
      ? "view-catalog-items-start"
      : "view-catalog-meta-end";
    if (rightCol.getAttribute("slot") !== targetRightSlot) {
      rightCol.setAttribute("slot", targetRightSlot);
    }
    const targetForumSlot = hasOscItems ? "root-end" : "view-catalog-meta-end";
    if (forumTopics.getAttribute("slot") !== targetForumSlot) {
      forumTopics.setAttribute("slot", targetForumSlot);
    }
  };
  browserEl._applyProductItemsLayout = applyProductItemsLayout;

  browserEl.append(productHeader, rightCol, forumTopics);

  browserEl._currentInternalPath = targetInternalPath;
  let initialNavigationPending = targetInternalPath !== "/";
  browserEl._navigatingProgrammatically = initialNavigationPending;

  browserEl.addEventListener("navigate", (event) => {
    const internalPath = event.detail?.path || "/";
    if (initialNavigationPending && (internalPath === "/" || internalPath === "")) {
      return;
    }
    browserEl._currentInternalPath = internalPath.split("?")[0];
    const outerPath = toOuterCleanPath(internalPath);
    const currentSearch = window.location.search;
    const fullTarget = currentSearch ? `${outerPath}${currentSearch}` : outerPath;
    const isProgrammatic = browserEl._navigatingProgrammatically || isPopState;
    if (window.location.pathname !== outerPath) {
      if (isProgrammatic) {
        window.history.replaceState({}, "", fullTarget);
      } else {
        window.history.pushState({}, "", fullTarget);
      }
      if (typeof onUrlSynced === "function") {
        onUrlSynced(outerPath);
      }
    }

    if (window.parent && window.parent !== window) {
      window.parent.postMessage(
        {
          type: "navigate",
          navigate: event.detail || {},
          path: outerPath,
          url: event.detail?.url,
        },
        "*"
      );
    }
  });

  browserEl.addEventListener("data", (event) => {
    const stacData = event.detail?.data || null;
    const stacUrl = event.detail?.url || null;
    browserEl._lastStacData = stacData;

    if (browserEl._isLivePreview) {
      if (stacUrl === CONFIG.catalogUrl && browserEl._livePreviewData) {
        const store = browserEl._instance?.store;
        const pUrl = browserEl._livePreviewUrl;
        browserEl.setData(browserEl._livePreviewData, pUrl);
        if (store) {
          const reqUrl = store.getters.getRequestUrl(pUrl, null, true);
          store.commit("showPage", { url: reqUrl });
        }
        return;
      }
    }

    // Safeguard against upstream race condition (fixed in radiantearth/stac-browser#1035 on main,
    // pending merge into use-as-component): if a deep-link navigation was initiated on mount
    // and the initial root catalog load finishes slightly later and overwrites state.data,
    // immediately restore the requested deep-link entity.
    if (
      initialNavigationPending &&
      browserEl._currentInternalPath &&
      browserEl._currentInternalPath !== "/" &&
      stacUrl === CONFIG.catalogUrl &&
      browserEl._instance?.store
    ) {
      const store = browserEl._instance.store;
      const targetUrl = store.getters.fromBrowserPath(
        browserEl._currentInternalPath.replace(/^\/+/, "")
      );
      if (targetUrl && targetUrl !== CONFIG.catalogUrl) {
        store.dispatch("load", { url: targetUrl, show: true });
        return;
      }
    }

    const isOscProduct =
      typeof stacData?.["osc:type"] === "string" &&
      stacData["osc:type"].toLowerCase() === "product";
    const hasItemLinks =
      Array.isArray(stacData?.links) &&
      stacData.links.some((l) => l && (l.rel === "item" || l.rel === "items"));
    const hasItemAssets = Boolean(
      stacData?.item_assets &&
        typeof stacData.item_assets === "object" &&
        !Array.isArray(stacData.item_assets) &&
        Object.keys(stacData.item_assets).length > 0
    );

    browserEl.classList.toggle("is-osc-product", isOscProduct);
    applyProductItemsLayout(isOscProduct && (hasItemLinks || hasItemAssets));

    productHeader.stacUrl = stacUrl;
    productHeader.stac = stacData;

    dataAccess.stacUrl = stacUrl;
    dataAccess.stac = stacData;

    fairAssessment.stac = stacData;
    rightCol.hidden = fairAssessment.hidden && dataAccess.hidden;

    forumTopics.stac = stacData;
  });

  browserEl.addEventListener("title", (event) => {
    if (event.detail) {
      setPageTitle(event.detail);
    }
  });

  wrapper.appendChild(browserEl);
  injectShadowEnhancements(browserEl);
  ensureHeaderOffsetSync();
  syncStacHeaderOffset(browserEl);

  const notifyReady = () => {
    if (window.parent && window.parent !== window) {
      window.parent.postMessage(
        {
          type: "ready",
          ready: true,
          navigate: { path: targetInternalPath },
          path: toOuterCleanPath(targetInternalPath),
        },
        "*"
      );
    }
  };

  // Apply buffered live-preview STAC data if received during initial loading
  if (window.__pendingStacPreview && typeof browserEl.setData === "function") {
    browserEl._isLivePreview = true;
    browserEl._livePreviewData = window.__pendingStacPreview.data;
    browserEl._livePreviewUrl = window.__pendingStacPreview.url;
    const { data, url } = window.__pendingStacPreview;
    window.__pendingStacPreview = null;
    browserEl.setData(data, url);
  }

  if (targetInternalPath && targetInternalPath !== "/") {
    browserEl.navigate(targetInternalPath).finally(() => {
      initialNavigationPending = false;
      browserEl._navigatingProgrammatically = false;
      notifyReady();
    });
  } else {
    notifyReady();
  }
}
