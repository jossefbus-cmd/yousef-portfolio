import "server-only";

import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import type {
  LanguageCatalog,
  LanguagePage,
  TextDictionary,
  TextFormatting,
} from "./languageRegistry";

const languagePageFiles = new Set<LanguagePage>([
  "home",
  "projects",
  "project-detail",
]);

export async function loadLanguageCatalog(): Promise<LanguageCatalog> {
  const languagesRoot = path.join(process.cwd(), "languages");
  const localeEntries = await readdir(languagesRoot, { withFileTypes: true });
  const catalog: LanguageCatalog = {};

  await Promise.all(
    localeEntries
      .filter((entry) => entry.isDirectory())
      .map(async (entry) => {
        const localeRoot = path.join(languagesRoot, entry.name);
        const files = await readdir(localeRoot, { withFileTypes: true });
        const bundle = { pages: {} } as LanguageCatalog[string];

        await Promise.all(
          files
            .filter((file) => file.isFile() && file.name.endsWith(".json"))
            .map(async (file) => {
              const fileName = file.name.slice(0, -5);
              const source = await readFile(path.join(localeRoot, file.name), "utf8");
              const content = JSON.parse(source) as TextDictionary;

              if (fileName === "formatting") {
                bundle.formatting = content as TextFormatting;
                return;
              }

              if (languagePageFiles.has(fileName as LanguagePage)) {
                bundle.pages[fileName as LanguagePage] = content;
              }
            }),
        );

        catalog[entry.name] = bundle;
      }),
  );

  return catalog;
}
