import assert from "node:assert/strict";
import { access, readFile, readdir } from "node:fs/promises";
import test from "node:test";

const root = new URL("../", import.meta.url);
const read = (path) => readFile(new URL(path, root), "utf8");
const json = async (path) => JSON.parse(await read(path));
const slugs = ["shifath", "shifath-hotels", "shifath-store", "dafqo", "almuthanna", "trusted-restaurant"];
const featureRoot = new URL("frontend/src/features/", root);

test("builds all real projects with a full set of native Next routes", async () => {
  await access(new URL(".next/BUILD_ID", root));
  const home = await read("app/page.tsx");
  const detail = await read("app/projects/[slug]/page.tsx");
  const catalog = await read("frontend/src/features/projects/data/projectCatalog.ts");
  for (const slug of slugs) assert.match(catalog, new RegExp('slug: "' + slug + '"'));
  assert.match(home, /HeroSection/);
  assert.match(home, /ProjectsShowcase/);
  assert.match(home, /AboutSection/);
  assert.match(home, /portfolio-home/);
  assert.match(detail, /ProjectDetailScreen/);
  assert.doesNotMatch(catalog, /nabd|atlas|flowdesk|sakan/);
});

test("ships complete, corresponding Arabic and English copy for every project", async () => {
  for (const page of ["home", "projects", "project-detail"]) {
    const [en,ar] = await Promise.all([json("languages/en/"+page+".json"), json("languages/ar/"+page+".json")]);
    assert.deepEqual(Object.keys(en).sort(),Object.keys(ar).sort());
    for (const val of [...Object.values(en),...Object.values(ar)]) assert.ok(typeof val==="string" && val.trim());
    if (page!=="home") for (const slug of slugs) {
      for (const key of ["title","category","status","summary","stack"]) assert.ok(en[slug+"_"+key]);
      if (page==="project-detail") for (const key of ["challenge","solution","impact","feature_1","feature_2","feature_3","feature_4"]) assert.ok(en[slug+"_"+key]);
    }
  }
  const detailed = await json("languages/en/project-detail.json");
  assert.match(detailed["shifath-hotels_impact"], /not yet a public hotel booking rollout/);
  assert.match(detailed["trusted-restaurant_impact"], /production readiness remains under assessment/);
  assert.match(detailed["shifath-store_status"], /Bangkok/);
  assert.doesNotMatch(await read("languages/en/home.json"), /\+12|100%|completed"/);
});

test("restores original hologram stack, previews, animation and six accessible project selectors",async()=>{
  const projects=await read("frontend/src/features/projects/presentation/ProjectsShowcase.tsx");
  const styles=await read("app/globals.css");
  for (const marker of ["holo-project-grid","holo-project-hit-area","screen-hologram","hologram-entry","is-advancing","is-hidden","pinnedPreview","selectProject","preview_action","setHoveredSlug"]) assert.ok(projects.includes(marker));
  assert.ok(projects.includes("2000") && projects.includes("720"));
  assert.ok(styles.includes("translate3d(150px, -170px, 70px)"));
  assert.ok(styles.includes("screen-hologram-float"));
  assert.ok(styles.includes("prefers-reduced-motion: reduce"));
  assert.ok(styles.includes("is-pinned.is-active"));
  const art=await read("frontend/src/features/projects/presentation/ProjectArtwork.tsx");
  assert.ok(art.includes("project-art__browser") && art.includes("project-art__device"));
  const links=await read("frontend/src/features/hero/data/profileLinks.ts")+await read("frontend/src/features/contact/data/contactLinks.ts");
  assert.match(links,/github\.com\/jossefbus-cmd/);
  assert.doesNotMatch(links,/hello@yousef\.dev|linkedin\.com/);
});

test("preserves feature boundaries, language and theme settings",async()=>{
  const features=(await readdir(featureRoot,{withFileTypes:true})).filter(e=>e.isDirectory()).map(e=>e.name).sort();
  assert.deepEqual(features,["about","contact","hero","immersive-scene","project-detail","projects","theme"]);
  for(const feature of features){
    const layers=(await readdir(new URL(feature+"/",featureRoot),{withFileTypes:true})).filter(e=>e.isDirectory()).map(e=>e.name).sort();
    assert.deepEqual(layers,["data","domain","integration","presentation"]);
  }
  const bridge=await read("frontend/src/features/project-detail/integration/projectsBridge.ts");
  const detail=await read("frontend/src/features/project-detail/presentation/ProjectDetailScreen.tsx");
  assert.match(bridge,/from "\.\.\/\.\.\/projects\/integration"/);
  assert.doesNotMatch(detail,/features\/projects|\.\.\/\.\.\/projects/);
  const layout=await read("app/layout.tsx");
  assert.match(layout,/LocalizationProvider/);assert.match(layout,/ThemeProvider/);
  assert.match(await read("frontend/src/features/theme/presentation/ThemeProvider.tsx"),/saveThemePreference/);
  const registry=await read("frontend/src/core/localization/languageCatalog.server.ts");
  assert.match(registry,/languages\/en\/home.json/); assert.match(registry,/languages\/ar\/home.json/); assert.doesNotMatch(registry,/node:fs/);
  await access(new URL("public/yousef-portfolio.svg", root));
  await access(new URL("public/og-portfolio.png", root));
});
