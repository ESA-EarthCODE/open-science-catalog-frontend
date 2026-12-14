import { test, expect } from "@playwright/test";

const CATALOG_BASE = "https://esa-earthcode.github.io/open-science-catalog-metadata-staging";

const mockRootCatalog = {
  type: "Catalog",
  stac_version: "1.0.0",
  id: "open-science-catalog",
  title: "Open Science Catalogue",
  description: "ESA Open Science Catalogue root metadata catalog.",
  links: [
    {
      rel: "root",
      href: `${CATALOG_BASE}/catalog.json`,
      type: "application/json",
    },
    {
      rel: "self",
      href: `${CATALOG_BASE}/catalog.json`,
      type: "application/json",
    },
    {
      rel: "child",
      href: `${CATALOG_BASE}/products/catalog.json`,
      type: "application/json",
      title: "Products",
    },
    {
      rel: "child",
      href: `${CATALOG_BASE}/projects/catalog.json`,
      type: "application/json",
      title: "Projects",
    },
  ],
};

const mockProductsCatalog = {
  type: "Catalog",
  stac_version: "1.0.0",
  id: "products",
  title: "Products",
  description: "Products catalog",
  links: [
    {
      rel: "root",
      href: `${CATALOG_BASE}/catalog.json`,
      type: "application/json",
    },
    {
      rel: "parent",
      href: `${CATALOG_BASE}/catalog.json`,
      type: "application/json",
    },
    {
      rel: "child",
      href: `${CATALOG_BASE}/products/test-ocean-product/collection.json`,
      type: "application/json",
      title: "Test Ocean Salinity Product",
    },
  ],
};

const mockExternalCollection = {
  type: "Collection",
  stac_version: "1.0.0",
  id: "4datlantic-ohc",
  title: "Ocean Heat Content Change",
  description: "External dataset for ocean heat content.",
  license: "CC-BY-4.0",
  extent: {
    spatial: { bbox: [[-180, -90, 180, 90]] },
    temporal: { interval: [["2020-01-01T00:00:00Z", "2024-12-31T23:59:59Z"]] },
  },
  links: [
    {
      rel: "root",
      href: "https://s3.waw4-1.cloudferro.com/EarthCODE/Catalogs/4datlantic-ohc/collection.json",
      type: "application/json",
      title: "Ocean Heat Content Change",
    },
    {
      rel: "self",
      href: "https://s3.waw4-1.cloudferro.com/EarthCODE/Catalogs/4datlantic-ohc/collection.json",
      type: "application/json",
    },
  ],
};

const mockProductCollection = {
  type: "Collection",
  stac_version: "1.0.0",
  id: "test-ocean-product",
  title: "Test Ocean Salinity Product",
  description: "High-resolution ocean salinity dataset for climate research.",
  license: "CC-BY-4.0",
  "osc:type": "product",
  "osc:project": "ocean-health",
  "osc:region": "Global",
  "osc:status": "completed",
  "sci:doi": "10.83395/test-canonical-doi",
  "fair:Findable_has_doi": true,
  "fair:Findable_rich_metadata": true,
  "fair:Accessible_general": true,
  "fair:Interoperable_uses_formal_language": true,
  "fair:Reusable_has_license": true,
  extent: {
    spatial: { bbox: [[-180, -90, 180, 90]] },
    temporal: { interval: [["2020-01-01T00:00:00Z", "2024-12-31T23:59:59Z"]] },
  },
  links: [
    {
      rel: "root",
      href: `${CATALOG_BASE}/catalog.json`,
      type: "application/json",
    },
    {
      rel: "self",
      href: `${CATALOG_BASE}/products/test-ocean-product/collection.json`,
      type: "application/json",
    },
    {
      rel: "parent",
      href: `${CATALOG_BASE}/products/catalog.json`,
      type: "application/json",
      title: "Products",
    },
    {
      rel: "related",
      href: `${CATALOG_BASE}/projects/ocean-health/collection.json`,
      type: "application/json",
      title: "Project: Ocean Health Initiative",
    },
    {
      rel: "related",
      href: `${CATALOG_BASE}/themes/oceans/catalog.json`,
      type: "application/json",
      title: "Theme: Oceans",
    },
    {
      rel: "related",
      href: `${CATALOG_BASE}/variables/sea-surface-salinity/catalog.json`,
      type: "application/json",
      title: "Variable: Sea Surface Salinity",
    },
    {
      rel: "related",
      href: `${CATALOG_BASE}/eo-missions/smos/catalog.json`,
      type: "application/json",
      title: "EO Mission: SMOS",
    },
    {
      rel: "has-version",
      href: `${CATALOG_BASE}/products/test-ocean-product/collection_v1.json`,
      type: "application/json",
      title: "Version 1.0",
    },
    {
      rel: "latest-version",
      href: `${CATALOG_BASE}/products/test-ocean-product/collection_v1.json`,
      type: "application/json",
      title: "Latest version",
    },
    {
      rel: "version-history",
      href: "https://api.test.datacite.org/dois/application/vnd.datacite.datacite+json/10.83395/test-canonical-doi",
      type: "application/vnd.datacite.datacite+json",
      title: "Version History (DataCite JSON)",
    },
    {
      rel: "via",
      href: "https://zenodo.org/records/123456",
      title: "Access",
    },
    {
      rel: "via",
      href: "https://opensciencedata.esa.int/stac-browser/#/external/https://s3.waw4-1.cloudferro.com/EarthCODE/Catalogs/4datlantic-ohc/collection.json",
      title: "Access",
    },
  ],
};

const mockVersionedProductCollection = {
  type: "Collection",
  stac_version: "1.0.0",
  id: "test-ocean-product-v1",
  title: "Test Ocean Salinity Product v1.0",
  description: "High-resolution ocean salinity dataset version 1.0.",
  license: "CC-BY-4.0",
  version: "1.0",
  "osc:type": "product",
  "osc:project": "ocean-health",
  "sci:doi": "10.83395/test-v1-doi",
  links: [
    {
      rel: "root",
      href: `${CATALOG_BASE}/catalog.json`,
      type: "application/json",
    },
    {
      rel: "self",
      href: `${CATALOG_BASE}/products/test-ocean-product/collection_v1.json`,
      type: "application/json",
    },
    {
      rel: "is-version-of",
      href: `${CATALOG_BASE}/products/test-ocean-product/collection.json`,
      type: "application/json",
      title: "Canonical version",
    },
    {
      rel: "version-history",
      href: "https://api.test.datacite.org/dois/application/vnd.datacite.datacite+json/10.83395/test-canonical-doi",
      type: "application/vnd.datacite.datacite+json",
      title: "Version History (DataCite JSON)",
    },
  ],
};

