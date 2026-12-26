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
  assert.match(home, /ContactSection/);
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

test("shows every case study as a stable accessible link without auto-motion",async()=>{
  const projects=await read("frontend/src/features/projects/presentation/ProjectsShowcase.tsx");
  const styles=await read("app/globals.css");
  assert.match(projects,/listProjects\(\)\.map/);
  assert.match(projects,/href=\{\`\/projects\/\$\{project\.slug\}\`\}/);
  assert.doesNotMatch(projects,/setInterval|aria-hidden="true"|activeIndex/);
  assert.match(styles,/grid-template-columns:repeat\(2,minmax\(0,1fr\)\)/);
  assert.match(styles,/max-width: 720px/);
  assert.match(styles,/prefers-reduced-motion: reduce/);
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
