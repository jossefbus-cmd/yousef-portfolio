import assert from "node:assert/strict";
import { access, readFile, readdir } from "node:fs/promises";
import test from "node:test";

const templateRoot = new URL("../", import.meta.url);

async function render(path = "/") {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);

  return worker.fetch(
    new Request(`http://localhost${path}`, {
      headers: { accept: "text/html" },
    }),
    {
      ASSETS: {
        fetch: async () => new Response("Not found", { status: 404 }),
      },
    },
    {
      waitUntil() {},
      passThroughOnException() {},
    },
  );
}

test("server-renders the Yousef portfolio and project routes", async () => {
  const [homeResponse, projectResponse] = await Promise.all([
    render(),
    render("/projects/nabd"),
  ]);

  assert.equal(homeResponse.status, 200);
  assert.equal(projectResponse.status, 200);

  const homeHtml = await homeResponse.text();
  const projectHtml = await projectResponse.text();

  assert.match(homeHtml, /Yousef — Apps &amp; Web Developer/);
  assert.match(homeHtml, /I build mobile apps/);
  assert.match(homeHtml, /Programming technologies I work with/);
  assert.match(homeHtml, /Professional profile/);
  assert.match(homeHtml, /yousef-portfolio\.svg/);
  assert.match(homeHtml, /\/projects\/nabd/);
  assert.doesNotMatch(homeHtml, /codex-preview|react-loading-skeleton|Your site is taking shape/);

  assert.match(projectHtml, /Nabd/);
  assert.match(projectHtml, /Project study/);
  assert.match(projectHtml, /Next project/);
});

test("keeps features isolated behind integration surfaces", async () => {
  const featureRoot = new URL("../frontend/src/features/", import.meta.url);
  const features = (await readdir(featureRoot, { withFileTypes: true }))
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name)
    .sort();

  assert.deepEqual(features, ["about", "cinematic-scroll", "contact", "hero", "project-detail", "projects", "theme"]);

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

test("keeps project motion sequential and lightweight", async () => {
  const helix = await readFile(
    new URL("../frontend/src/features/projects/presentation/ProjectsHelix.tsx", import.meta.url),
    "utf8",
  );
  const hero = await readFile(
    new URL("../frontend/src/features/hero/presentation/HeroSection.tsx", import.meta.url),
    "utf8",
  );

  assert.match(helix, /getTimelinePosition/);
  assert.match(helix, /chapterProgress <= 0\.22/);
  assert.match(helix, /limitedDelta \* 150/);
  assert.doesNotMatch(helix, /style\.filter/);
  assert.match(hero, /href="#top"/);
  assert.match(hero, /href="#about"/);
  assert.match(hero, /href="#work"/);
  assert.match(hero, /href="#stack"/);
  assert.match(hero, /href="#contact"/);
  assert.match(hero, /from "\.\.\/\.\.\/cinematic-scroll\/integration"/);
});

test("renders a scroll-only cinematic journey with motion accessibility guards", async () => {
  const cinematicHero = await readFile(
    new URL("../frontend/src/features/cinematic-scroll/presentation/useCinematicHero.ts", import.meta.url),
    "utf8",
  );
  const horizontalJourney = await readFile(
    new URL("../frontend/src/features/cinematic-scroll/presentation/useHorizontalJourney.ts", import.meta.url),
    "utf8",
  );
  const hero = await readFile(
    new URL("../frontend/src/features/hero/presentation/HeroSection.tsx", import.meta.url),
    "utf8",
  );
  const codedLogo = await readFile(
    new URL("../frontend/src/features/cinematic-scroll/presentation/CinematicLogo.tsx", import.meta.url),
    "utf8",
  );

  assert.match(cinematicHero, /requestAnimationFrame/);
  assert.match(cinematicHero, /IntersectionObserver/);
  assert.match(cinematicHero, /prefers-reduced-motion/);
  assert.match(cinematicHero, /cinematicTimeline/);
  assert.match(cinematicHero, /--title-line-one/);
  assert.match(cinematicHero, /--stack-word-y/);
  assert.doesNotMatch(cinematicHero, /camera|getPointAtLength|cinematicDirectionProfiles/);
  assert.match(horizontalJourney, /--about-shift/);
  assert.doesNotMatch(cinematicHero, /pointermove|PointerEvent/);
  assert.match(hero, /CinematicLogo/);
  assert.doesNotMatch(hero, /code-glass|phone-glass|scene-chip/);
  assert.match(codedLogo, /yousef-portfolio\.svg/);
  assert.doesNotMatch(codedLogo, /codedLogoStrokes|fetch\(/);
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

  assert.match(layout, /ThemeProvider/);
  assert.match(themeProvider, /applyThemePreference/);
  assert.match(themeProvider, /saveThemePreference/);
  assert.match(hero, /from "\.\.\/\.\.\/theme\/integration"/);
  assert.match(styles, /\[data-theme="light"\]/);
  assert.match(styles, /max-width: min\(360px, 30vw\)/);
  assert.match(styles, /--logo-highlight/);
  assert.match(styles, /--accent-primary/);
  assert.doesNotMatch(styles, /--peach|--pink|#ff77a7|#ffae8c/);
});

test("discovers language folders and keeps starter code removed", async () => {
  const registry = await readFile(
    new URL("../frontend/src/core/localization/languageRegistry.ts", import.meta.url),
    "utf8",
  );
  const packageJson = await readFile(new URL("../package.json", import.meta.url), "utf8");
  const arabicFiles = (await readdir(new URL("../languages/ar/", import.meta.url))).sort();
  const englishFiles = (await readdir(new URL("../languages/en/", import.meta.url))).sort();

  assert.match(registry, /import\.meta\.glob\("\/languages\/\*\/\*\.json"/);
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