test.describe("Open Science Catalogue Frontend", () => {
  test.beforeEach(async ({ page }) => {
    await page.route(`${CATALOG_BASE}/catalog.json`, async (route) => {
      await route.fulfill({
        status: 200,
        contentType: "application/json",
        body: JSON.stringify(mockRootCatalog),
      });
    });

    await page.route(`${CATALOG_BASE}/products/catalog.json`, async (route) => {
      await route.fulfill({
        status: 200,
        contentType: "application/json",
        body: JSON.stringify(mockProductsCatalog),
      });
    });

    await page.route(
      `${CATALOG_BASE}/products/test-ocean-product/collection.json`,
      async (route) => {
        await route.fulfill({
          status: 200,
          contentType: "application/json",
          body: JSON.stringify(mockProductCollection),
        });
      }
    );

    await page.route(
      `${CATALOG_BASE}/products/test-ocean-product/collection_v1.json`,
      async (route) => {
        await route.fulfill({
          status: 200,
          contentType: "application/json",
          body: JSON.stringify(mockVersionedProductCollection),
        });
      }
    );

    await page.route(
      "https://s3.waw4-1.cloudferro.com/EarthCODE/Catalogs/4datlantic-ohc/collection.json",
      async (route) => {
        await route.fulfill({
          status: 200,
          contentType: "application/json",
          headers: {
            "access-control-allow-origin": "*",
          },
          body: JSON.stringify(mockExternalCollection),
        });
      }
    );

    await page.route("https://discourse-earthcode.eox.at/**", async (route) => {
      await route.fulfill({
        status: 200,
        contentType: "application/json",
        body: JSON.stringify({ topics: [], posts: [] }),
      });
    });
  });

  test("renders the ESA shell and landing page at /", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator("esa-header")).toBeAttached();
    await expect(page.locator("esa-navbar")).toBeAttached();
    await expect(page.locator("#indexIframe")).toBeVisible();

    const iframe = page.frameLocator("#indexIframe");
    await expect(
      iframe.getByRole("heading", { name: /(Welcome to the|EarthCODE) Open Science Catalogue/ })
    ).toBeVisible();
    await expect(
      iframe.getByText("A catalogue of geoscience products, datasets, software, workflows")
    ).toBeVisible();
    await expect(
      iframe.locator(".hero-buttons a.btn-cta.primary")
    ).toBeVisible();
    await expect(
      iframe.locator(".hero-buttons a.btn-cta.secondary")
    ).toBeVisible();

    // Verify community contributions section changes
    await expect(
      iframe.getByRole("heading", {
        name: "The Open Science Catalogue grows through community contributions",
        exact: true,
      })
    ).toBeVisible();
    await expect(
      iframe.locator("#workspace-btn")
    ).toHaveText("Workspace");
    await expect(
      iframe.locator("#forum-btn")
    ).toHaveText("EarthCODE Forum");

    // Verify background image is set on the hero section
    const bgImage = await iframe.locator(".hero-section").evaluate((el) => {
      return window.getComputedStyle(el).backgroundImage;
    });
    expect(bgImage).toMatch(/(earthcode-infographic-pillars-Nologo|EarthCODE_EO_science_cataloque-V3)\.jpg/);
  });

  test("renders the About page at /about (and backwards-compatible /fair) and Privacy Notice at /privacy-notice", async ({
    page,
  }) => {
    await page.goto("/about");
    await expect(
      page.getByRole("heading", { name: "About the Open Science Catalogue" })
    ).toBeVisible();
    await expect(
      page.getByRole("heading", { name: "What products can I find here?" })
    ).toBeVisible();
    await expect(
      page.getByRole("heading", { name: "The FAIR Assessment Tool" })
    ).toBeVisible();
    await expect(page.getByRole("heading", { name: /Findable/i }).first()).toBeVisible();

    // Backwards-compatible /fair route
    await page.goto("/fair");
    await expect(
      page.getByRole("heading", { name: "About the Open Science Catalogue" })
    ).toBeVisible();

    await page.goto("/privacy-notice");
    await expect(page.locator(".esa-footer")).toBeVisible();
  });

  test("properly handles mobile header height relations with multi-line brand title", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 375, height: 667 });
    await page.goto("/about");

    const dimensions = await page.evaluate(() => {
      const wrapper = document.getElementById("esa-header-wrapper");
      const mainView = document.getElementById("main-view");
      const navEl = document.getElementById("esa-navbar-el");
      const siteHeader = navEl?.shadowRoot?.querySelector("#site-header");
      const esaHeader = document.querySelector("esa-header")?.shadowRoot?.querySelector("#esa-header");
      return {
        wrapperHeight: wrapper?.offsetHeight,
        wrapperBottom: wrapper?.getBoundingClientRect().bottom,
        mainViewTop: mainView?.getBoundingClientRect().top,
        siteHeaderBottom: siteHeader?.getBoundingClientRect().bottom,
        esaHeaderHeight: esaHeader?.offsetHeight,
      };
    });

    // On mobile (<480px), the title wraps to 2 lines (~104px navbar + 56px esa-header = 160px)
    expect(dimensions.wrapperHeight).toBeGreaterThanOrEqual(160);
    // Wrapper bottom must match or exceed site-header bottom (zero overlap into mainView)
    expect(dimensions.mainViewTop).toBeGreaterThanOrEqual(dimensions.siteHeaderBottom - 1);
    expect(dimensions.wrapperBottom).toBeGreaterThanOrEqual(dimensions.siteHeaderBottom - 1);
  });

  test("opens mobile menu overlay and automatically closes it when a nav link is clicked", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 375, height: 667 });
    await page.goto("/about");

    const menuOpenBtn = page.locator("esa-navbar #menu-open");
    const menuOverlay = page.locator("esa-menu .c-menu");
    const closeBtn = page.locator("esa-menu #menu-close");

    await expect(menuOverlay).not.toHaveClass(/is-open/);
    await expect(page.locator("body")).not.toHaveClass(/is-locked/);

    // Open mobile menu
    await menuOpenBtn.click();
    await expect(menuOverlay).toHaveClass(/is-open/);
    await expect(page.locator("body")).toHaveClass(/is-locked/);

    // Close using close button
    await closeBtn.click();
    await expect(menuOverlay).not.toHaveClass(/is-open/);
    await expect(page.locator("body")).not.toHaveClass(/is-locked/);

    // Open mobile menu again
    await menuOpenBtn.click();
    await expect(menuOverlay).toHaveClass(/is-open/);
    await expect(page.locator("body")).toHaveClass(/is-locked/);

    // Click a nav link inside the mobile menu (e.g. Search)
    const searchLink = page.locator("esa-menu a.c-nav-link", { hasText: "Search" });
    await searchLink.click();

    // Verify page navigated to /search
    await expect(page).toHaveURL(/\/search$/);
    await expect(page.locator("#searchIframe")).toBeVisible();

    // Verify mobile menu overlay is automatically closed and body is unlocked
    await expect(menuOverlay).not.toHaveClass(/is-open/);
    await expect(page.locator("body")).not.toHaveClass(/is-locked/);

    // Open mobile menu from /search and click About
    await menuOpenBtn.click();
    await expect(menuOverlay).toHaveClass(/is-open/);
    await expect(page.locator("body")).toHaveClass(/is-locked/);

    const aboutLink = page.locator("esa-menu a.c-nav-link", { hasText: "About" });
    await aboutLink.click();

    await expect(page).toHaveURL(/\/about$/);
    await expect(page.getByRole("heading", { name: "About the Open Science Catalogue" })).toBeVisible();
    await expect(menuOverlay).not.toHaveClass(/is-open/);
    await expect(page.locator("body")).not.toHaveClass(/is-locked/);

    // Open mobile menu and click external link (API Access), verify menu closes and unlocks body
    await menuOpenBtn.click();
    await expect(menuOverlay).toHaveClass(/is-open/);
    await expect(page.locator("body")).toHaveClass(/is-locked/);

    const [newPage] = await Promise.all([
      page.context().waitForEvent("page"),
      page.locator("esa-menu a.c-nav-link", { hasText: "API Access" }).click(),
    ]);
    await newPage.close();

    await expect(menuOverlay).not.toHaveClass(/is-open/);
    await expect(page.locator("body")).not.toHaveClass(/is-locked/);
  });

  test("renders the standalone /fair-preview page and supports embed=true", async ({ page }) => {
    await page.goto(
      "/fair-preview?title=Preview%20Dataset&Findable_has_doi=true&Accessible_general=true&embed=true"
    );
    await expect(page.getByRole("heading", { name: "Preview Dataset" })).toBeVisible();
    await expect(page.locator(".fair-assessment")).toBeVisible();
    // In embed=true mode, ESA header and footer are hidden
    await expect(page.locator("#esa-header-wrapper")).toBeHidden();
    await expect(page.locator("#esa-footer")).toBeHidden();
  });

  test("keeps FAIR Assessment chart and category cards free of overlap and horizontal clipping across desktop and mobile viewports", async ({
    page,
  }) => {
    const measureFairGeometry = async () => {
      return await page.evaluate(() => {
        const browser = document.querySelector("stac-browser");
        const intro = browser?.shadowRoot?.querySelector("section.intro");
        const fair = document.querySelector("osc-fair-assessment .fair-assessment");
        const chartContainer = document.querySelector("osc-fair-assessment .chart-container");
        const infoBtn = document.querySelector("osc-fair-assessment .fair-info-btn");
        const table = document.querySelector("osc-fair-assessment .fair-table");
        const rect = (el) => {
          if (!el) return null;
          const b = el.getBoundingClientRect();
          return {
            top: Math.round(b.top),
            bottom: Math.round(b.bottom),
            left: Math.round(b.left),
            right: Math.round(b.right),
            width: Math.round(b.width),
            height: Math.round(b.height),
          };
        };
        const boxesOverlap = (a, b) =>
          a && b && a.left < b.right && a.right > b.left && a.top < b.bottom && a.bottom > b.top;
        const introBox = rect(intro);
        const chartBox = rect(chartContainer);
        const infoBox = rect(infoBtn);
        const tableBox = rect(table);
        return {
          introBox,
          chartBox,
          infoBox,
          tableBox,
          overlapsIntro: boxesOverlap(chartBox, introBox),
          overlapsTable: boxesOverlap(chartBox, tableBox),
          infoOverlapsTable: boxesOverlap(infoBox, tableBox),
          tableScrollWidth: table?.scrollWidth ?? 0,
          tableClientWidth: table?.clientWidth ?? 0,
          fairOverflow: fair ? fair.scrollWidth > fair.clientWidth + 1 : false,
        };
      });
    };

    // 1. Medium 2-column desktop (1100px): stacks chart above category list inside right column
    await page.setViewportSize({ width: 1100, height: 900 });
    await page.goto("/products/test-ocean-product/collection");
    await expect(page.locator("osc-fair-assessment .fair-assessment")).toBeVisible({
      timeout: 15000,
    });

    const at1100 = await measureFairGeometry();
    expect(at1100.overlapsIntro).toBe(false);
    expect(at1100.overlapsTable).toBe(false);
    expect(at1100.infoOverlapsTable).toBe(false);
    expect(at1100.tableBox.top).toBeGreaterThanOrEqual(at1100.chartBox.bottom);
    expect(at1100.tableScrollWidth).toBeLessThanOrEqual(at1100.tableClientWidth + 1);

    // 2. Wide 2-column desktop (1440px): places chart and category list side-by-side cleanly
    await page.setViewportSize({ width: 1440, height: 900 });
    const at1440 = await measureFairGeometry();
    expect(at1440.overlapsIntro).toBe(false);
    expect(at1440.overlapsTable).toBe(false);
    expect(at1440.infoOverlapsTable).toBe(false);
    expect(at1440.tableBox.left).toBeGreaterThanOrEqual(at1440.chartBox.right);
    expect(at1440.tableScrollWidth).toBeLessThanOrEqual(at1440.tableClientWidth + 1);

    // 3. Narrow mobile (375px): fits within viewport without horizontal overflow
    await page.setViewportSize({ width: 375, height: 812 });
    const at375 = await measureFairGeometry();
    expect(at375.overlapsTable).toBe(false);
    expect(at375.infoOverlapsTable).toBe(false);
    expect(at375.fairOverflow).toBe(false);
    expect(at375.tableScrollWidth).toBeLessThanOrEqual(at375.tableClientWidth + 1);
  });

  test("embeds <stac-browser> web component at /catalog and renders root catalog", async ({
    page,
  }) => {
    await page.goto("/catalog");
    const browserEl = page.locator("stac-browser");
    await expect(browserEl).toBeAttached();
    await expect(browserEl.getByText("Products", { exact: true })).toBeVisible({ timeout: 15000 });
    await expect(browserEl.getByText("Projects", { exact: true })).toBeVisible();
  });

  test("renders custom Product header, Data Access, and FAIR Assessment via Web Component slots on product pages", async ({
    page,
  }) => {
    await page.goto("/products/test-ocean-product/collection");
    const browserEl = page.locator("stac-browser");
    await expect(browserEl).toHaveClass(/is-osc-product/, { timeout: 15000 });

    // 1. Slotted <osc-product-header> web component renders title, project, themes, variables, missions, and Canonical DOI
    const header = page.locator("osc-product-header .osc-product-header");
    await expect(header).toBeVisible();
    await expect(
      header.getByRole("heading", { name: "Test Ocean Salinity Product" })
    ).toBeVisible();
    await expect(header.getByText("Ocean Health Initiative")).toBeVisible();
    await expect(header.getByText("Oceans")).toBeVisible();
    await expect(header.getByText("Sea Surface Salinity")).toBeVisible();
    await expect(header.getByText("SMOS")).toBeVisible();
    await expect(header.locator(".doi-type-badge").getByText("Canonical DOI")).toBeVisible();
    await expect(header.getByText("10.83395/test-canonical-doi")).toBeVisible();

    // 1b. Verify Static Catalog and STAC source dropdowns are harmonized with clickable links
    const staticCatalogBtn = header.locator('button[title="Static Catalog"]');
    await staticCatalogBtn.click();
    const staticCatalogBox = header.locator('.nav-center .osc-popover-box');
    await expect(staticCatalogBox).toBeVisible();
    await expect(staticCatalogBox.getByText("Open Science Catalogue")).toBeVisible();
    const staticCatalogLink = staticCatalogBox.locator('a[target="_blank"]');
    await expect(staticCatalogLink).toBeVisible();
    await expect(staticCatalogLink).toHaveAttribute(
      "href",
      "https://esa-earthcode.github.io/open-science-catalog-metadata-staging/catalog.json"
    );
    await expect(staticCatalogBox.getByText("Open Root JSON")).toHaveCount(0);

    const stacSourceBtn = header.locator('button[title="Details about the STAC source"]');
    await stacSourceBtn.click();
    const stacSourceBox = header.locator('.action-buttons .osc-popover-box');
    await expect(stacSourceBox).toBeVisible();
    const stacSourceLink = stacSourceBox.locator('a[target="_blank"]');
    await expect(stacSourceLink).toBeVisible();
    await expect(stacSourceLink).toHaveAttribute("href", /test-ocean-product\/collection\.json/);

    // 2. Default STAC Browser internal header is hidden via ::part(header)
    const internalHeaderDisplay = await browserEl.evaluate((el) => {
      const h = el.shadowRoot?.querySelector('[part~="header"]');
      return h ? getComputedStyle(h).display : null;
    });
    expect(internalHeaderDisplay).toBe("none");

    // 3. Slotted <osc-data-access> web component renders external Zenodo access link
    const dataAccess = page.locator("osc-data-access .osc-data-access");
    await expect(dataAccess).toBeVisible();
    await expect(dataAccess.getByText("Access the Data")).toBeVisible();
    await expect(dataAccess.getByText("Access Zenodo Repository")).toBeVisible();

    // 4. Slotted <osc-fair-assessment> web component renders FAIR checklist
    const fairWidget = page.locator("osc-fair-assessment .fair-assessment");
    await expect(fairWidget).toBeVisible();
    await expect(fairWidget.getByText("FAIR Assessment")).toBeVisible();

    // 5. Canonical product collection suppresses false "Outdated" deprecation warning
    await expect(browserEl.locator(".deprecation")).toHaveCount(0);

    // 6. Verify 2-column desktop layout: native description on the left, Data Access on the right
    await page.setViewportSize({ width: 1280, height: 900 });
    const introBox = await browserEl.locator("section.intro").boundingBox();
    const dataAccessBox = await dataAccess.boundingBox();
    expect(introBox).not.toBeNull();
    expect(dataAccessBox).not.toBeNull();
    expect(dataAccessBox.x).toBeGreaterThan(introBox.x + 200);

    // 7. Verify version history JSON link is suppressed from "Additional Resources" in STAC Browser
    await expect(browserEl.locator(".additional-resources")).toHaveCount(0);
    await expect(
      browserEl.locator(".metadata").getByText("Version History (DataCite JSON)")
    ).toHaveCount(0);

    // 8. Open DOI & Version History popover: verify available versions and DataCite JSON link
    const doiInfoBtn = header.locator(".info-btn");
    await expect(doiInfoBtn).toBeVisible();
    await doiInfoBtn.click();

    const doiPopover = header.locator(".doi-popover-content");
    await expect(doiPopover).toBeVisible();
    await expect(doiPopover.getByText("Canonical DOI", { exact: true })).toBeVisible();
    await expect(doiPopover.getByText("Available versions:")).toBeVisible();
    await expect(doiPopover.getByRole("link", { name: "Version 1.0" })).toBeVisible();
    await expect(doiPopover.getByText("Version history:")).toBeVisible();

    const versionHistoryLink = doiPopover.getByRole("link", {
      name: /Version History \(DataCite JSON\)/i,
    });
    await expect(versionHistoryLink).toBeVisible();
    await expect(versionHistoryLink).toHaveAttribute(
      "href",
      "https://api.test.datacite.org/dois/application/vnd.datacite.datacite+json/10.83395/test-canonical-doi"
    );
    await expect(versionHistoryLink).toHaveAttribute("target", "_blank");
  });

  test("renders version DOI popover with link to Canonical collection and DataCite JSON version history", async ({
    page,
  }) => {
    await page.goto("/products/test-ocean-product/collection_v1");
    const browserEl = page.locator("stac-browser");
    await expect(browserEl).toHaveClass(/is-osc-product/, { timeout: 15000 });

    const header = page.locator("osc-product-header .osc-product-header");
    await expect(header).toBeVisible();
    await expect(header.locator(".doi-type-badge").getByText("DOI (v1.0)")).toBeVisible();
    await expect(header.getByText("10.83395/test-v1-doi")).toBeVisible();

    // Verify version history JSON link is suppressed from "Additional Resources"
    await expect(browserEl.locator(".additional-resources")).toHaveCount(0);
    await expect(
      browserEl.locator(".metadata").getByText("Version History (DataCite JSON)")
    ).toHaveCount(0);

    // Click popover info button
    const doiInfoBtn = header.locator(".info-btn");
    await expect(doiInfoBtn).toBeVisible();
    await doiInfoBtn.click();

    const doiPopover = header.locator(".doi-popover-content");
    await expect(doiPopover).toBeVisible();
    await expect(doiPopover.getByText("DOI (v1.0)")).toBeVisible();
    await expect(doiPopover.getByText("Go to Canonical version →")).toBeVisible();
    await expect(doiPopover.getByText("Version history:")).toBeVisible();

    const versionHistoryLink = doiPopover.getByRole("link", {
      name: /Version History \(DataCite JSON\)/i,
    });
    await expect(versionHistoryLink).toBeVisible();
    await expect(versionHistoryLink).toHaveAttribute(
      "href",
      "https://api.test.datacite.org/dois/application/vnd.datacite.datacite+json/10.83395/test-canonical-doi"
    );
    await expect(versionHistoryLink).toHaveAttribute("target", "_blank");
  });

  test("detects Canonical DOI and suppresses false Outdated banner when canonical collection uses latest-version without has-version", async ({
    page,
  }) => {
    const mockCanonicalLatestOnly = {
      type: "Collection",
      stac_version: "1.0.0",
      id: "test-canonical-latest-only",
      title: "Test Canonical Latest-Only Product",
      description: "Canonical product collection emitting latest-version and version-history without has-version.",
      license: "CC-BY-4.0",
      "osc:type": "product",
      "osc:project": "ocean-health",
      "sci:doi": "10.83395/test-latest-only-doi",
      links: [
        {
          rel: "root",
          href: `${CATALOG_BASE}/catalog.json`,
          type: "application/json",
        },
        {
          rel: "self",
          href: `${CATALOG_BASE}/products/test-canonical-latest-only/collection.json`,
          type: "application/json",
        },
        {
          rel: "latest-version",
          href: `${CATALOG_BASE}/products/test-canonical-latest-only/collection_v0.json`,
          type: "application/json",
          title: "Latest version",
        },
        {
          rel: "version-history",
          href: "https://api.test.datacite.org/dois/application/vnd.datacite.datacite+json/10.83395/test-latest-only-doi",
          type: "application/vnd.datacite.datacite+json",
          title: "Version History (DataCite JSON)",
        },
      ],
    };

    await page.route(
      `${CATALOG_BASE}/products/test-canonical-latest-only/collection.json`,
      async (route) => {
        await route.fulfill({
          status: 200,
          contentType: "application/json",
          body: JSON.stringify(mockCanonicalLatestOnly),
        });
      }
    );

    await page.goto("/products/test-canonical-latest-only/collection");
    const browserEl = page.locator("stac-browser");
    await expect(browserEl).toHaveClass(/is-osc-product/, { timeout: 15000 });

    const header = page.locator("osc-product-header .osc-product-header");
    await expect(header).toBeVisible();
    await expect(header.locator(".doi-type-badge")).toHaveText("Canonical DOI");
    await expect(browserEl.locator(".deprecation")).toHaveCount(0);

    await header.locator(".info-btn").click();
    const doiPopover = header.locator(".doi-popover-content");
    await expect(doiPopover).toBeVisible();
    await expect(doiPopover.getByRole("link", { name: "Version 0" })).toBeVisible();
    await expect(
      doiPopover.getByRole("link", { name: /Version History \(DataCite JSON\)/i })
    ).toBeVisible();
  });

  test("supports embed=true on /catalog to hide ESA chrome and reset header margin", async ({
    page,
  }) => {
    await page.goto("/catalog?embed=true");
    const browserEl = page.locator("stac-browser");
    await expect(browserEl).toBeAttached();

    // In embed=true mode, ESA chrome is hidden
    await expect(page.locator("#esa-header-wrapper")).toBeHidden();
    await expect(page.locator("#esa-footer")).toBeHidden();
    await expect(page.locator("#suggest-changes-dial")).toBeHidden();

    // Verify --sb-header-margin is set to 0px for frameless embedding
    const headerMargin = await browserEl.evaluate((el) => {
      return el.style.getPropertyValue("--sb-header-margin");
    });
    expect(headerMargin).toBe("0px");
  });

  test("emits navigate and ready postMessage events to parent when embedded in an iframe", async ({
    page,
  }) => {
    // Navigate to root first so that iframe creation inherits the proper origin
    await page.goto("/");
    await page.evaluate(() => {
      window.receivedMessages = [];
      window.addEventListener("message", (event) => {
        if (event.data && (event.data.navigate || event.data.type === "ready")) {
          window.receivedMessages.push(event.data);
        }
      });
      const iframe = document.createElement("iframe");
      iframe.id = "test-frame";
      iframe.src = "/catalog?embed=true";
      document.body.appendChild(iframe);
    });

    // Wait until parent receives at least one navigate or ready message
    await page.waitForFunction(
      () => {
        return (
          window.receivedMessages &&
          window.receivedMessages.some((msg) => msg.navigate || msg.type === "ready")
        );
      },
      { timeout: 15000 }
    );

    const messages = await page.evaluate(() => window.receivedMessages);
    expect(messages.length).toBeGreaterThan(0);
    const hasNavigate = messages.some((m) => !!m.navigate);
    expect(hasNavigate).toBe(true);
  });

  test("renders on-the-fly STAC entity preview injected via window.postMessage", async ({
    page,
  }) => {
    await page.goto("/catalog?embed=true");
    const browserEl = page.locator("stac-browser");
    await expect(browserEl).toBeAttached();

    // Inject custom STAC data on-the-fly via window.postMessage
    const previewData = {
      type: "Collection",
      stac_version: "1.0.0",
      id: "preview-live-collection",
      title: "Live Editor Preview Dataset",
      description: "On-the-fly STAC entity preview injected from git-clerk.",
      license: "CC-BY-4.0",
      "osc:type": "product",
      extent: {
        spatial: { bbox: [[-180, -90, 180, 90]] },
        temporal: { interval: [["2023-01-01T00:00:00Z", "2024-01-01T00:00:00Z"]] },
      },
      links: [],
    };

    await page.evaluate((data) => {
      window.postMessage({ data }, "*");
    }, previewData);

    // Verify STAC Browser renders the injected title and description
    await expect(page.getByRole("heading", { name: "Live Editor Preview Dataset" })).toBeVisible({
      timeout: 15000,
    });
    await expect(
      page.getByText("On-the-fly STAC entity preview injected from git-clerk.")
    ).toBeVisible();
  });

  test("buffers and applies postMessage preview data when received while at root /", async ({
    page,
  }) => {
    // Navigate to root / (the landing page)
    await page.goto("/");
    await expect(page.locator(".landing-iframe-wrapper")).toBeAttached();

    const previewData = {
      type: "Collection",
      stac_version: "1.0.0",
      id: "buffered-preview-collection",
      title: "Buffered Preview Dataset from Root",
      description: "Injected while on landing page and auto-navigated to catalog.",
      license: "CC-BY-4.0",
      "osc:type": "product",
      extent: {
        spatial: { bbox: [[-180, -90, 180, 90]] },
        temporal: { interval: [["2023-01-01T00:00:00Z", "2024-01-01T00:00:00Z"]] },
      },
      links: [],
    };

    // Post data while on the landing page
    await page.evaluate((data) => {
      window.postMessage({ data }, "*");
    }, previewData);

    // Verify it automatically navigates to /catalog and renders the preview data
    await expect(
      page.getByRole("heading", { name: "Buffered Preview Dataset from Root" })
    ).toBeVisible({ timeout: 15000 });
    await expect(
      page.getByText("Injected while on landing page and auto-navigated to catalog.")
    ).toBeVisible();
  });

  test("updates document.title when navigating across routes and does not remain stuck", async ({
    page,
  }) => {
    // 1. Root landing page
    await page.goto("/");
    expect(await page.title()).toBe("EarthCODE Open Science Catalogue");

    // 2. Metrics page
    await page.goto("/metrics");
    expect(await page.title()).toBe("Metrics - EarthCODE Open Science Catalogue");

    // 3. Search page
    await page.goto("/search");
    expect(await page.title()).toBe("Search - EarthCODE Open Science Catalogue");

    // 4. About page
    await page.goto("/about");
    expect(await page.title()).toBe("About - EarthCODE Open Science Catalogue");

    // 5. Privacy Notice page
    await page.goto("/privacy-notice");
    expect(await page.title()).toBe("Privacy Notice - EarthCODE Open Science Catalogue");

    // 6. FAIR preview with custom title
    await page.goto("/fair-preview?title=Custom%20Dataset");
    expect(await page.title()).toBe("Custom Dataset - FAIR Assessment - EarthCODE Open Science Catalogue");

    // 7. Catalog page updates to STAC entity title
    await page.goto("/catalog");
    const browserEl = page.locator("stac-browser");
    await expect(browserEl).toBeAttached();
    await expect(page).toHaveTitle(/EarthCODE Open Science Catalog|Open Science Catalog/);

    // 8. SPA navigation from catalog back to metrics resets title and is not stuck on catalog title
    await page.evaluate(() => {
      window.navigateTo("/metrics");
    });
    await expect(page).toHaveTitle("Metrics - EarthCODE Open Science Catalogue");

    // 9. SPA navigation to search
    await page.evaluate(() => {
      window.navigateTo("/search");
    });
    await expect(page).toHaveTitle("Search - EarthCODE Open Science Catalogue");

    // 10. SPA navigation back to root
    await page.evaluate(() => {
      window.navigateTo("/");
    });
    await expect(page).toHaveTitle("EarthCODE Open Science Catalogue");
  });

  test("properly registers history entries when browsing inside catalog and handles back/forward buttons", async ({
    page,
  }) => {
    // 1. Start on the landing page
    await page.goto("/");
    await expect(page.locator("#indexIframe")).toBeVisible();

    // 2. Navigate to /catalog
    await page.evaluate(() => window.navigateTo("/catalog"));
    await expect(page).toHaveURL(/\/catalog$/);
    const browserEl = page.locator("stac-browser");
    await expect(browserEl).toBeAttached();
    await expect(browserEl.getByText("Products", { exact: true })).toBeVisible({ timeout: 15000 });

    // 3. Click "Products" inside STAC Browser
    await browserEl.getByText("Products", { exact: true }).click();
    await expect(page).toHaveURL(/\/products\/catalog$/);
    await expect(
      browserEl.getByText("Test Ocean Salinity Product", { exact: true })
    ).toBeVisible({ timeout: 15000 });

    // 4. Click "Test Ocean Salinity Product" inside STAC Browser
    await browserEl.getByText("Test Ocean Salinity Product", { exact: true }).click();
    await expect(page).toHaveURL(/\/products\/test-ocean-product\/collection$/);
    await expect(
      page.locator("osc-product-header").getByRole("heading", { name: "Test Ocean Salinity Product" })
    ).toBeVisible({ timeout: 15000 });

    // 5. Click browser Back: must return to /products/catalog (NOT outside the catalog!)
    await page.goBack();
    await expect(page).toHaveURL(/\/products\/catalog$/);
    await expect(
      browserEl.getByText("Test Ocean Salinity Product", { exact: true })
    ).toBeVisible({ timeout: 15000 });

    // 6. Click browser Back again: must return to /catalog
    await page.goBack();
    await expect(page).toHaveURL(/\/catalog$/);
    await expect(browserEl.getByText("Products", { exact: true })).toBeVisible({ timeout: 15000 });

    // 7. Click browser Back again: must return to / (landing page)
    await page.goBack();
    await expect(page).toHaveURL(/\/$/);
    await expect(page.locator("#indexIframe")).toBeVisible();

    // 8. Click browser Forward: should return to /catalog
    await page.goForward();
    await expect(page).toHaveURL(/\/catalog$/);
    await expect(browserEl.getByText("Products", { exact: true })).toBeVisible({ timeout: 15000 });

    // 9. Click browser Forward again: should return to /products/catalog
    await page.goForward();
    await expect(page).toHaveURL(/\/products\/catalog$/);
    await expect(
      browserEl.getByText("Test Ocean Salinity Product", { exact: true })
    ).toBeVisible({ timeout: 15000 });
  });

  test("properly displays external STAC data and opens external catalogue links on current domain", async ({
    page,
  }) => {
    // 1. Visit product page that contains an external STAC catalog access link
    await page.goto("/products/test-ocean-product/collection");
    const dataAccess = page.locator("osc-data-access .osc-data-access");
    await expect(dataAccess).toBeVisible({ timeout: 15000 });

    // 2. Verify external access link unwraps legacy opensciencedata stac-browser URL:
    // Subtitle displays real data host (s3.waw4-1.cloudferro.com/...) rather than opensciencedata.esa.int/stac-browser/
    await expect(
      dataAccess.getByText("s3.waw4-1.cloudferro.com/EarthCODE/Catalogs/4datlantic-ohc/collection.json")
    ).toBeVisible();

    // 3. Find the "Browse Catalogue" button for this external catalog:
    // It must use an in-app link on the current domain/origin (not target="_blank" to opensciencedata.esa.int)
    const browseCatBtn = dataAccess.locator(
      'a[data-osc-link*="/external/s3.waw4-1.cloudferro.com/EarthCODE/Catalogs/4datlantic-ohc/collection"]'
    );
    await expect(browseCatBtn).toBeVisible();
    await expect(browseCatBtn).toHaveText(/Browse Catalogue/);

    // 4. Click "Browse Catalogue": navigates on the current host to /external/...
    await browseCatBtn.click();
    await expect(page).toHaveURL(
      /\/external\/s3\.waw4-1\.cloudferro\.com\/EarthCODE\/Catalogs\/4datlantic-ohc\/collection$/
    );

    // 5. STAC Browser renders the external collection data properly
    const browserEl = page.locator("stac-browser");
    await expect(
      browserEl.getByRole("heading", { name: "Ocean Heat Content Change" })
    ).toBeVisible({ timeout: 15000 });
    await expect(
      browserEl.getByText("External dataset for ocean heat content.")
    ).toBeVisible();

    // 6. Browser Back returns to the product page on the current domain
    await page.goBack();
    await expect(page).toHaveURL(/\/products\/test-ocean-product\/collection$/);
    await expect(dataAccess).toBeVisible({ timeout: 15000 });

    // 7. Direct visit with protocol prefix (/external/https://...) normalizes cleanly to /external/s3...
    await page.goto(
      "/external/https://s3.waw4-1.cloudferro.com/EarthCODE/Catalogs/4datlantic-ohc/collection.json"
    );
    await expect(
      browserEl.getByRole("heading", { name: "Ocean Heat Content Change" })
    ).toBeVisible({ timeout: 15000 });
    await expect(page).toHaveURL(
      /\/external\/s3\.waw4-1\.cloudferro\.com\/EarthCODE\/Catalogs\/4datlantic-ohc\/collection$/
    );
  });

  test("keeps STAC Browser sticky header and sidebar flush without gaps across scroll positions, mobile, and embed mode", async ({
    page,
  }) => {
    const tallCatalog = {
      ...mockProductsCatalog,
      links: [
        ...mockProductsCatalog.links,
        ...Array.from({ length: 40 }, (_, idx) => ({
          rel: "child",
          href: `${CATALOG_BASE}/products/item-${idx}/collection.json`,
          type: "application/json",
          title: `Scrollable Test Dataset ${idx + 1}`,
        })),
      ],
    };

    await page.route(`${CATALOG_BASE}/products/catalog.json`, async (route) => {
      await route.fulfill({
        status: 200,
        contentType: "application/json",
        body: JSON.stringify(tallCatalog),
      });
    });

    const measureHeaderState = async (scrollY) => {
      return await page.evaluate(async (y) => {
        window.scrollTo(0, y);
        await new Promise((r) => setTimeout(r, 350));
        const wrapper = document.getElementById("esa-header-wrapper");
        const siteHeader = document
          .getElementById("esa-navbar-el")
          ?.shadowRoot?.querySelector("#site-header");
        const browser = document.querySelector("stac-browser");
        const stacHeader = browser?.shadowRoot?.querySelector("#stac-browser > header");
        const stacPage = stacHeader?.querySelector(".page");
        const sidebar = browser?.shadowRoot?.querySelector("#sidebar");
        return {
          scrollY: window.scrollY,
          wrapperBottom: wrapper ? Math.round(wrapper.getBoundingClientRect().bottom) : 0,
          isSticky: !!siteHeader?.classList.contains("is-sticky"),
          siteHeaderBottom: siteHeader ? Math.round(siteHeader.getBoundingClientRect().bottom) : 0,
          stacHeaderTop: stacHeader ? Math.round(stacHeader.getBoundingClientRect().top) : null,
          stacPageTop: stacPage ? Math.round(stacPage.getBoundingClientRect().top) : null,
          hideSiteHeader: !!stacHeader?.classList.contains("hide-site-header"),
          sidebarOffsetVar: browser?.style.getPropertyValue("--osc-sidebar-top-offset"),
          sidebarPaddingTop: sidebar ? getComputedStyle(sidebar).paddingTop : null,
        };
      }, scrollY);
    };

    // 1. Desktop viewport (1280x800)
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto("/products/catalog");
    const browserEl = page.locator("stac-browser");
    await expect(
      browserEl.getByText("Scrollable Test Dataset 1", { exact: true })
    ).toBeVisible({ timeout: 15000 });

    const at0 = await measureHeaderState(0);
    expect(at0.isSticky).toBe(false);
    expect(Math.abs(at0.stacHeaderTop - at0.wrapperBottom)).toBeLessThanOrEqual(1);
    expect(at0.sidebarOffsetVar).toBe(`${at0.wrapperBottom}px`);

    const at100 = await measureHeaderState(100);
    expect(at100.isSticky).toBe(false);
    expect(Math.abs(at100.stacHeaderTop - at100.wrapperBottom)).toBeLessThanOrEqual(1);
    expect(at100.sidebarOffsetVar).toBe(`${at100.wrapperBottom}px`);

    const at300 = await measureHeaderState(300);
    expect(at300.isSticky).toBe(false);
    expect(at300.wrapperBottom).toBeLessThanOrEqual(0);
    expect(Math.abs(at300.stacHeaderTop)).toBeLessThanOrEqual(1);
    expect(at300.sidebarOffsetVar).toBe("0px");

    const at600 = await measureHeaderState(600);
    expect(at600.isSticky).toBe(true);
    expect(at600.siteHeaderBottom).toBeGreaterThan(60);
    expect(Math.abs(at600.stacHeaderTop - at600.siteHeaderBottom)).toBeLessThanOrEqual(1);
    expect(at600.sidebarOffsetVar).toBe(`${at600.siteHeaderBottom}px`);

    // Verify opening STAC Browser #sidebar offcanvas aligns cleanly below sticky navbar
    await page.evaluate(() => {
      const browser = document.querySelector("stac-browser");
      const browseBtn = [
        ...(browser?.shadowRoot?.querySelectorAll("header button") || []),
      ].find((b) => b.textContent.includes("Browse") || b.title?.includes("Browse"));
      browseBtn?.click();
    });
    const sidebarTopAt600 = await page.evaluate(async () => {
      await new Promise((r) => setTimeout(r, 300));
      const browser = document.querySelector("stac-browser");
      const offcanvasHeader = browser?.shadowRoot?.querySelector("#sidebar .offcanvas-header");
      const top = offcanvasHeader ? Math.round(offcanvasHeader.getBoundingClientRect().top) : null;
      browser?.shadowRoot?.querySelector("#sidebar .btn-close")?.click();
      return top;
    });
    expect(Math.abs(sidebarTopAt600 - at600.siteHeaderBottom)).toBeLessThanOrEqual(1);

    // 2. Mobile viewport (375x812)
    await page.setViewportSize({ width: 375, height: 812 });
    const mob0 = await measureHeaderState(0);
    expect(Math.abs(mob0.stacHeaderTop - mob0.wrapperBottom)).toBeLessThanOrEqual(1);

    const mob350 = await measureHeaderState(350);
    expect(mob350.isSticky).toBe(false);
    expect(mob350.hideSiteHeader).toBe(true);
    expect(Math.abs(mob350.stacPageTop)).toBeLessThanOrEqual(1);

    const mob600 = await measureHeaderState(600);
    expect(mob600.isSticky).toBe(true);
    expect(mob600.hideSiteHeader).toBe(true);
    expect(Math.abs(mob600.stacPageTop - mob600.siteHeaderBottom)).toBeLessThanOrEqual(1);

    // Scrolling slightly back up on mobile (>500) reveals .site flush below sticky navbar
    const mob550 = await measureHeaderState(550);
    expect(mob550.isSticky).toBe(true);
    expect(mob550.hideSiteHeader).toBe(false);
    expect(Math.abs(mob550.stacHeaderTop - mob550.siteHeaderBottom)).toBeLessThanOrEqual(1);

    // 3. Embed mode (?embed=true) sticks at top: 0 across all scroll positions
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto("/products/catalog?embed=true");
    await expect(
      browserEl.getByText("Scrollable Test Dataset 1", { exact: true })
    ).toBeVisible({ timeout: 15000 });

    for (const y of [0, 100, 300, 600]) {
      const emb = await measureHeaderState(y);
      expect(Math.abs(emb.stacHeaderTop)).toBeLessThanOrEqual(1);
      expect(emb.sidebarOffsetVar).toBe("0px");
    }
  });

  test("uses case-insensitive CQL2 casei() for text and keywords search and preserves all other filters on /search.html", async ({
    page,
  }) => {
    const capturedRequests = [];
    const mockCatalogUrl = "https://mock-catalog.test";
    const mockApiUrl = "https://mock-stac-api.test";

    await page.route(`${mockCatalogUrl}/**`, async (route) => {
      const url = route.request().url();
      const headers = { "access-control-allow-origin": "*" };
      if (url.endsWith("/themes/catalog.json")) {
        return route.fulfill({
          status: 200,
          contentType: "application/json",
          headers,
          body: JSON.stringify({
            links: [
              { rel: "child", href: `${mockCatalogUrl}/themes/oceans/catalog.json`, title: "Oceans" },
            ],
          }),
        });
      }
      return route.fulfill({
        status: 200,
        contentType: "application/json",
        headers,
        body: JSON.stringify({ links: [] }),
      });
    });

    await page.route(`${mockApiUrl}/collections**`, async (route) => {
      const reqUrl = new URL(route.request().url());
      capturedRequests.push(reqUrl);
      const filter = reqUrl.searchParams.get("filter") || "";
      const collections = [];
      if (!filter.includes("LIKE") || filter.toLowerCase().includes("casei('%harp%')")) {
        collections.push({
          id: "harp-software",
          title: "HARP software",
          description: "Atmospheric data harmonization toolkit.",
          keywords: ["workflow", "theme_oceans", "HARP"],
          extent: { temporal: { interval: [["2020-01-01T00:00:00Z", null]] } },
          created: "2024-01-01T00:00:00Z",
          updated: "2024-06-01T00:00:00Z",
        });
      }
      if (
        !filter.includes("updated") &&
        (!filter.includes("LIKE") || filter.toLowerCase().includes("casei('%agricem_ds_italy%')"))
      ) {
        collections.push({
          id: "agricemdsitaly",
          title: "AgriCEM_DS_Italy",
          description: "Representative dataset of the AgriCEM project.",
          keywords: ["product", "theme_land", "project_agricem"],
          extent: { temporal: { interval: [["2025-05-04T00:00:00Z", "2025-10-12T00:00:00Z"]] } },
          created: "2026-10-08T15:29:17Z",
        });
      }
      return route.fulfill({
        status: 200,
        contentType: "application/json",
        headers: { "access-control-allow-origin": "*" },
        body: JSON.stringify({
          collections,
          numberMatched: collections.length,
          links: [],
        }),
      });
    });

    const initialSettledResponse = page.waitForResponse(
      (res) =>
        res.url().includes(`${mockApiUrl}/collections`) &&
        res.url().includes("sortby=%2Btitle")
    );
    await page.goto(
      `/search.html?baseUrl=${encodeURIComponent(mockCatalogUrl)}&apiUrl=${encodeURIComponent(mockApiUrl)}`
    );
    await initialSettledResponse;

    const itemFilter = page.locator("eox-itemfilter#itemfilter");
    await expect(itemFilter).toHaveClass(/ready/, { timeout: 15000 });
    await expect(page.locator("#results .card-title")).toContainText(["HARP software", "AgriCEM_DS_Italy"]);

    const initialReq = capturedRequests.find((u) => u.searchParams.has("sortby"));
    expect(initialReq.searchParams.has("filter")).toBe(false);
    expect(initialReq.searchParams.has("datetime")).toBe(false);

    // 1. UI freetext search input with lowercase "harp"
    capturedRequests.length = 0;
    const freetextResponsePromise = page.waitForResponse(
      (res) => res.url().includes(`${mockApiUrl}/collections`) && res.url().includes("casei")
    );
    const searchInput = page.getByPlaceholder(
      "Search in titles, descriptions and keywords"
    );
    await searchInput.fill("harp");
    await searchInput.dispatchEvent("input");
    await freetextResponsePromise;

    const freetextReq = capturedRequests.find((u) =>
      (u.searchParams.get("filter") || "").includes("casei('%harp%')")
    );
    expect(freetextReq).toBeTruthy();
    expect(freetextReq.searchParams.get("filter-lang")).toBe("cql2-text");
    expect(freetextReq.searchParams.get("filter")).toBe(
      "(casei(title) LIKE casei('%harp%') OR casei(description) LIKE casei('%harp%') OR casei(keywords) LIKE casei('%harp%'))"
    );
    expect(freetextReq.searchParams.has("datetime")).toBe(false);
    await expect(page.locator("#results .card-title")).toContainText(["HARP software"]);

    // 1b. UI freetext search for collection without `updated` property ("AgriCEM_DS_Italy")
    capturedRequests.length = 0;
    const agricemResponsePromise = page.waitForResponse(
      (res) => res.url().includes(`${mockApiUrl}/collections`) && res.url().includes("AgriCEM_DS_Italy")
    );
    await searchInput.fill("AgriCEM_DS_Italy");
    await searchInput.dispatchEvent("input");
    await agricemResponsePromise;
    await expect(page.locator("#results .card-title")).toContainText(["AgriCEM_DS_Italy"]);

    // 2. Keywords text filter with mixed case & single quote escaping
    capturedRequests.length = 0;
    const kwResponsePromise = page.waitForResponse(
      (res) => res.url().includes(`${mockApiUrl}/collections`) && res.url().includes("Ocean")
    );
    await page.evaluate(() => {
      const el = document.querySelector("#itemfilter");
      const res = el.externalFilter([], {
        keywords: { stringifiedState: "Ocean's" },
      });
      return res.fetchFn(res.url);
    });
    await kwResponsePromise;

    const kwReq = capturedRequests.find((u) =>
      (u.searchParams.get("filter") || "").includes("Ocean''s")
    );
    expect(kwReq).toBeTruthy();
    expect(kwReq.searchParams.get("filter-lang")).toBe("cql2-text");
    expect(kwReq.searchParams.get("filter")).toBe(
      "casei(keywords) LIKE casei('%Ocean''s%')"
    );

    // 3. All other filters combined: Type, Categories, Spatial, datetime, updated, sortby
    const sortResponsePromise = page.waitForResponse(
      (res) => res.url().includes(`${mockApiUrl}/collections`) && res.url().includes("sortby=-updated")
    );
    await page.selectOption("#sort-select", "-updated");
    await sortResponsePromise;

    capturedRequests.length = 0;
    const combinedResponsePromise = page.waitForResponse(
      (res) => res.url().includes(`${mockApiUrl}/collections`) && res.url().includes("HaRp")
    );
    await page.evaluate(() => {
      const el = document.querySelector("#itemfilter");
      const res = el.externalFilter([], {
        "title|description|keywords": { stringifiedState: "HaRp" },
        keywords: { stringifiedState: "Atmosphere" },
        "osc:type": { state: { Workflow: true, Product: false } },
        themes: { state: { Oceans: true } },
        geometry: { state: [-10, 35, 25, 60] },
        datetime: { state: { min: "2021-01-01", max: "2023-12-31" } },
        updated: { state: { min: "2024-01-01", max: "2024-12-31" } },
      });
      return res.fetchFn(res.url);
    });
    await combinedResponsePromise;

    const combinedReq = capturedRequests.find((u) =>
      (u.searchParams.get("filter") || "").includes("HaRp")
    );
    expect(combinedReq).toBeTruthy();
    const combinedFilter = combinedReq.searchParams.get("filter");
    expect(combinedReq.searchParams.get("filter-lang")).toBe("cql2-text");
    expect(combinedReq.searchParams.get("bbox")).toBe("-10.0000,35.0000,25.0000,60.0000");
    expect(combinedReq.searchParams.get("datetime")).toBe(
      "2021-01-01T00:00:00.000Z/2023-12-31T00:00:00.000Z"
    );
    expect(combinedReq.searchParams.get("sortby")).toBe("-updated");
    expect(combinedFilter).toContain(
      "(casei(title) LIKE casei('%HaRp%') OR casei(description) LIKE casei('%HaRp%') OR casei(keywords) LIKE casei('%HaRp%'))"
    );
    expect(combinedFilter).toContain("casei(keywords) LIKE casei('%Atmosphere%')");
    expect(combinedFilter).toContain("keywords LIKE '%workflow%'");
    expect(combinedFilter).toContain("(keywords LIKE '%theme_oceans%')");
    expect(combinedFilter).toContain("updated >= '2024-01-01T00:00:00.000Z'");
    expect(combinedFilter).toContain("updated <= '2024-12-31T00:00:00.000Z'");
  });

  test("eliminates layout holes on Product pages across FAIR/no-FAIR, tall-right/tall-left, and STAC Items states", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1280, height: 900 });

    const measureProductLayout = async () => {
      return await page.evaluate(() => {
        const browser = document.querySelector("stac-browser");
        const shadow = browser?.shadowRoot;
        const rect = (el) => {
          if (!el) return null;
          const b = el.getBoundingClientRect();
          return {
            top: Math.round(b.top),
            bottom: Math.round(b.bottom),
            left: Math.round(b.left),
            right: Math.round(b.right),
            width: Math.round(b.width),
            height: Math.round(b.height),
          };
        };
        const leftSections = [
          ...(shadow?.querySelectorAll(".cc .col.meta > section") || []),
        ].map((el) => ({
          className: el.className,
          box: rect(el),
        }));
        const fairEl = document.querySelector("osc-fair-assessment");
        const dataAccessEl = document.querySelector("osc-data-access");
        const forumEl = document.querySelector("osc-forum-topics");
        const itemsSection = shadow?.querySelector('[part~="items"] .items');
        return {
          hasOscItems: browser?.classList.contains("has-osc-items") || false,
          leftSections,
          fairHidden: fairEl?.hidden ?? null,
          fairDisplay: fairEl ? getComputedStyle(fairEl).display : null,
          fairBox: rect(fairEl),
          dataAccessHidden: dataAccessEl?.hidden ?? null,
          dataAccessBox: rect(dataAccessEl),
          itemsBox: rect(itemsSection),
          forumHidden: forumEl?.hidden ?? null,
          forumDisplay: forumEl ? getComputedStyle(forumEl).display : null,
          forumBox: rect(forumEl),
        };
      });
    };

    // 1. Product WITH FAIR Assessment + Data Access
    await page.goto("/products/test-ocean-product/collection");
    const browserEl = page.locator("stac-browser");
    await expect(browserEl).toHaveClass(/is-osc-product/, { timeout: 15000 });
    await expect(page.locator("osc-fair-assessment .fair-assessment")).toBeVisible();
    await expect(page.locator("osc-data-access .osc-data-access")).toBeVisible();
    await expect(page.locator("osc-forum-topics .forum-topics")).toBeVisible();

    const withFair = await measureProductLayout();
    expect(withFair.fairHidden).toBe(false);
    expect(withFair.dataAccessHidden).toBe(false);
    expect(withFair.forumHidden).toBe(false);
    expect(withFair.leftSections.length).toBeGreaterThanOrEqual(2);

    // Left column sections stack flush with no mid-column holes
    for (let i = 1; i < withFair.leftSections.length; i++) {
      const gap =
        withFair.leftSections[i].box.top - withFair.leftSections[i - 1].box.bottom;
      expect(gap).toBeLessThanOrEqual(32);
    }

    // Right column aligns at top with intro and stacks Data Access directly below FAIR
    expect(
      Math.abs(withFair.fairBox.top - withFair.leftSections[0].box.top)
    ).toBeLessThanOrEqual(4);
    expect(withFair.dataAccessBox.top - withFair.fairBox.bottom).toBeLessThanOrEqual(8);

    // Expand all FAIR categories to make right column taller than left column;
    // left column sections must still remain tightly stacked with zero holes
    const categoryHeaders = page.locator("osc-fair-assessment [data-category-key]");
    const catCount = await categoryHeaders.count();
    for (let i = 0; i < catCount; i++) {
      await categoryHeaders.nth(i).click();
    }
    const tallRight = await measureProductLayout();
    for (let i = 1; i < tallRight.leftSections.length; i++) {
      const gap =
        tallRight.leftSections[i].box.top - tallRight.leftSections[i - 1].box.bottom;
      expect(gap).toBeLessThanOrEqual(32);
    }

    // Full-width forum topics sits below both columns
    const maxColBottom = Math.max(
      tallRight.leftSections[tallRight.leftSections.length - 1].box.bottom,
      tallRight.dataAccessBox.bottom
    );
    expect(tallRight.forumBox.top).toBeGreaterThanOrEqual(maxColBottom - 2);
    expect(tallRight.forumBox.width).toBeGreaterThan(
      tallRight.leftSections[0].box.width + 200
    );

    // 2. Product WITHOUT FAIR Assessment: no empty grid hole at top-right
    await page.goto("/products/test-ocean-product/collection_v1");
    await expect(browserEl).toHaveClass(/is-osc-product/, { timeout: 15000 });
    await expect(page.locator("osc-data-access .osc-data-access")).toBeVisible();

    const withoutFair = await measureProductLayout();
    expect(withoutFair.fairHidden).toBe(true);
    expect(withoutFair.fairDisplay).toBe("none");
    expect(
      Math.abs(withoutFair.dataAccessBox.top - withoutFair.leftSections[0].box.top)
    ).toBeLessThanOrEqual(4);

    // 3. Product WITH STAC Items (rel="item") and failed forum fetch (empty forum hidden)
    const mockProductWithItems = {
      ...mockVersionedProductCollection,
      id: "test-product-with-items",
      title: "Test Product With Items",
      links: [
        ...mockVersionedProductCollection.links,
        {
          rel: "item",
          href: `${CATALOG_BASE}/products/test-product-with-items/item-1.json`,
          type: "application/geo+json",
          title: "Granule Item 1",
        },
      ],
    };
    await page.route(
      `${CATALOG_BASE}/products/test-product-with-items/collection.json`,
      async (route) => {
        await route.fulfill({
          status: 200,
          contentType: "application/json",
          body: JSON.stringify(mockProductWithItems),
        });
      }
    );
    await page.route(
      `${CATALOG_BASE}/products/test-product-with-items/item-1.json`,
      async (route) => {
        await route.fulfill({
          status: 200,
          contentType: "application/json",
          body: JSON.stringify({
            type: "Feature",
            stac_version: "1.0.0",
            id: "item-1",
            geometry: null,
             properties: { datetime: "2024-01-01T00:00:00Z", title: "Granule Item 1" },
            links: [],
            assets: {},
          }),
        });
      }
    );
    await page.route("https://discourse-earthcode.eox.at/**", async (route) => {
      await route.fulfill({ status: 500, body: "Server error" });
    });

    await page.goto("/products/test-product-with-items/collection");
    await expect(browserEl).toHaveClass(/has-osc-items/, { timeout: 15000 });
    await expect(browserEl.getByText("Granule Item 1")).toBeVisible({ timeout: 15000 });

    const withItems = await measureProductLayout();
    expect(withItems.hasOscItems).toBe(true);
    expect(withItems.fairHidden).toBe(true);
    expect(withItems.forumHidden).toBe(true);
    expect(withItems.forumDisplay).toBe("none");
    expect(withItems.itemsBox).not.toBeNull();
    // Data Access aligns with top of left column, and Items panel stacks directly below Data Access
    expect(
      Math.abs(withItems.dataAccessBox.top - withItems.leftSections[0].box.top)
    ).toBeLessThanOrEqual(4);
    expect(withItems.itemsBox.top - withItems.dataAccessBox.bottom).toBeLessThanOrEqual(16);
  });
});
