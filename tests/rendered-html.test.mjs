import assert from "node:assert/strict";
import { access, readFile, readdir } from "node:fs/promises";
import test from "node:test";

const templateRoot = new URL("../", import.meta.url);

test("builds the Yousef portfolio with native Next.js routes", async () => {
  const [homePage, projectPage, layout, homeCopy, detailCopy, projectCatalog] = await Promise.all([
    readFile(new URL("../app/page.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/projects/[slug]/page.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/layout.tsx", import.meta.url), "utf8"),
    readFile(new URL("../languages/en/home.json", import.meta.url), "utf8"),
    readFile(new URL("../languages/en/project-detail.json", import.meta.url), "utf8"),
    readFile(
      new URL("../frontend/src/features/projects/data/projectCatalog.ts", import.meta.url),
      "utf8",
    ),
  ]);

  await access(new URL("../.next/BUILD_ID", import.meta.url));
  assert.match(homePage, /HeroSection/);
  assert.match(homePage, /ProjectsShowcase/);
  assert.match(projectPage, /ProjectDetailScreen/);
  assert.match(layout, /yousef-portfolio\.svg/);
  assert.match(homeCopy, /Yousef — Apps & Web Developer/);
  assert.match(homeCopy, /Apps & web developer/);
  assert.match(homeCopy, /A short story/);
  assert.match(homeCopy, /Programming technologies I work with/);
  assert.match(homeCopy, /Professional profile/);
  assert.match(projectCatalog, /slug: "nabd"/);
  assert.match(detailCopy, /Project study/);
  assert.match(detailCopy, /Next project/);
  assert.doesNotMatch(homePage + layout, /codex-preview|react-loading-skeleton|Your site is taking shape/);
});

test("keeps features isolated behind integration surfaces", async () => {
  const featureRoot = new URL("../frontend/src/features/", import.meta.url);
  const features = (await readdir(featureRoot, { withFileTypes: true }))
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name)
    .sort();

  assert.deepEqual(features, ["about", "contact", "hero", "immersive-scene", "project-detail", "projects", "theme"]);

  for (const feature of features) {
    const layers = (await readdir(new URL(`${feature}/`, featureRoot), { withFileTypes: true }))
      .filter((entry) => entry.isDirectory())
      .map((entry) => entry.name)
      .sort();
    assert.deepEqual(layers, ["data", "domain", "integration", "presentation"]);
  }

  const bridge = await readFile(
    new URL("project-detail/integration/projectsBridge.ts", featureRoot),
    "utf8",
  );
  assert.match(bridge, /from "\.\.\/\.\.\/projects\/integration"/);

  const detailPresentation = await readFile(
    new URL("project-detail/presentation/ProjectDetailScreen.tsx", featureRoot),
    "utf8",
  );
  assert.doesNotMatch(detailPresentation, /features\/projects|\.\.\/\.\.\/projects/);
});

