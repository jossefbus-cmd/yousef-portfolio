import type { Project } from "../domain/Project";

export function ProjectArtwork({ project }: { project: Project }) {
  const icons = {
    health: <><rect x="74" y="51" width="90" height="90" rx="23"/><path d="M119 71v50M94 96h50"/><path d="M57 96H38m143 0h19M119 34V19m0 139v19"/><circle cx="30" cy="96" r="7"/><circle cx="208" cy="96" r="7"/></>,
    hotel: <><path d="M55 155V63l64-35 64 35v92M44 155h150M106 155v-37h27v37"/><path d="M77 78h14v17H77zM112 78h14v17h-14zM147 78h14v17h-14z"/><path d="M77 111h14v14H77zM147 111h14v14h-14z"/><circle cx="119" cy="48" r="4"/></>,
    store: <><path d="M62 79h111l-9 74H71z"/><path d="M99 80v-17a20 20 0 0 1 40 0v17"/><path d="M85 114h66M96 99l-11 15 11 15M140 99l11 15-11 15"/><circle cx="188" cy="131" r="15"/><path d="m183 131 4 4 7-8"/></>,
    ledger: <><rect x="54" y="40" width="130" height="113" rx="14"/><path d="M74 68h90M74 89h45m15 0h30M74 110h45m15 0h30M74 131h30m30 0h30"/><path d="M96 40V29m45 11V29"/><circle cx="186" cy="153" r="17"/><path d="M177 153h18m-9-9v18"/></>,
    trade: <><path d="m119 39 58 31v59l-58 31-58-31V70zM61 70l58 32 58-32M119 102v58m-29-74 58-31"/><path d="M37 109h12m-12 0 6-6m-6 6 6 6m146-6h12m0 0-6-6m6 6-6 6"/><path d="M119 29v-9m0 149v11"/></>,
    restaurant:<><path d="M66 93h106v64H66zM59 91h120M75 77h88"/><path d="M89 65v-8c0-15 13-28 30-28s30 13 30 28v8M96 112h45M96 130h45"/><path d="M41 158h156"/><circle cx="174" cy="77" r="5"/><path d="m177 45 10-10m-5 20 14-3"/></>,
  };
  return (
    <div className="project-art" aria-hidden="true">
      <svg viewBox="0 0 238 192" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.8">
        <circle cx="119" cy="96" r="86" opacity=".13" strokeWidth="1"/>
        <circle cx="119" cy="96" r="71" opacity=".13" strokeWidth="1" strokeDasharray="4 8"/>
        {icons[project.visual]}
      </svg>
      <span className="project-art__year">{project.year}</span>
    </div>
  );
}