test("keeps project motion autonomous, navigable, and lightweight", async () => {
  const showcase = await readFile(
    new URL("../frontend/src/features/projects/presentation/ProjectsShowcase.tsx", import.meta.url),
    "utf8",
  );
  const hero = await readFile(
    new URL("../frontend/src/features/hero/presentation/HeroSection.tsx", import.meta.url),
    "utf8",
  );
  const styles = await readFile(new URL("../app/globals.css", import.meta.url), "utf8");

  assert.match(showcase, /router\.prefetch/);
  assert.match(showcase, /setEnteringSlug/);
  assert.match(showcase, /hologram-entry/);
  assert.match(showcase, /projects-showcase__frame/);
  assert.match(showcase, /screen-hologram/);
  assert.match(showcase, /setHoveredSlug/);
  assert.match(showcase, /setActiveIndex/);
  assert.match(showcase, /setIsAdvancing/);
  assert.match(showcase, /isAdvancing \? "is-advancing"/);
  assert.match(showcase, /\}, 2000\)/);
  assert.match(showcase, /holo-project-hit-area/);
  assert.match(showcase, /href=\{`\/projects\/\$\{activeProject\.slug\}`\}/);
  assert.match(showcase, /prefers-reduced-motion/);
  assert.doesNotMatch(showcase, /requestAnimationFrame|window\.addEventListener\("scroll"/);
  assert.doesNotMatch(showcase, /holo-project-card__rotor|holo-project-card__back/);
  assert.match(styles, /\.holo-project-card\.is-current/);
  assert.match(styles, /\.holo-project-card\.is-next/);
  assert.match(styles, /\.holo-project-card\.is-back/);
  assert.match(styles, /\.holo-project-card\.is-tail/);
  assert.match(styles, /\.holo-project-grid\.is-advancing \.holo-project-card\.is-current/);
  assert.match(styles, /\.holo-project-card\s*\{[\s\S]*pointer-events: none/);
  assert.match(styles, /\.holo-project-hit-area\s*\{[\s\S]*left: 50%[\s\S]*top: 50%/);
  assert.doesNotMatch(styles, /wind-card-walk|--card-index/);
  assert.doesNotMatch(styles, /\.holo-project-grid:hover \.holo-project-card/);
  assert.match(styles, /backdrop-filter: blur\(30px\)/);
  assert.match(styles, /\.screen-hologram[\s\S]*position: fixed/);
  assert.match(styles, /translate3d\(150px, -170px, 70px\).*scale\(0\.64\)/);
  assert.doesNotMatch(styles, /@keyframes project-card-turn/);
  assert.match(hero, /portfolio-header/);
  assert.match(hero, /profile-photo/);
  assert.match(hero, /profileLinks/);
  assert.doesNotMatch(hero, /site-nav|ImmersiveScene/);
});

test("renders the interactive 3D scene with performance and accessibility guards", async () => {
  const scene = await readFile(
    new URL("../frontend/src/features/immersive-scene/presentation/ImmersiveScene.tsx", import.meta.url),
    "utf8",
  );

  assert.match(scene, /requestAnimationFrame/);
  assert.match(scene, /IntersectionObserver/);
  assert.match(scene, /prefers-reduced-motion/);
  assert.match(scene, /maxPixelRatio/);
  assert.match(scene, /aria-hidden="true"/);
});

test("keeps theme behavior isolated and project copy clear of the centered card", async () => {
  const layout = await readFile(new URL("../app/layout.tsx", import.meta.url), "utf8");
  const themeProvider = await readFile(
    new URL("../frontend/src/features/theme/presentation/ThemeProvider.tsx", import.meta.url),
    "utf8",
  );
  const hero = await readFile(
    new URL("../frontend/src/features/hero/presentation/HeroSection.tsx", import.meta.url),
    "utf8",
  );
  const styles = await readFile(new URL("../app/globals.css", import.meta.url), "utf8");
  const themeSwitcher = await readFile(
    new URL("../frontend/src/features/theme/presentation/ThemeSwitcher.tsx", import.meta.url),
    "utf8",
  );
  const contact = await readFile(
    new URL("../frontend/src/features/contact/presentation/ContactSection.tsx", import.meta.url),
    "utf8",
  );

  assert.match(layout, /ThemeProvider/);
  assert.match(themeProvider, /applyThemePreference/);
  assert.match(themeProvider, /saveThemePreference/);
  assert.match(hero, /from "\.\.\/\.\.\/theme\/integration"/);
  assert.match(styles, /\[data-theme="light"\]/);
  assert.match(styles, /max-width: min\(360px, 30vw\)/);
  assert.match(styles, /--logo-highlight/);
  assert.match(styles, /--phone-shell-background/);
  assert.match(styles, /inset: 50% auto auto 36%/);
  assert.match(styles, /\.hero-scene \.glass-panel[\s\S]*backdrop-filter: none/);
  assert.match(styles, /\.hero-scene__logo-shell::before[\s\S]*display: none/);
  assert.match(styles, /\.hero-scene__logo-shell\s*\{[^}]*z-index: 8/);
  assert.match(styles, /--accent-primary/);
  assert.match(styles, /\.ui-arrow::before/);
  assert.match(themeSwitcher, /theme-icon--\$\{option\}/);
  assert.doesNotMatch(themeSwitcher + contact, /↗|☀|☾/);
  assert.doesNotMatch(styles, /--peach|--pink|#ff77a7|#ffae8c/);
});

test("discovers language folders and keeps starter code removed", async () => {
  const registry = await readFile(
    new URL("../frontend/src/core/localization/languageRegistry.ts", import.meta.url),
    "utf8",
  );
  const catalogLoader = await readFile(
    new URL("../frontend/src/core/localization/languageCatalog.server.ts", import.meta.url),
    "utf8",
  );
  const packageJson = await readFile(new URL("../package.json", import.meta.url), "utf8");
  const arabicFiles = (await readdir(new URL("../languages/ar/", import.meta.url))).sort();
  const englishFiles = (await readdir(new URL("../languages/en/", import.meta.url))).sort();

  assert.match(registry, /createLanguageRegistry/);
  assert.match(catalogLoader, /readdir\(languagesRoot/);
  assert.match(catalogLoader, /entry\.isDirectory\(\)/);
  assert.deepEqual(arabicFiles, ["formatting.json", "home.json", "project-detail.json", "projects.json"]);
  assert.deepEqual(englishFiles, arabicFiles);
  assert.doesNotMatch(packageJson, /react-loading-skeleton|site-creator-vinext-starter/);

  await assert.rejects(access(new URL("../app/_sites-preview/", import.meta.url)));
  await access(new URL("../public/yousef-portfolio.svg", import.meta.url));
  await access(new URL("../public/og.png", import.meta.url));
  await access(new URL("../public/og-navy.png", import.meta.url));
  await access(new URL("../frontend/ARCHITECTURE.md", import.meta.url));
  await access(templateRoot);
});
